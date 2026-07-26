/* ============================================================
   script.js — rendering, live background, typing, theme, chatbot.
   All content comes from data.js (RESUME object).
   ============================================================ */

const $ = (s) => document.querySelector(s);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------- back to top ---------------- */
(function toTop() {
  const btn = $("#to-top");
  btn.hidden = false;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
})();

/* ---------------- render from data.js ---------------- */
(function render() {
  // hero
  $("#hero-tagline").textContent = RESUME.tagline;
  $("#hero-socials").innerHTML = `
    <a href="mailto:${RESUME.email}">✉ Email</a>
    <a href="${RESUME.links.linkedin}" target="_blank" rel="noopener">in/ LinkedIn</a>
    <a href="${RESUME.links.github}" target="_blank" rel="noopener">gh/ GitHub</a>
    <a href="${RESUME.links.leetcode}" target="_blank" rel="noopener">lc/ LeetCode</a>`;

  // resume button — link comes from data.js (RESUME.resumeUrl)
  const resumeBtn = $("#resume-btn");
  if (RESUME.resumeUrl && RESUME.resumeUrl.trim()) {
    resumeBtn.href = RESUME.resumeUrl;
  } else {
    resumeBtn.removeAttribute("target");
    resumeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      resumeBtn.textContent = "Resume coming soon ✨";
      setTimeout(() => (resumeBtn.textContent = "⬇ Download Resume"), 1800);
    });
  }

  // about
  $("#about-text").innerHTML = RESUME.about.map((p) => `<p>${p}</p>`).join("");
  $("#about-stats").innerHTML = RESUME.aboutStats
    .map((s) => `<div class="stat glass"><b class="grad-text">${s.value}</b><span>${s.label}</span></div>`)
    .join("");

  // education
  $("#education-list").innerHTML = RESUME.education
    .map(
      (e) => `
    <article class="edu-card glass reveal">
      <div class="edu-head"><h3>${e.degree}</h3><span class="edu-period">${e.period}</span></div>
      <p class="edu-school">${e.school} · ${e.place}</p>
      <p class="edu-detail">${e.detail.replace("CGPA: 8.8 / 10", "<strong>CGPA: 8.8 / 10</strong>")}</p>
    </article>`
    )
    .join("");

  // experience
  $("#experience-list").innerHTML = RESUME.experience
    .map(
      (x) => `
    <article class="tl-item glass reveal">
      <h3>${x.title}</h3>
      <div class="tl-meta"><span>${x.org}</span><span class="mono">${x.period}</span></div>
      <ul>${x.points.map((p) => `<li>${p}</li>`).join("")}</ul>
    </article>`
    )
    .join("");

  // skills
  $("#skills-grid").innerHTML = RESUME.skills
    .map(
      (g) => `
    <div class="skill-card glass reveal">
      <h3><span class="skill-icon">${g.icon}</span>${g.group}</h3>
      <div class="chips">${g.items.map((i) => `<span class="chip">${i}</span>`).join("")}</div>
    </div>`
    )
    .join("");

  // projects
  $("#projects-grid").innerHTML = RESUME.projects
    .map(
      (p) => `
    <article class="project-card glass reveal">
      <span class="project-tag">${p.tag}</span>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="chips">${p.tech.map((t) => `<span class="chip">${t}</span>`).join("")}</div>
      <div class="project-foot">
        <a class="project-link" href="${p.link}" target="_blank" rel="noopener">View on GitHub →</a>
      </div>
    </article>`
    )
    .join("");

  // extracurriculars
  $("#extra-list").innerHTML = RESUME.extracurriculars.map((e) => `<li>${e}</li>`).join("");

  // certificates
  $("#certs-grid").innerHTML = RESUME.certifications
    .map(
      (c) => `
    <article class="cert-card glass reveal">
      <span class="cert-issuer">${c.issuer}</span>
      <h3>${c.name}</h3>
      <p class="cert-note">${c.note}</p>
      <a class="cert-link" href="${c.link}" target="_blank" rel="noopener">Verify certificate ↗</a>
    </article>`
    )
    .join("");

  // contact
  $("#contact-links").innerHTML = `
    <a href="mailto:${RESUME.email}"><span class="cl-icon">✉️</span>${RESUME.email}</a>
    <a href="${RESUME.links.linkedin}" target="_blank" rel="noopener"><span class="cl-icon">💼</span>LinkedIn — lakshmi-pavitra</a>
    <a href="${RESUME.links.github}" target="_blank" rel="noopener"><span class="cl-icon">🐙</span>GitHub — Pavireddy1511</a>
    <a href="${RESUME.links.leetcode}" target="_blank" rel="noopener"><span class="cl-icon">🧩</span>LeetCode profile</a>
    <a><span class="cl-icon">📍</span>${RESUME.location}</a>`;

  $("#year").textContent = new Date().getFullYear();
})();

