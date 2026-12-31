// Transactional email through Resend (https://resend.com).
// The API key and the sender address come ONLY from environment variables (RESEND_API_KEY, RESEND_FROM_EMAIL); nothing is hard-coded or sent to the browser.
export const mailReady = (env) => !!(env.RESEND_API_KEY && env.RESEND_FROM_EMAIL);

export async function sendMail(env, { to, subject, text, html }) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: "Bearer " + env.RESEND_API_KEY, "content-type": "application/json", "user-agent": "gradeenglish-pages/1.0" },
    body: JSON.stringify({ from: env.RESEND_FROM_EMAIL, to: [to], subject, text, html }),
  });
  if (!r.ok) throw new Error("resend_" + r.status); // status only: never log the address, code or response body
}

const wrap = (inner) => `<div style="font-family:Arial,Helvetica,sans-serif;background:#f5f1fa;padding:24px"><div style="max-width:480px;margin:0 auto;background:#ffffff;border:1px solid #ddd3ec;border-radius:14px;padding:28px;color:#2a1f3d"><div style="font-size:22px;font-weight:800;color:#5b2d8e;margin-bottom:16px">Grade English</div>${inner}<p style="font-size:12px;color:#6f6385;margin:24px 0 0">This is an automated message from gradeenglish.com. Please do not reply.</p></div></div>`;

export const resetEmail = (code) => ({
  subject: "Your Grade English Password Reset Code",
  text: `Your Grade English password reset code is: ${code}\n\nThis code expires in 10 minutes and can be used only once.\n\nIf you did not request a password reset, you can ignore this email. Your password will not be changed.\n\nGrade English (gradeenglish.com)`,
  html: wrap(`<p style="font-size:16px;margin:0 0 12px">Use this code to reset your password:</p><p style="font-size:34px;font-weight:800;letter-spacing:8px;margin:12px 0;color:#2a1f3d">${code}</p><p style="font-size:14px;margin:0 0 8px">This code expires in <b>10 minutes</b> and can be used only once.</p><p style="font-size:14px;margin:0">If you did not request a password reset, you can ignore this email. Your password will not be changed.</p>`),
});

export const deleteEmail = (code) => ({
  subject: "Your Grade English account deletion code",
  text: `Your code to delete your Grade English account is: ${code}\n\nIt expires in 10 minutes. Deleting the account also requires your password and cannot be undone.\n\nIf you did not request this, do not share the code, and change your password at https://gradeenglish.com.\n\nGrade English (gradeenglish.com)`,
  html: wrap(`<p style="font-size:16px;margin:0 0 12px">Use this code to delete your account:</p><p style="font-size:34px;font-weight:800;letter-spacing:8px;margin:12px 0;color:#2a1f3d">${code}</p><p style="font-size:14px;margin:0 0 8px">It expires in <b>10 minutes</b>. Deleting the account also requires your password and cannot be undone.</p><p style="font-size:14px;margin:0">If you did not request this, do not share the code, and change your password.</p>`),
});
