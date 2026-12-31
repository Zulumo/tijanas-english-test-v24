Grade English - upload everything in this folder to the ROOT of a GitHub repo.
Database schema: migrations/0001_init.sql, then 0002 and 0003 in order (paste each into the D1 console).
Run 0003_tos_acceptance.sql BEFORE deploying code that registers users, or sign-ups will fail.
Required Pages bindings:  DB (D1), AI (Workers AI).   Required secret: SESSION_SECRET.
The old KV binding HISTORY is no longer used.

Turnstile (sign-up bot protection): the site key is in site.js. Add the SECRET key in Cloudflare Pages > Settings > Variables and Secrets as TURNSTILE_SECRET_KEY (type Secret). Never commit it. Sign-ups are refused while it is missing.

Password reset (Forgot password?): needs migrations/0004_password_reset.sql run once in the D1 console, plus these Cloudflare Pages variables (type Secret, Production and Preview):
  RESEND_API_KEY, RESEND_FROM_EMAIL (e.g. Grade English <noreply@gradeenglish.com>), PASSWORD_RESET_OTP_SECRET (random, at least 32 characters).
The feature refuses to run (503) while any of them is missing. Never commit these values.
