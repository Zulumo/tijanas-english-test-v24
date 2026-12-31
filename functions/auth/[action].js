import { json, rand, sha, hashPw, ITER, same, cookie, setCk, clrCk, csrfOk, ip, limited, sessionUser, guestState, GLIMIT, hmac, EMAIL_DOMAINS } from "../_lib/util.js";
import { sendMail, mailReady, resetEmail, deleteEmail } from "../_lib/mail.js";

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/, USER = /^[A-Za-z0-9]{3,20}$/;
// Version of the Terms of Service users accept at registration. Keep in sync with "Last Updated" on /terms (format YYYY-MM-DD).
const TOS_VERSION = "2026-12-26";
// Cloudflare Turnstile server-side check. Secret key comes from the TURNSTILE_SECRET_KEY environment variable (never from code).
async function turnstileCheck(env, token, remoteIp) {
  if (!env.TURNSTILE_SECRET_KEY) { console.error("TURNSTILE_SECRET_KEY is not set"); return "config"; }
  if (typeof token !== "string" || !token || token.length > 2048) return "invalid";
  try {
    const f = new FormData(); f.append("secret", env.TURNSTILE_SECRET_KEY); f.append("response", token); if (remoteIp && remoteIp !== "unknown") f.append("remoteip", remoteIp);
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: f });
    const d = await r.json();
    return d && d.success === true ? "ok" : "invalid";
  } catch (e) { console.error("Turnstile verification request failed"); return "unavailable"; }
}
// ---- Password reset (email one-time code) ----
const OTP_TTL = 10 * 60 * 1000, RESEND_COOLDOWN = 90 * 1000, MAX_ATTEMPTS = 3, MAX_SENDS = 3, DAILY_SEND_CAP = 500;
const RESET_UNAVAILABLE = "Password reset is temporarily unavailable. Please try again later.";
const BAD_CODE = "That code is incorrect or has expired.", LOCKED = "That code is no longer valid. Please request a new one.";
const resetReady = (env) => typeof env.PASSWORD_RESET_OTP_SECRET === "string" && env.PASSWORD_RESET_OTP_SECRET.length >= 16;
// Uniform 6-digit code (rejection sampling avoids modulo bias). The code itself is never stored: only an HMAC keyed with PASSWORD_RESET_OTP_SECRET.
const otp = () => { const lim = 4294967296 - (4294967296 % 1000000), a = new Uint32Array(1); do crypto.getRandomValues(a); while (a[0] >= lim); return String(a[0] % 1000000).padStart(6, "0"); };
const codeHash = (env, uid, code) => hmac(env.PASSWORD_RESET_OTP_SECRET, "pwreset|" + uid + "|" + code);
const lc = (e) => String(e || "").trim().slice(0, 254);
async function issueCode(env, bg, u, now, sends) {
  const code = otp();
  await env.DB.prepare("INSERT INTO password_resets(user_id,code_hash,expires_at,sent_at,sends,attempts) VALUES(?,?,?,?,?,0) ON CONFLICT(user_id) DO UPDATE SET code_hash=excluded.code_hash,expires_at=excluded.expires_at,sent_at=excluded.sent_at,sends=excluded.sends,attempts=0")
    .bind(u.id, await codeHash(env, u.id, code), now + OTP_TTL, now, sends).run();
  // Send in the background so the response time does not reveal whether the account exists. If sending fails, drop the unusable record.
  bg(sendMail(env, { to: u.email, ...resetEmail(code) }).catch(async (e) => { console.error("password reset email failed: " + (e && e.message)); await env.DB.prepare("DELETE FROM password_resets WHERE user_id=? AND sent_at=?").bind(u.id, now).run().catch(() => {}); }));
}
// Checks a submitted code. Each check first RESERVES an attempt with one atomic UPDATE (so parallel guesses cannot exceed 3), then compares.
// Unknown emails, and accounts with no active code, follow the same invalid/locked pattern (a per-address counter), so responses never reveal whether an account exists.
async function checkCode(env, email, code) {
  const now = Date.now(), sim = async () => ({ s: (await limited(env, "rvx:" + email.toLowerCase(), MAX_ATTEMPTS - 1, 600)) ? "locked" : "invalid" });
  const u = await env.DB.prepare("SELECT id,email FROM users WHERE email=?").bind(email).first();
  if (!u) return sim();
  const res = await env.DB.prepare("UPDATE password_resets SET attempts=attempts+1 WHERE user_id=? AND attempts<? AND expires_at>?").bind(u.id, MAX_ATTEMPTS, now).run();
  if (!res.meta.changes) { const r = await env.DB.prepare("SELECT attempts,expires_at FROM password_resets WHERE user_id=?").bind(u.id).first(); return r && r.expires_at > now ? { s: "locked" } : sim(); }
  const rec = await env.DB.prepare("SELECT code_hash,attempts FROM password_resets WHERE user_id=?").bind(u.id).first();
  const h = await codeHash(env, u.id, code);
  if (rec && /^\d{6}$/.test(code) && same(h, rec.code_hash)) return { s: "ok", u, h };
  return { s: rec && rec.attempts >= MAX_ATTEMPTS ? "locked" : "invalid" };
}
const pub = (u) => ({ username: u.username, email: u.email });
async function startSession(env, uid) {
  const t = rand(32), now = Date.now();
  await env.DB.prepare("INSERT INTO sessions(token_hash,user_id,created_at,expires_at) VALUES(?,?,?,?)").bind(await sha(t), uid, now, now + 30 * 864e5).run();
  return setCk("__Host-sid", t, 30 * 86400);
}