/* ---------------- hero typing ---------------- */
(function heroTyping() {
  const el = $("#hero-typed");
  const words = RESUME.heroTyping;
  if (reduceMotion) { el.textContent = words[0]; return; }
  let w = 0, i = 0, deleting = false;
  (function tick() {
    const word = words[w];
    el.textContent = word.slice(0, i);
    if (!deleting && i < word.length) { i++; setTimeout(tick, 70); }
    else if (!deleting) { deleting = true; setTimeout(tick, 1500); }
    else if (i > 0) { i--; setTimeout(tick, 35); }
    else { deleting = false; w = (w + 1) % words.length; setTimeout(tick, 350); }
  })();
})();

/* ---------------- live writing terminal ---------------- */
(function liveWriting() {
  const body = $("#terminal-body");
  const lines = RESUME.liveWriting;
  let started = false;

  const io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !started) { started = true; run(); io.disconnect(); }
  }, { threshold: 0.3 });
  io.observe(body);

  function run() {
    if (reduceMotion) {
      body.innerHTML = lines.map((l, n) => lineHTML(n, l)).join("\n");
      return;
    }
    let li = 0, ci = 0, done = [];
    (function type() {
      const line = lines[li];
      const current = lineHTML(li, line.slice(0, ci)) + '<span class="t-caret">▊</span>';
      body.innerHTML = done.join("\n") + (done.length ? "\n" : "") + current;
      if (ci < line.length) { ci++; setTimeout(type, 26); }
      else {
        done.push(lineHTML(li, line));
        li++; ci = 0;
        if (li < lines.length) setTimeout(type, 420);
        else {
          body.innerHTML = done.join("\n") + '\n<span class="ln">»</span><span class="t-caret">▊</span>';
          setTimeout(() => { done = []; li = 0; type(); }, 7000); // loop the story
        }
      }
    })();
  }
  function lineHTML(n, text) {
    return `<span class="ln">${String(n + 1).padStart(2, "0")}</span>${escapeHTML(text)}`;
  }
  function escapeHTML(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
})();

/* ---------------- live animated background ----------------
   Floating tech + girly objects (no flowers): code glyphs,
   laptops, sparkles, bows, headphones, hearts, books, coffee. */
