// Certificate rules. Scores used here are always calculated on the server from the submitted answers.
import "../../questions.js";
const { buildTest, grade, LV } = globalThis.GEQ;
export const levelName = (l) => (Object.hasOwn(LV, l) ? LV[l].name : null);
export const passed = (r) => r.score * 100 >= r.total * 80;

// Rebuild the test and grade the answers. Returns null unless there is one answer per question.
export function gradeAttempt(level, test, answers) {
  const t = Number(test);
  if (!levelName(level) || !Number.isInteger(t) || t < 0 || t > 11 || !Array.isArray(answers)) return null;
  const Q = buildTest(level, t);
  if (answers.length !== Q.length) return null;
  let score = 0, total = 0;
  Q.forEach((q, i) => { const [p, m] = grade(q, answers[i]); score += p; total += m; });
  return { test: t, score, total };
}
export async function recordAttempt(env, uid, level, test, answers) {
  const r = gradeAttempt(level, test, answers);
  if (!r) return;
  await env.DB.prepare("INSERT INTO cert_results(user_id,level,test,score,total,ts) VALUES(?,?,?,?,?,?) ON CONFLICT(user_id,level,test) DO UPDATE SET score=excluded.score,total=excluded.total,ts=excluded.ts WHERE excluded.score*cert_results.total>cert_results.score*excluded.total")
    .bind(uid, level, r.test, r.score, r.total, Date.now()).run();
}
export async function progress(env, uid, level) {
  const { results } = await env.DB.prepare("SELECT test,score,total FROM cert_results WHERE user_id=? AND level=? ORDER BY test").bind(uid, level).all();
  const regular = results.filter((r) => r.test < 10 && passed(r)).length;
  const listening = results.some((r) => r.test === 10 && passed(r)), speaking = results.some((r) => r.test === 11 && passed(r));
  return { tests: results.map((r) => ({ ...r, passed: passed(r) })), regular, listening, speaking, eligible: regular >= 3 && listening && speaking };
}
const ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32 characters: no modulo bias, no 0/O or 1/I
export const newId = (level) => { const s = [...crypto.getRandomValues(new Uint8Array(10))].map((n) => ABC[n % 32]).join(""); return `GE-${level}-${s.slice(0, 5)}-${s.slice(5)}`; };
export const cleanName = (v) => {
  const n = String(v || "").normalize("NFC").replace(/\s+/g, " ").trim();
  return n.length >= 2 && n.length <= 60 && /^\p{L}[\p{L}\p{M} .'’-]*$/u.test(n) ? n : null;
};