export async function onRequest({ request, env, params, waitUntil }) {
  const bg = (p) => (waitUntil ? waitUntil(p) : p);
  try {
    if (!env.DB || !env.SESSION_SECRET) return json({ error: "server_not_configured" }, 500);
    const a = params.action, m = request.method;
    if (a === "me" && m === "GET") {
      const u = await sessionUser(env, request);
      if (u) return json({ user: pub(u) });
      return json({ user: null, guest: { done: await guestState(env, request), limit: GLIMIT } });
    }
    if (m !== "POST") return json({ error: "not_found" }, 404);
    if (!csrfOk(request)) return json({ error: "forbidden" }, 403);
    let b = {}; try { b = await request.json(); } catch (e) { /* empty body is fine for logout */ }
    if (!b || typeof b !== "object") b = {};

    if (a === "register") {
      if (await limited(env, "reg:" + ip(request), 5, 3600)) return json({ error: "rate" }, 429);
      if (b.tos !== true) return json({ error: "tos_required", msg: "Please accept the Terms of Service to create an account." }, 400);
      const email = String(b.email || "").trim(), username = String(b.username || "").trim(), pw = String(b.password || "");
      if (email.length > 254 || !EMAIL.test(email)) return json({ error: "invalid", msg: "Please enter a valid email address." }, 400);
      if (!EMAIL_DOMAINS.has(email.slice(email.lastIndexOf("@") + 1).toLowerCase())) return json({ error: "email_not_supported", msg: "Email address not supported" }, 400);
      if (!USER.test(username)) return json({ error: "invalid", msg: "Username must be 3–20 characters: letters and numbers only." }, 400);
      if (pw.length < 8 || pw.length > 128) return json({ error: "invalid", msg: "Password must be 8–128 characters." }, 400);
      const ts = await turnstileCheck(env, b.turnstile, ip(request));
      if (ts === "config") return json({ error: "captcha_unconfigured", msg: "Sign-up is temporarily unavailable. Please try again later." }, 500);
      if (ts === "unavailable") return json({ error: "captcha_unavailable", msg: "We could not complete the verification. Please try again." }, 503);
      if (ts !== "ok") return json({ error: "captcha_failed", msg: "The verification failed. Please try again." }, 400);
      const salt = rand(16), h = await hashPw(pw, salt, ITER), now = Date.now();
      let r;
      try { r = await env.DB.prepare("INSERT INTO users(email,username,pw_hash,pw_salt,pw_iter,created_at,tos_version,tos_accepted_at) VALUES(?,?,?,?,?,?,?,?)").bind(email, username, h, salt, ITER, now, TOS_VERSION, now).run(); }
      catch (e) { if (/UNIQUE/i.test(String(e))) return json({ error: "exists" }, 409); throw e; }
      const uid = r.meta.last_row_id;
      const ck = [await startSession(env, uid)]; if (cookie(request, "__Host-gid")) ck.push(clrCk("__Host-gid"));
      return json({ user: { username, email } }, 200, ck);
    }
    if (a === "login") {
      const id = String(b.id || "").trim().slice(0, 254), pw = String(b.password || "").slice(0, 128);
      if ((await limited(env, "lg:" + ip(request), 20, 900)) || (await limited(env, "lgu:" + id.toLowerCase(), 8, 900))) return json({ error: "rate" }, 429);
      const u = id ? await env.DB.prepare("SELECT * FROM users WHERE username=? OR email=?").bind(id, id).first() : null;
      const h = await hashPw(pw, u ? u.pw_salt : "AAAAAAAAAAAAAAAAAAAAAA", u ? u.pw_iter : ITER);
      if (!u || !same(h, u.pw_hash)) return json({ error: "invalid" }, 401);
      return json({ user: pub(u) }, 200, [await startSession(env, u.id)]);
    }
    if (a === "reset-request" || a === "reset-resend") {
      if (!resetReady(env) || !mailReady(env)) { console.error("password reset is not configured"); return json({ error: "reset_unavailable", msg: RESET_UNAVAILABLE }, 503); }
      if (await limited(env, "fp:" + ip(request), 10, 3600)) return json({ error: "rate" }, 429);
      const email = lc(b.email);
      if (!EMAIL.test(email)) return json({ error: "invalid", msg: "Please enter a valid email address." }, 400);
      if (a === "reset-request") { // first request: bot check required (resends below need an existing, bot-checked request)
        const ts = await turnstileCheck(env, b.turnstile, ip(request));
        if (ts === "unavailable") return json({ error: "captcha_unavailable", msg: "We could not complete the verification. Please try again." }, 503);
        if (ts !== "ok") return json({ error: ts === "config" ? "captcha_unconfigured" : "captcha_failed", msg: ts === "config" ? RESET_UNAVAILABLE : "The verification failed. Please try again." }, ts === "config" ? 500 : 400);
        if (Math.random() < 0.05) await env.DB.prepare("DELETE FROM password_resets WHERE expires_at<?").bind(Date.now() - 36e5).run();
      }
      const over = await limited(env, "fpe:" + email.toLowerCase(), 5, 3600); // max 5 emails per address per hour
      const u = await env.DB.prepare("SELECT id,email FROM users WHERE email=?").bind(email).first(), now = Date.now();
      if (u) {
        const rec = await env.DB.prepare("SELECT sent_at,expires_at,sends FROM password_resets WHERE user_id=?").bind(u.id).first();
        const dayOver = await limited(env, "fpg:all", DAILY_SEND_CAP, 86400); // circuit breaker for the whole site
        const cool = rec && now - rec.sent_at < RESEND_COOLDOWN;
        if (!over && !dayOver && !cool && (a === "reset-request" || (rec && now < rec.expires_at && rec.sends < MAX_SENDS))) await issueCode(env, bg, u, now, a === "reset-request" ? 1 : rec.sends + 1);
      } else await limited(env, "fpd:" + ip(request), 1e9, 3600); // keeps the amount of work similar when the address is not registered
      return json({ ok: true, resend_in: RESEND_COOLDOWN / 1000 }); // identical answer whether or not the account exists
    }
    if (a === "reset-verify" || a === "reset-confirm") {
      if (!resetReady(env)) { console.error("password reset is not configured"); return json({ error: "reset_unavailable", msg: RESET_UNAVAILABLE }, 503); }
      const email = lc(b.email), code = String(b.code || "").trim().slice(0, 12);
      if ((await limited(env, "rv:" + ip(request), 40, 900)) || (await limited(env, "rve:" + email.toLowerCase(), 15, 900))) return json({ error: "rate" }, 429);
      if (!EMAIL.test(email)) return json({ error: "invalid_code", msg: BAD_CODE }, 400);
      const nw = String(b.password || "");
      if (a === "reset-confirm" && (nw.length < 8 || nw.length > 128)) return json({ error: "invalid", msg: "New password must be 8–128 characters." }, 400);
      const c = await checkCode(env, email, code);
      if (c.s === "locked") return json({ error: "too_many_attempts", msg: LOCKED }, 400);
      if (c.s !== "ok") return json({ error: "invalid_code", msg: BAD_CODE }, 400);
      if (a === "reset-verify") { await env.DB.prepare("UPDATE password_resets SET attempts=MAX(attempts-1,0) WHERE user_id=?").bind(c.u.id).run(); return json({ ok: true }); } // a correct code does not use up an attempt
      // Consume the code first with a conditional DELETE: only one request can win, so a code can never be used twice.
      const used = await env.DB.prepare("DELETE FROM password_resets WHERE user_id=? AND code_hash=? AND expires_at>?").bind(c.u.id, c.h, Date.now()).run();
      if (!used.meta.changes) return json({ error: "invalid_code", msg: BAD_CODE }, 400);
      const salt = rand(16);
      await env.DB.batch([
        env.DB.prepare("UPDATE users SET pw_hash=?,pw_salt=?,pw_iter=? WHERE id=?").bind(await hashPw(nw, salt, ITER), salt, ITER, c.u.id),
        env.DB.prepare("DELETE FROM sessions WHERE user_id=?").bind(c.u.id), // sign out everywhere
      ]);
      return json({ ok: true });
    }
    // ---- Delete account: needs BOTH the emailed code and the current password ----
    // The code shares the password_resets table (no new migration); its hash is keyed "delete:<id>", so a reset code can never delete an account and vice versa.
    if (a === "delete-request" || a === "delete-verify" || a === "delete-confirm") {
      const u = await sessionUser(env, request); if (!u) return json({ error: "unauthorized" }, 401);
      if (!resetReady(env) || !mailReady(env)) return json({ error: "unavailable", msg: "Account deletion is temporarily unavailable. Please contact contact@gradeenglish.com." }, 503);
      const key = "delete:" + u.id, now = Date.now();
      if (a === "delete-request") {
        const rec = await env.DB.prepare("SELECT code_hash,sent_at FROM password_resets WHERE user_id=?").bind(u.id).first();
        if (rec && now - rec.sent_at < RESEND_COOLDOWN) return json({ error: "cooldown", msg: "Please wait a moment before requesting another code." }, 429);
        if ((await limited(env, "dels:" + u.id, 5, 3600)) || (await limited(env, "fpg:all", DAILY_SEND_CAP, 86400))) return json({ error: "rate" }, 429);
        const code = otp();
        await env.DB.prepare("INSERT INTO password_resets(user_id,code_hash,expires_at,sent_at,sends,attempts) VALUES(?,?,?,?,1,0) ON CONFLICT(user_id) DO UPDATE SET code_hash=excluded.code_hash,expires_at=excluded.expires_at,sent_at=excluded.sent_at,sends=1,attempts=0")
          .bind(u.id, await codeHash(env, key, code), now + OTP_TTL, now).run();
        try { await sendMail(env, { to: u.email, ...deleteEmail(code) }); }
        catch (e) { console.error("account deletion email failed: " + (e && e.message)); await env.DB.prepare("DELETE FROM password_resets WHERE user_id=?").bind(u.id).run(); return json({ error: "mail", msg: "We could not send the email. Please try again." }, 502); }
        return json({ ok: true });
      }
      if (await limited(env, "delv:" + u.id, 10, 900)) return json({ error: "rate" }, 429);
      const code = String(b.code || "").trim().slice(0, 12), pw = String(b.password || "").slice(0, 128);
      const res = await env.DB.prepare("UPDATE password_resets SET attempts=attempts+1 WHERE user_id=? AND attempts<? AND expires_at>?").bind(u.id, MAX_ATTEMPTS, now).run();
      const rec = res.meta.changes ? await env.DB.prepare("SELECT code_hash FROM password_resets WHERE user_id=?").bind(u.id).first() : null;
      if (!rec) return json({ error: "invalid_code", msg: LOCKED }, 400);
      const h = await codeHash(env, key, code);
      const row = await env.DB.prepare("SELECT pw_hash,pw_salt,pw_iter FROM users WHERE id=?").bind(u.id).first();
      const pwOk = same(await hashPw(pw, row.pw_salt, row.pw_iter), row.pw_hash);
      if (!/^\d{6}$/.test(code) || !same(h, rec.code_hash) || !pwOk) return json({ error: "mismatch", msg: "The code or the password is incorrect." }, 403);
      if (a === "delete-verify") { await env.DB.prepare("UPDATE password_resets SET attempts=MAX(attempts-1,0) WHERE user_id=?").bind(u.id).run(); return json({ ok: true }); }
      // certificate tables are removed separately so deletion still works if migration 0005 has not been run
      for (const t of ["certificates", "cert_results"]) await env.DB.prepare("DELETE FROM " + t + " WHERE user_id=?").bind(u.id).run().catch((e) => { if (!/no such table/i.test(String(e))) throw e; });
      await env.DB.batch(["history", "sessions", "password_resets"].map((t) => env.DB.prepare("DELETE FROM " + t + " WHERE user_id=?").bind(u.id))
        .concat(env.DB.prepare("DELETE FROM users WHERE id=?").bind(u.id)));
      return json({ ok: true }, 200, [clrCk("__Host-sid")]);
    }
    if (a === "logout") {
      const t = cookie(request, "__Host-sid");
      if (t) await env.DB.prepare("DELETE FROM sessions WHERE token_hash=?").bind(await sha(t)).run();
      return json({ ok: true }, 200, [clrCk("__Host-sid")]);
    }
    if (a === "password") {
      const u = await sessionUser(env, request); if (!u) return json({ error: "unauthorized" }, 401);
      if (await limited(env, "pw:" + u.id, 5, 900)) return json({ error: "rate" }, 429);
      const cur = String(b.current || "").slice(0, 128), nw = String(b.password || "");
      if (nw.length < 8 || nw.length > 128) return json({ error: "invalid", msg: "New password must be 8–128 characters." }, 400);
      const row = await env.DB.prepare("SELECT pw_hash,pw_salt,pw_iter FROM users WHERE id=?").bind(u.id).first();
      if (!same(await hashPw(cur, row.pw_salt, row.pw_iter), row.pw_hash)) return json({ error: "wrong_password", msg: "Your current password is incorrect." }, 403);
      const salt = rand(16);
      await env.DB.batch([
        env.DB.prepare("UPDATE users SET pw_hash=?,pw_salt=?,pw_iter=? WHERE id=?").bind(await hashPw(nw, salt, ITER), salt, ITER, u.id),
        env.DB.prepare("DELETE FROM sessions WHERE user_id=? AND token_hash<>?").bind(u.id, u.token_hash),
      ]);
      return json({ ok: true });
    }
    return json({ error: "not_found" }, 404);
  } catch (err) { return json({ error: "server_error" }, 500); }
}
