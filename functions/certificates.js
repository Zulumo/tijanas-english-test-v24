// /certificates  GET ?id=  public verification · GET ?level=  my progress · GET  my certificates · POST {level,name}  issue or rename
import { json, csrfOk, limited, sessionUser, ip } from "./_lib/util.js";
import { levelName, progress, newId, cleanName } from "./_lib/cert.js";

const view = (c) => ({ id: c.id, level: c.level, levelName: levelName(c.level), name: c.name, issued: c.issued_at });

export async function onRequest({ request, env }) {
  try {
    if (!env.DB || !env.SESSION_SECRET) return json({ error: "server_not_configured" }, 500);
    const q = new URL(request.url).searchParams, get = request.method === "GET";
    if (get && q.has("id")) {
      if (await limited(env, "cv:" + ip(request), 60, 600)) return json({ error: "rate" }, 429);
      const c = await env.DB.prepare("SELECT id,level,name,issued_at FROM certificates WHERE id=?").bind(String(q.get("id")).trim().toUpperCase().slice(0, 40)).first();
      return c ? json({ valid: true, certificate: view(c) }) : json({ valid: false }, 404);
    }
    const u = await sessionUser(env, request);
    if (!u) return json({ error: "unauthorized" }, 401);
    const mine = (level) => env.DB.prepare("SELECT id,level,name,issued_at FROM certificates WHERE user_id=? AND level=?").bind(u.id, level).first();
    if (get) {
      const level = q.get("level");
      if (!level) {
        const { results } = await env.DB.prepare("SELECT id,level,name,issued_at FROM certificates WHERE user_id=? ORDER BY level").bind(u.id).all();
        return json({ certificates: results.map(view) });
      }
      if (!levelName(level)) return json({ error: "bad_level" }, 400);
      const c = await mine(level);
      return json({ level, levelName: levelName(level), ...(await progress(env, u.id, level)), certificate: c ? view(c) : null });
    }
    if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
    if (!csrfOk(request)) return json({ error: "forbidden" }, 403);
    if (await limited(env, "cert:" + u.id, 20, 3600)) return json({ error: "rate" }, 429);
    const b = (await request.json().catch(() => null)) || {}, level = String(b.level || ""), name = cleanName(b.name);
    if (!levelName(level)) return json({ error: "bad_level" }, 400);
    if (!name) return json({ error: "bad_name", msg: "Enter your name using 2–60 letters. Spaces, hyphens, apostrophes and dots are allowed." }, 400);
    if (await mine(level)) await env.DB.prepare("UPDATE certificates SET name=? WHERE user_id=? AND level=?").bind(name, u.id, level).run();
    else {
      if (!(await progress(env, u.id, level)).eligible) return json({ error: "not_eligible", msg: "You have not met all the requirements for this certificate yet." }, 403);
      await env.DB.prepare("INSERT INTO certificates(id,user_id,level,name,issued_at) VALUES(?,?,?,?,?) ON CONFLICT(user_id,level) DO NOTHING").bind(newId(level), u.id, level, name, Date.now()).run();
    }
    return json({ certificate: view(await mine(level)) });
  } catch (e) { console.error("certificates: " + (e && e.message)); return json({ error: "server_error" }, 500); }
}
