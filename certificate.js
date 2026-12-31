(async () => {
  const LEVELS = { A1: "Beginner", A2: "Elementary", B1: "Intermediate", B2: "Upper-intermediate", C1: "Advanced", C2: "Proficiency" };
  if (window.GE_LEVELS) Object.assign(LEVELS, window.GE_LEVELS);
  const level = LEVELS[new URLSearchParams(location.search).get("level")] ? new URLSearchParams(location.search).get("level") : "A1";
  const box = document.getElementById("box");
  const el = (t, a = {}, ...k) => { const e = document.createElement(t); Object.assign(e, a); e.append(...k); return e; };
  Object.keys(LEVELS).forEach((l) => document.getElementById("lvls").append(el("a", { href: "/certificate?level=" + l, textContent: l, ...(l === level ? { ariaCurrent: "page" } : {}) })));
  await new Promise((r) => (window.GE ? r() : addEventListener("DOMContentLoaded", r)));
  await GE.ready;
  if (!GE.me.user) {
    const b = el("button", { className: "pf-go", type: "button", textContent: "Log in", onclick: () => GE.openLogin("Log in to get your certificate.") });
    box.replaceChildren(el("p", { textContent: "Please log in to see your progress and get your certificate." }), b);
    return b.click();
  }
  let d;
  try { const r = await fetch("/certificates?level=" + level, { credentials: "same-origin" }); if (!r.ok) throw 0; d = await r.json(); }
  catch (e) { return box.replaceChildren(el("p", { textContent: "Your progress could not be loaded. Please refresh the page." })); }

  const name = (t) => (t === 10 ? "Listening test" : t === 11 ? "Speaking test" : "Test " + (t + 1));
  const req = (done, text) => el("li", { className: done ? "done" : "todo", textContent: (done ? "✓ Completed: " : "✗ Still needed: ") + text });
  const status = el("div", { className: "pf" }, el("h2", { textContent: `${level} ${d.levelName}: your progress` }),
    el("p", { textContent: `To earn this certificate, score at least 80% on 3 different ${level} regular tests, on the ${level} Listening test and on the ${level} Speaking test. Only your best score for each test counts.` }),
    el("ul", { className: "req" }, req(d.regular >= 3, `3 regular tests (${Math.min(d.regular, 3)} of 3)`), req(d.listening, "Listening test"), req(d.speaking, "Speaking test")));
  if (d.tests.length) status.append(el("table", { className: "sc" }, ...d.tests.map((t) => el("tr", {}, el("td", { textContent: name(t.test) }),
    el("td", { textContent: `${t.score} / ${t.total} (${Math.floor((t.score * 100) / t.total)}%) ${t.passed ? "✓ counts" : "below 80%"}` })))));
  status.append(el("p", {}, el("a", { href: "/tests/" + level, textContent: `Go to the ${level} tests` })));
  box.replaceChildren(status);
  let cert = d.certificate;
  if (!cert && !d.eligible) return;

  const input = el("input", { type: "text", maxLength: 60, value: cert ? cert.name : "", autocomplete: "name" });
  const msg = el("div", { className: "pf-msg", role: "status" });
  const save = el("button", { className: "pf-go", type: "submit" }), pdf = el("button", { className: "pf-go pf-out", type: "button", textContent: "Download PDF" });
  const cv = el("canvas", { id: "cv", width: 3508, height: 2480, role: "img", ariaLabel: "Certificate preview" });
  const form = el("form", { className: "pf", noValidate: true }, el("h2", { textContent: "Your certificate" }), el("label", { textContent: "Name on the certificate" }, input), msg, save, pdf);
  box.append(form, cv);

  const logo = new Image(); logo.src = "/logo.png";
  await Promise.all([logo.decode().catch(() => {}), document.fonts.load('800 100px "Fraunces"'), document.fonts.load('700 50px "Nunito"')]).catch(() => {});
  const paint = () => {
    const clean = !!cert && input.value.trim() === cert.name;
    draw(cv, { logo, level, levelName: d.levelName, name: input.value.trim() || "Your Name", cert });
    save.textContent = cert ? "Save name" : "Generate certificate"; save.hidden = clean; pdf.hidden = !clean;
  };
  input.oninput = paint; paint();
  form.onsubmit = async (e) => {
    e.preventDefault(); if (save.hidden) return; save.disabled = true; msg.textContent = "";
    const r = await GE.post("/certificates", { level, name: input.value }); save.disabled = false;
    if (!r.ok) { msg.style.color = "#d64545"; msg.textContent = r.d.msg || "Something went wrong. Please try again."; return; }
    cert = r.d.certificate; input.value = cert.name; msg.style.color = "#1f9d55"; msg.textContent = "Saved. You can now download your PDF."; paint();
  };
  pdf.onclick = () => download(cv, `Grade-English-${level}-certificate.pdf`);

  /* ---------- drawing: A4 landscape at 300 dpi ---------- */
  function draw(c, o) {
    const x = c.getContext("2d"), W = c.width, H = c.height, P = "#5b2d8e", INK = "#2a1f3d", MUTED = "#6f6385";
    const gold = x.createLinearGradient(0, 0, W, H); ["#8a6a1f", "#e9cf7e", "#a9822c", "#f3dfa0", "#8a6a1f"].forEach((col, i) => gold.addColorStop(i / 4, col));
    const F = (s, w = 700, f = "Nunito") => `${w} ${s}px "${f}", Georgia, serif`;
    const text = (t, cx, y, s, col, w, f, max = W - 700) => { x.fillStyle = col; x.textAlign = "center"; x.textBaseline = "alphabetic"; while (s > 30) { x.font = F(s, w, f); if (x.measureText(t).width <= max) break; s -= 4; } x.fillText(t, cx, y); };
    x.fillStyle = "#fffdf8"; x.fillRect(0, 0, W, H);
    x.strokeStyle = P; x.lineWidth = 36; x.strokeRect(80, 80, W - 160, H - 160);
    x.strokeStyle = gold; x.lineWidth = 12; x.strokeRect(128, 128, W - 256, H - 256); x.lineWidth = 3; x.strokeRect(152, 152, W - 304, H - 304);
    [[152, 152], [W - 152, 152], [152, H - 152], [W - 152, H - 152]].forEach(([a, b]) => { x.save(); x.translate(a, b); x.rotate(Math.PI / 4); x.fillStyle = gold; x.fillRect(-34, -34, 68, 68); x.restore(); });
    if (o.logo.width) x.drawImage(o.logo, W / 2 - 397, 250, 794, 160);
    text("Certificate of Completion", W / 2, 640, 170, P, 800, "Fraunces");
    text("This certifies that", W / 2, 800, 62, MUTED, 500);
    text(o.name, W / 2, 1030, 180, INK, 600, "Fraunces");
    x.fillStyle = gold; x.fillRect(W / 2 - 800, 1090, 1600, 7);
    text("has successfully completed the Grade English assessment at", W / 2, 1230, 62, MUTED, 500);
    text(`CEFR level ${o.level} · ${o.levelName}`, W / 2, 1390, 110, P, 800, "Fraunces");
    text("with at least 80% on three tests, the listening test and the speaking test.", W / 2, 1500, 52, MUTED, 500);
    const date = new Date(o.cert ? o.cert.issued : Date.now()).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    text("Date of issue", 700, 1830, 44, MUTED, 500); text(date, 700, 1910, 66, INK, 800);
    text("Certificate ID", 700, 2040, 44, MUTED, 500); text(o.cert ? o.cert.id : "Issued when generated", 700, 2115, 56, INK, 800, "Nunito", 900);
    seal(x, W / 2, 1900, 290, o.level, gold);
    if (o.cert && window.qrcode) {
      const url = location.origin + "/verify?id=" + o.cert.id, q = qrcode(0, "M"); q.addData(url); q.make();
      const n = q.getModuleCount(), m = Math.floor(360 / n), left = 2800 - (n * m) / 2;
      x.fillStyle = INK; for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) x.fillRect(left + k * m, 1700 + r * m, m, m);
      text("Verify at " + location.host + "/verify", 2800, 2125, 40, MUTED, 700, "Nunito", 800);
    }
    text("A Grade English certificate of completion and assessment. It is not an accredited qualification or an official CEFR certification.", W / 2, 2270, 36, MUTED, 500);
    if (!o.cert) { x.save(); x.translate(W / 2, H / 2); x.rotate(-0.45); x.globalAlpha = 0.1; text("PREVIEW", 0, 160, 600, P, 800, "Nunito", W); x.restore(); }
  }
  /* embossed gold rim, purple ink ring with lettering */
  function seal(x, cx, cy, R, lv, gold) {
    x.save(); x.translate(cx, cy);
    gold = x.createLinearGradient(-R, -R, R, R); ["#b98d2a", "#fbe9a6", "#c9a13b", "#f7e29a", "#a57c24"].forEach((col, i) => gold.addColorStop(i / 4, col));
    x.shadowColor = "rgba(60,35,5,.35)"; x.shadowBlur = 30; x.shadowOffsetY = 12;
    x.beginPath(); for (let i = 0; i <= 120; i++) { const a = (i * Math.PI) / 60, r = i % 2 ? R : R - 18; x.lineTo(r * Math.cos(a), r * Math.sin(a)); } x.fillStyle = gold; x.fill();
    x.shadowColor = "transparent";
    const disc = (r, fill) => { x.beginPath(); x.arc(0, 0, r, 0, Math.PI * 2); x.fillStyle = fill; x.fill(); };
    disc(R - 30, "#4a2277"); disc(R - 42, gold); disc(R - 50, "#5b2d8e"); disc(R - 120, gold); disc(R - 128, "#fffdf8");
    x.font = '800 46px "Nunito", sans-serif'; x.fillStyle = "#f6e5ab"; x.textAlign = "center"; x.textBaseline = "middle";
    const arc = (t, top) => {
      const r = R - 85, chars = [...t], widths = chars.map((ch) => x.measureText(ch).width + 7), span = widths.reduce((a, b) => a + b, 0) / r;
      let a = (top ? -Math.PI / 2 - span / 2 : Math.PI / 2 + span / 2);
      chars.forEach((ch, i) => { const step = widths[i] / r, m = a + (top ? step / 2 : -step / 2); x.save(); x.translate(r * Math.cos(m), r * Math.sin(m)); x.rotate(m + (top ? Math.PI / 2 : -Math.PI / 2)); x.fillText(ch, 0, 0); x.restore(); a += top ? step : -step; });
    };
    arc("GRADE ENGLISH", true); arc("CERTIFIED", false);
    [-1, 1].forEach((s) => x.fillText("★", s * (R - 85), 0));
    x.fillStyle = "#5b2d8e"; x.font = '800 130px "Fraunces", Georgia, serif'; x.fillText("A+", 0, -28);
    x.font = '800 62px "Nunito", sans-serif'; x.fillText(lv, 0, 80);
    x.restore();
  }
  /* a one-page PDF holding the canvas as a 300 dpi JPEG */
  function download(c, file) {
    const jpg = atob(c.toDataURL("image/jpeg", 0.95).split(",")[1]), content = "q 841.89 0 0 595.28 0 0 cm /I Do Q";
    const objs = ["<</Type/Catalog/Pages 2 0 R>>", "<</Type/Pages/Kids[3 0 R]/Count 1>>",
      "<</Type/Page/Parent 2 0 R/MediaBox[0 0 841.89 595.28]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>",
      `<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>\nstream\n${jpg}\nendstream`,
      `<</Length ${content.length}>>\nstream\n${content}\nendstream`];
    let out = "%PDF-1.4\n"; const at = [];
    objs.forEach((o, i) => { at.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
    const xref = out.length;
    out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + at.map((n) => String(n).padStart(10, "0") + " 00000 n \n").join("") + `trailer\n<</Size ${objs.length + 1}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`;
    const bytes = Uint8Array.from(out, (ch) => ch.charCodeAt(0));
    const a = el("a", { href: URL.createObjectURL(new Blob([bytes], { type: "application/pdf" })), download: file });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
})();
