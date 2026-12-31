(() => {
  const el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [x, v] of Object.entries(a)) x === "class" ? (e.className = v) : x === "text" ? (e.textContent = v) : e.setAttribute(x, v); k.forEach((c) => e.append(c)); return e; };
  const post = async (u, b) => { try { const r = await fetch(u, { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json", "x-csrf": "1" }, body: JSON.stringify(b || {}) }); return { ok: r.ok, s: r.status, d: await r.json().catch(() => ({})) }; } catch (e) { return { ok: false, s: 0, d: {} }; } };
  const GE = (window.GE = { me: { user: null, guest: null }, post, openSignup, openLogin });
  let ov = null, tsOff = null;
  const close = () => { if (tsOff) { tsOff(); tsOff = null; } if (ov) { ov.remove(); ov = null; } };
  /* Cloudflare Turnstile (bot protection on sign-up). The site key is public; the secret key lives only in Cloudflare (env TURNSTILE_SECRET_KEY). The script is loaded only when the create-account form opens. */
  const TS_KEY = "0x4AAAAAAGy7ANoney-uNSac", TS_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  const tsReady = () => new Promise((res, rej) => {
    if (!document.querySelector('script[src^="https://challenges.cloudflare.com/turnstile/"]')) { const s = document.createElement("script"); s.src = TS_SRC; s.async = true; s.defer = true; document.head.append(s); }
    let n = 0; const t = setInterval(() => { if (window.turnstile && window.turnstile.render) { clearInterval(t); res(); } else if (++n > 150) { clearInterval(t); rej(new Error("turnstile")); } }, 100);
  });
  function captcha() {
    let wid = null, tok = "";
    const box = el("div", { class: "gm-ts" });
    const cap = { el: box, onChange() {}, token: () => tok,
      reset() { tok = ""; try { if (wid !== null) window.turnstile.reset(wid); } catch (e) {} cap.onChange(); } };
    const set = (v) => { tok = v; cap.onChange(); };
    tsReady().then(() => {
      if (!box.isConnected) return;
      wid = window.turnstile.render(box, { sitekey: TS_KEY, theme: "auto", size: box.clientWidth < 300 ? "compact" : "flexible",
        callback: (t) => set(t), "expired-callback": () => set(""), "error-callback": () => set("") });
    }).catch(() => box.replaceChildren(el("p", { class: "gm-ts-err", text: "The verification could not load. Please refresh the page and try again." })));
    cap.destroy = () => { try { if (wid !== null) window.turnstile.remove(wid); } catch (e) {} };
    return cap;
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  /* Navigation drawer (phones and tablets; on wide screens the header is the normal bar) */
  (() => {
    const b = document.querySelector(".sh-burger"), d = document.getElementById("sh-drawer"), sc = document.querySelector(".sh-scrim"), x = d && d.querySelector(".sh-close");
    if (!b || !d) return;
    const root = document.documentElement, isOpen = () => root.classList.contains("sh-open");
    const set = (o) => { root.classList.toggle("sh-open", o); b.setAttribute("aria-expanded", String(o)); b.setAttribute("aria-label", o ? "Close menu" : "Open menu"); if (sc) sc.hidden = !o; };
    const shut = (back) => { if (!isOpen()) return; set(false); if (back) b.focus(); };
    b.addEventListener("click", () => { if (isOpen()) shut(true); else { set(true); if (x) x.focus(); } });
    if (x) x.addEventListener("click", () => shut(true));
    if (sc) sc.addEventListener("click", () => shut(false));
    d.addEventListener("click", (e) => { if (e.target.closest("a, .sh-auth button")) shut(false); });
    document.addEventListener("keydown", (e) => {
      if (!isOpen()) return;
      if (e.key === "Escape") return shut(true);
      if (e.key !== "Tab") return;
      const f = [...d.querySelectorAll("a, button")].filter((n) => !n.hidden && n.offsetParent !== null); if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
    const mq = window.matchMedia("(max-width:1180px)"); const off = (ev) => { if (!ev.matches) shut(false); };
    if (mq.addEventListener) mq.addEventListener("change", off); else if (mq.addListener) mq.addListener(off);
  })();

  function render() {
    const s = document.getElementById("sh-auth"); if (!s) return;
    s.replaceChildren();
    if (GE.me.user) { s.append(el("a", { class: "sh-btn", href: "/history", text: "Test History" }), el("a", { class: "sh-btn", href: "/profile", text: "Profile" })); }
    else {
      const a = el("button", { class: "sh-btn sh-pri", type: "button", text: "Create Free Account" }), b = el("button", { class: "sh-btn", type: "button", text: "Log In" });
      a.onclick = () => openSignup(); b.onclick = () => openLogin(); s.append(a, b);
    }
    s.hidden = false;
  }
  function done(d) {
    GE.me.user = d.user; close(); render();
    if (/^\/(tests|english-test|profile|history|certificate)/.test(location.pathname)) location.reload();
  }
  function open(title, note, fields, label, submit, footer, agree, cap) {
    close();
    tsOff = cap ? cap.destroy : null;
    const err = el("div", { class: "gm-err", role: "alert" });
    const x = el("button", { type: "button", class: "gm-x", "aria-label": "Close", text: "×" }); x.onclick = close;
    const form = el("form", { class: "gm-box", novalidate: "" }, x, el("h2", { text: title }));
    if (note) form.append(el("p", { class: "gm-note", text: note }));
    fields.forEach((f) => { form.append(el("label", {}, f.label, el("input", { type: f.type, name: f.name, autocomplete: f.ac, maxlength: f.max || 128, ...(f.mode ? { inputmode: f.mode } : {}) }))); if (f.after) form.append(f.after); });
    const btn = el("button", { class: "gm-go", type: "submit", text: label });
    const box = agree && agree.querySelector("input"), lock = () => { btn.disabled = (!!box && !box.checked) || (!!cap && !cap.token()); };
    if (agree) { form.append(agree); box.addEventListener("change", lock); }
    if (cap) { form.append(cap.el); cap.onChange = lock; }
    form.append(err, btn); if (footer) form.append(footer);
    lock();
    form.onsubmit = async (e) => { e.preventDefault(); if ((box && !box.checked) || (cap && !cap.token())) return; err.replaceChildren(); btn.disabled = true; const v = {}; fields.forEach((f) => (v[f.name] = form.elements[f.name].value)); if (box) v.tos = box.checked; if (cap) v.turnstile = cap.token(); try { await submit(v, err); } finally { if (cap && ov) cap.reset(); lock(); } };
    ov = el("div", { class: "gm" }, form);
    ov.addEventListener("mousedown", (e) => { if (e.target === ov) close(); });
    document.body.append(ov); form.querySelector("input").focus();
  }
  const link = (t, fn) => { const b = el("button", { type: "button", class: "gm-link", text: t }); b.onclick = fn; return b; };
  function openSignup(note) {
    open("Create Free Account", note, [
      { label: "Email", type: "email", name: "email", ac: "email", max: 254 },
      { label: "Username", type: "text", name: "username", ac: "username", max: 20 },
      { label: "Password (min. 8 characters)", type: "password", name: "password", ac: "new-password" },
    ], "Create account", async (v, err) => {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) return err.append("Please enter a valid email address.");
      if (!/^[A-Za-z0-9]{3,20}$/.test(v.username)) return err.append("Username must be 3–20 characters: letters and numbers only.");
      if (v.password.length < 8) return err.append("Password must be at least 8 characters.");
      if (!v.tos) return err.append("Please accept the Terms of Service to create an account.");
      if (!v.turnstile) return err.append("Please complete the verification.");
      const r = await post("/auth/register", v);
      if (r.ok) return done(r.d);
      err.append(r.s === 409 ? "That email or username is already in use." : r.s === 429 ? "Too many attempts. Please try again later." : r.d.msg || "Something went wrong. Please try again.");
    }, el("p", { class: "gm-foot" }, "Already have an account? ", link("Log in", () => openLogin())),
    el("label", { class: "gm-tos" }, el("input", { type: "checkbox", name: "tos" }), el("span", {}, "By checking this box I accept the ", el("a", { href: "/terms", target: "_blank", rel: "noopener", text: "Terms of Service" }), ".")), captcha());
  }
  /* ---- Forgot password: email -> 6-digit code -> new password, all inside the modal ---- */
  const backLink = () => el("p", { class: "gm-foot" }, link("Back to log in", () => openLogin()));
  function openForgot(email) {
    open("Reset your password", "Enter the email address of your account and we’ll send you a 6-digit code.", [
      { label: "Email", type: "email", name: "email", ac: "email", max: 254 },
    ], "Send code", async (v, err) => {
      const e = v.email.trim();
      if (!e) return err.append("Please enter your email address.");
      const r = await post("/auth/reset-request", { email: e, turnstile: v.turnstile });
      if (r.ok) { const n = Date.now(); return openCode(e, { next: n + 90000, exp: n + 600000, n: 0 }); }
      if (r.s === 429) return err.append("Too many requests. Please try again later.");
      err.append(r.d.msg || "Something went wrong. Please try again.");
    }, backLink(), null, captcha());
    if (email) { const i = ov && ov.querySelector("input[name=email]"); if (i) i.value = email; }
  }
  function openCode(email, st) {
    const msg = el("p", { class: "gm-ok", role: "status" }), act = el("button", { type: "button", class: "gm-link" });
    const box = el("div", { class: "gm-rs" }, msg, act, link("Back to log in", () => openLogin()));
    const paint = () => {
      if (!box.isConnected) return clearInterval(tm);
      const left = Math.ceil((st.next - Date.now()) / 1000);
      act.disabled = false; act.onclick = null;
      if (Date.now() >= st.exp) { act.textContent = "Code expired. Start again"; act.onclick = () => openForgot(email); }
      else if (st.n >= 2) { act.textContent = "No more resends. Start again if you need a new code"; act.onclick = () => openForgot(email); }
      else if (left > 0) { act.disabled = true; act.textContent = "Resend code in " + Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); }
      else { act.textContent = "Resend code"; act.onclick = resend; }
    };
    const resend = async () => {
      act.disabled = true; msg.textContent = "";
      const r = await post("/auth/reset-resend", { email });
      if (r.ok) { const n = Date.now(); st.next = n + 90000; st.exp = n + 600000; st.n++; msg.textContent = "If an account exists for that email, a new code is on its way. Check your spam folder too."; }
      else msg.textContent = r.s === 429 ? "Too many requests. Please try again later." : (r.d.msg || "Something went wrong. Please try again.");
      paint();
    };
    const tm = setInterval(paint, 1000);
    open("Enter your code", "If an account exists for " + email + ", we’ve sent a 6-digit code. It expires in 10 minutes.", [
      { label: "6-digit code", type: "text", name: "code", ac: "one-time-code", max: 6, mode: "numeric" },
    ], "Verify code", async (v, err) => {
      const code = v.code.trim();
      if (!/^\d{6}$/.test(code)) return err.append("Enter the 6-digit code from your email.");
      const r = await post("/auth/reset-verify", { email, code });
      if (r.ok) { clearInterval(tm); return openNewPw(email, code); }
      if (r.s === 429) return err.append("Too many attempts. Please try again later.");
      if (r.d.error === "too_many_attempts") return err.append(r.d.msg, " ", link("Start again", () => openForgot(email)));
      err.append(r.d.msg || "Something went wrong. Please try again.");
    }, box);
    paint();
  }
  function openNewPw(email, code) {
    open("Choose a new password", "Your code was accepted. Enter a new password (8–128 characters).", [
      { label: "New password", type: "password", name: "pw1", ac: "new-password" },
      { label: "Confirm new password", type: "password", name: "pw2", ac: "new-password" },
    ], "Update password", async (v, err) => {
      if (v.pw1.length < 8 || v.pw1.length > 128) return err.append("Password must be 8–128 characters.");
      if (v.pw1 !== v.pw2) return err.append("The two passwords do not match.");
      const r = await post("/auth/reset-confirm", { email, code, password: v.pw1 });
      if (r.ok) return openLogin("Your password has been updated. Please log in with your new password.");
      if (r.s === 429) return err.append("Too many attempts. Please try again later.");
      if (r.d.error === "invalid_code" || r.d.error === "too_many_attempts") return err.append("This code has expired or is no longer valid. ", link("Start again", () => openForgot(email)));
      err.append(r.d.msg || "Something went wrong. Please try again.");
    }, backLink());
  }
  function openLogin(note) {
    open("Log In", note, [
      { label: "Username or email", type: "text", name: "id", ac: "username", max: 254 },
      { label: "Password", type: "password", name: "password", ac: "current-password", after: el("p", { class: "gm-forgot" }, link("Forgot password?", () => openForgot())) },
    ], "Log in", async (v, err) => {
      const r = await post("/auth/login", v);
      if (r.ok) return done(r.d);
      if (r.s === 429) return err.append("Too many attempts. Please try again later.");
      if (r.s === 401) return err.append("Account doesn’t exist or password is incorrect. Don’t have an account? ", link("Create one for free!", () => openSignup()));
      err.append("Something went wrong. Please try again.");
    });
  }
  GE.ready = fetch("/auth/me", { credentials: "same-origin" }).then((r) => r.json()).then((d) => { GE.me = { user: d.user || null, guest: d.guest || null }; }).catch(() => {}).then(render);
})();

(function(){
function boxes(i){if(i.dataset.otp)return;i.dataset.otp=1;var w=document.createElement("span");w.className="otp";i.parentNode.insertBefore(w,i);w.appendChild(i);for(var n=0;n<6;n++)w.appendChild(document.createElement("i"));
var c=w.querySelectorAll("i");function draw(){var v=i.value.replace(/\D/g,"").slice(0,6);if(v!==i.value)i.value=v;c.forEach(function(b,k){b.textContent=v[k]||"";b.className=document.activeElement===i&&k===Math.min(v.length,5)?"on":""})}
["input","focus","blur"].forEach(function(e){i.addEventListener(e,draw)});if(i.form)i.form.addEventListener("reset",function(){setTimeout(draw)});draw()}
function scan(){document.querySelectorAll('input[name="code"]').forEach(boxes)}
new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});scan();
var s=document.getElementById("dsend"),f=document.getElementById("delf");if(s&&f){f.classList.add("nocode");s.addEventListener("click",function(){f.classList.remove("nocode");var i=f.querySelector('input[name="code"]');if(i)i.focus()})}
})();