(function background() {
  const canvas = $("#bg-canvas");
  const ctx = canvas.getContext("2d");
  const GLYPHS = ["{ }", "</>", "( )", "=>", "#", ";", "λ", "✦", "✧", "★"];
  const EMOJI = ["💻", "🎀", "✨", "🎧", "💜", "📚", "☕", "🖥️", "⌨️", "🚀", "🩷"];
  let W, H, items = [], dots = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    const n = Math.min(26, Math.floor(W / 55));
    items = Array.from({ length: n }, () => makeItem());
    dots = Array.from({ length: Math.min(50, Math.floor(W / 26)) }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.6 + 0.6,
    }));
  }

  function makeItem() {
    const emoji = Math.random() < 0.45;
    return {
      text: emoji ? EMOJI[(Math.random() * EMOJI.length) | 0] : GLYPHS[(Math.random() * GLYPHS.length) | 0],
      emoji,
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(Math.random() * 0.25 + 0.08),
      size: Math.random() * 14 + (emoji ? 14 : 11),
      a: Math.random() * 0.35 + 0.1,
      rot: (Math.random() - 0.5) * 0.6,
      rv: (Math.random() - 0.5) * 0.004,
    };
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    const glyphColor = "rgba(200,170,255,";
    const dotColor = "rgba(192,132,252,0.4)";
    const lineColor = "rgba(192,132,252,";

    // network dots + lines
    for (const d of dots) {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > W) d.vx *= -1;
      if (d.y < 0 || d.y > H) d.vy *= -1;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();
    }
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].x - dots[j].x, dy = dots[i].y - dots[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.strokeStyle = lineColor + (0.16 * (1 - dist / 130)) + ")";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    // floating objects
    for (const it of items) {
      it.x += it.vx; it.y += it.vy; it.rot += it.rv;
      if (it.y < -40) { Object.assign(it, makeItem()); it.y = H + 30; }
      if (it.x < -60) it.x = W + 40;
      if (it.x > W + 60) it.x = -40;
      ctx.save();
      ctx.translate(it.x, it.y);
      ctx.rotate(it.rot);
      ctx.globalAlpha = it.a * (it.emoji ? 0.8 : 1);
      ctx.font = `${it.emoji ? "" : "600 "}${it.size}px ${it.emoji ? "serif" : '"JetBrains Mono", monospace'}`;
      ctx.fillStyle = it.emoji ? "#fff" : glyphColor + it.a + ")";
      ctx.textAlign = "center";
      ctx.fillText(it.text, 0, 0);
      ctx.restore();
    }
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  if (reduceMotion) { frame && ctx.clearRect(0, 0, W, H); } else { requestAnimationFrame(frame); }
})();

/* ---------------- scroll reveal + active nav ---------------- */
(function scrollFX() {
  const revealIO = new IntersectionObserver(
    (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal, .card, .stat").forEach((el) => {
    el.classList.add("reveal");
    revealIO.observe(el);
  });

  const links = document.querySelectorAll(".nav-links a");
  const sections = [...document.querySelectorAll("section[id]")];
  const navIO = new IntersectionObserver(
    (es) => es.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
      }
    }),
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((s) => navIO.observe(s));

  // mobile burger
  const burger = $("#nav-burger");
  const navLinks = $("#nav-links");
  burger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  links.forEach((l) => l.addEventListener("click", () => navLinks.classList.remove("open")));
})();

/* ---------------- unique hover: 3D tilt + cursor glare ---------------- */
(function tiltCards() {
  if (reduceMotion || window.matchMedia("(pointer: coarse)").matches) return;
  const cards = document.querySelectorAll(".project-card, .skill-card, .cert-card, .stat, .edu-card, .tl-item");
  cards.forEach((card) => {
    card.classList.add("tilt");
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.transition = "transform 0.08s ease-out";
      card.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 7}deg) translateY(-5px)`;
      card.style.setProperty("--mx", x * 100 + "%");
      card.style.setProperty("--my", y * 100 + "%");
    });
    card.addEventListener("mouseleave", () => {
      card.style.transition = "transform 0.45s ease";
      card.style.transform = "";
    });
  });
})();

/* ---------------- contact form (mailto) ---------------- */
$("#contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = encodeURIComponent(`Portfolio message from ${f.get("name")}`);
  const body = encodeURIComponent(`${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`);
  window.location.href = `mailto:${RESUME.email}?subject=${subject}&body=${body}`;
  $("#form-note").textContent = "Opening your email app… 💌";
});

/* ---------------- AI chatbot (answers from resume data) ---------------- */
(function chatbot() {
  const fab = $("#chat-fab"), panel = $("#chat-panel"), body = $("#chat-body");
  const quick = $("#chat-quick");

  const QUICK = [
    "👩‍💻 About her", "🛠️ Her skills", "🚀 Projects", "🎓 Education",
    "💼 Experience", "📜 Certifications", "🏆 Achievements", "📬 Contact",
  ];
  quick.innerHTML = QUICK.map((q) => `<button type="button">${q}</button>`).join("");
  quick.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") send(e.target.textContent);
  });

  fab.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden && !body.children.length) {
      botSay(`Hi! I'm Pavi·Bot 🤖✨ — ${RESUME.firstName}'s AI assistant.\nTap any question below and I'll tell you all about her!`);
    }
  });
  $("#chat-close").addEventListener("click", () => (panel.hidden = true));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") panel.hidden = true; });

  function send(q) {
    addMsg(q, "user");
    const t = document.createElement("div");
    t.className = "msg bot typing";
    t.innerHTML = "<span></span><span></span><span></span>";
    body.appendChild(t);
    body.scrollTop = body.scrollHeight;
    setTimeout(() => { t.remove(); botSay(answer(q)); }, 550 + Math.random() * 450);
  }

  function botSay(text) { addMsg(text, "bot"); }
  function addMsg(text, who) {
    const m = document.createElement("div");
    m.className = `msg ${who}`;
    m.textContent = text;
    body.appendChild(m);
    body.scrollTop = body.scrollHeight;
  }

  function answer(qRaw) {
    const q = qRaw.toLowerCase();
    const has = (...ws) => ws.some((w) => q.includes(w));

    if (has("hi", "hello", "hey", "namaste") && q.length < 20)
      return `Hello! 👋 I'm here to tell you about ${RESUME.name}. Try asking about her skills, projects, education or certifications!`;

    if (has("skill", "technolog", "stack", "language", "programming", "tools"))
      return "Her skills include:\n" + RESUME.skills.map((g) => `• ${g.group}: ${g.items.join(", ")}`).join("\n");

    if (has("project", "built", "chatbot", "federated", "agriculture", "work she"))
      return "She has built:\n" + RESUME.projects.map((p) => `• ${p.title} (${p.tech.join(", ")}) — ${p.desc.split(".")[0]}.`).join("\n") + "\n\nCheck GitHub for more: " + RESUME.links.github;

    if (has("educat", "college", "degree", "study", "cgpa", "btech", "b.tech", "university"))
      return RESUME.education.map((e) => `🎓 ${e.degree}\n${e.school}, ${e.place}\n${e.period}\n${e.detail}`).join("\n\n");

    if (has("experience", "intern", "job", "worked"))
      return "Her experience so far:\n" + RESUME.experience.map((x) => `• ${x.title} — ${x.org} (${x.period})`).join("\n") + "\n\nShe's actively seeking Full Stack / SDE opportunities!";

    if (has("certif", "aws", "nptel", "course", "cloud"))
      return "Her certifications:\n" + RESUME.certifications.map((c) => `• ${c.name} — ${c.issuer} (${c.note})`).join("\n");

    if (has("contact", "email", "reach", "hire", "linkedin", "github", "connect", "leetcode"))
      return `You can reach her here:\n✉️ ${RESUME.email}\n💼 ${RESUME.links.linkedin}\n🐙 ${RESUME.links.github}\n🧩 ${RESUME.links.leetcode}\n📍 ${RESUME.location}`;

    if (has("who", "about", "name", "she", "pavitra", "lakshmi", "introduce", "yourself", "resume", "summary"))
      return `${RESUME.name} is a ${RESUME.role} from ${RESUME.location}.\n\n${RESUME.about[0]}\n\nAsk me about her skills, projects or certifications for details!`;

    if (has("extra", "achievement", "hackathon", "activit", "event"))
      return "Achievements & activities:\n" + RESUME.extracurriculars.map((e) => `• ${e}`).join("\n");

    if (has("location", "where", "from", "city", "live"))
      return `She's based in ${RESUME.location} 📍`;

    if (has("thank", "bye", "great", "awesome", "nice"))
      return "You're welcome! 💜 Feel free to reach out to Pavitra directly via email or LinkedIn.";

    return `Hmm, I'm not sure about that one 🤔 — I can tell you about ${RESUME.firstName}'s skills, projects, education, experience, certifications, achievements, or contact info. Try one of those!`;
  }
})();
