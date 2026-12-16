"use strict";
const page = document.querySelector("#page"),
  intro = document.querySelector("#intro");
let paused = matchMedia("(prefers-reduced-motion: reduce)").matches,
  raf,
  timer,
  boot,
  angle = -0.35,
  last = 0,
  selected = 0;
const services = [
  [
    "Cybersecurity",
    "Digital protection and security monitoring.",
    "#397bdf",
    "⛨",
    [
      "$ ./security-monitor --demo",
      "[ OK ] Network monitoring",
      "[ OK ] Traffic analysis",
      "Tools: Linux / Wireshark / Firewalls",
    ],
  ],
  [
    "AI & Automation",
    "Intelligent systems and workflow automation.",
    "#9279dc",
    "⌘",
    [
      "$ python automation.py --demo",
      "[ OK ] Workflow initialized",
      "Tools: Python / AI APIs",
    ],
  ],
  [
    "Software Development",
    "Scalable web applications and digital experiences.",
    "#ed2100",
    "‹/›",
    [
      "$ ./build-website --demo",
      "[ OK ] HTML structure",
      "Stack: HTML / CSS / Bootstrap / JS",
    ],
  ],
  [
    "Cloud & Infrastructure",
    "Servers, networks and virtual environments.",
    "#7099bc",
    "☁",
    [
      "$ ip -brief address",
      "eth0 UP 192.168.56.20/24",
      "[ OK ] DNS configuration",
      "Tools: VirtualBox / Windows Server / Linux",
    ],
  ],
  [
    "IT Consulting",
    "Technology strategy and digital transformation.",
    "#a8a8a8",
    "◎",
    [
      "$ ./technology-assessment --demo",
      "[ OK ] Requirements analysis",
      "[ OK ] Solution planning",
    ],
  ],
];
const tiles = (arr) =>
  `<div class="row g-3">${arr.map((s, i) => `<div class="col-12 col-sm-6 col-lg-4"><div class="tile" style="--tone:${s[2]}">
    <div class="num">0${i + 1}</div><h3>${s[0]}</h3><p>${s[1]}</p></div></div>`).join("")}</div>`;
const cta = `<div class="cta"><div class="eyebrow">YOUR NEXT MOVE</div><h2>Don't just adapt. Lead.</h2><p>Build a smarter, safer digital future.</p><a class="action" href="#contact">Start a conversation →</a></div>`;
const phrase =
  '<div class="phrase" aria-hidden="true">TECHNOLOGY <span>WITH PURPOSE.</span></div>';
const pages = {
  home: () =>
    `<section class="hero"><canvas aria-hidden="true"></canvas><div class="eyebrow">SECURITY / INTELLIGENCE /<br>INNOVATION</div><h1 class="text-center">SECURING TODAY.</h1><div class="middle row align-items-center g-3"><div class="col-md-5"><p>Empowering businesses through cybersecurity, artificial intelligence and innovative technology solutions.</p></div><div class="col-md-7"><h2><span class="outline">ENGINEERING</span><br><span class="accent">TOMORROW.</span></h2></div></div><div class="text-center my-3">
  <a class="action" href="#services">EXPLORE SOLUTIONS →</a></div></section><div class="marquee" aria-label="Technology with purpose"><div class="track">${phrase.repeat(2)}</div></div><section class="section">${tiles(services.slice(0, 3))}${cta}</section>`,
  about: () =>
    `<section class="section"><div class="eyebrow">01 / THE NOVALLES VISION</div><h1>WE DON'T FOLLOW<br><span class="outline">THE FUTURE.</span><br><span class="accent">WE BUILD IT.</span></h1><p>Technology should be more than a tool. It should be your advantage.</p><div class="row g-4 align-items-center my-4"><div class="col-md-6"><div class="eyebrow">OUR TECHNOLOGY / OUR SOLUTIONS</div>${services.map((s, i) => `<button class="solution" data-i="${i}" style="--tone:${s[2]}"><span class="symbol">${s[3]}</span><span><strong>${s[0]}</strong><small>${s[1]}</small></span><span class="ms-auto">→</span></button>`).join("")}</div><div class="col-md-6"><div class="terminal"><div class="termbar">● ● ● &nbsp; novalles@linux — bash</div><div class="output" aria-label="Simulated terminal"></div><div class="termfoot">SIMULATED SESSION <button class="control" id="restart">Restart</button></div></div></div></div><h2>What drives us</h2>${tiles(
      [
        [
          "Our Mission",
          "Empower businesses to innovate with confidence.",
          "#397bdf",
        ],
        [
          "Our Vision",
          "Bring technology and digital trust together.",
          "#9279dc",
        ],
        ["Our Values", "Integrity. Innovation. Responsibility.", "#ed2100"],
      ],
    )}${cta}</section>`,
  services: () =>
    `<section class="section"><div class="eyebrow">OUR EXPERTISE</div><h1>INTELLIGENT<br><span class="outline">SOLUTIONS.</span><br><span class="accent">REAL IMPACT.</span></h1>${tiles(services)}${cta}</section>`,
  resources: () =>
    `<section class="section"><div class="eyebrow">KNOWLEDGE HUB</div><h1>KNOWLEDGE<br><span class="accent">IS POWER.</span></h1>${[
      [
        "Linux & Networking",
        "Explore network interfaces, system services and logs.",
      ],
      [
        "Cybersecurity",
        "Multi-factor authentication helps protect accounts against stolen passwords.",
      ],
      [
        "Artificial Intelligence",
        "AI can assist with repetitive workflows under human supervision.",
      ],
    ]
      .map(
        (s) =>
          `<article class="my-4"><h3>${s[0]}</h3><details><summary>Read article</summary><p>${s[1]}</p></details></article>`,
      )
      .join("")}</section>`,
  contact: () =>
    `<section class="section contact"><div class="row g-4"><div class="col-md-5"><div class="eyebrow">LET'S CONNECT</div><h1>Your next idea.<br><span class="accent">Our next challenge.</span></h1><p>Tell us what you have in mind. Together, we can explore the right technology for your business.</p><h3>Digital security</h3><p>Protect your business.</p><h3>Intelligent solutions</h3><p>Transform your workflows.</p></div><div class="col-md-7"><div class="formcard"><h2>Start a conversation</h2><form id="contactform"><label>Full name<input name="name" required maxlength="120" autocomplete="name"></label><label>Work email<input name="email" type="email" required maxlength="254" autocomplete="email"></label><label>Company<input name="company" maxlength="120" autocomplete="organization"></label><label>Interested in<select name="service" required><option value="">Select a service</option>${services.map((s) => `<option>${s[0]}</option>`).join("")}</select></label><label>Your project<textarea name="message" required maxlength="4000" rows="4"></textarea></label><div class="trap" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div><p class="small mt-3">Your details will be stored to process your enquiry. Please do not include passwords or sensitive information.</p><button class="action w-100" type="submit">Send your enquiry →</button><p id="status" role="status" class="mt-3"></p></form></div></div></div></section>`,
};
function draw(t) {
  const c = page.querySelector("canvas");
  if (!c) return;
  const w = c.clientWidth,
    h = c.clientHeight,
    d = Math.min(devicePixelRatio || 1, 2);
  if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) {
    c.width = Math.round(w * d);
    c.height = Math.round(h * d);
  }
  const ctx = c.getContext("2d");
  ctx.setTransform(d, 0, 0, d, 0, 0);
  ctx.clearRect(0, 0, w, h);
  if (!paused && last) angle += Math.min(t - last, 50) * 0.0004;
  last = t;
  const cs = Math.cos(angle),
    sn = Math.sin(angle),
    scale = Math.min(w / 440, h / 320);
  function project(x, y, z) {
    let a = x * cs + z * sn,
      b = -x * sn + z * cs,
      yy = y * 0.8 - b * 0.6,
      q = 850 / (850 + b);
    return [
      w / 2 + (a * 0.97 + yy * 0.23) * q * scale,
      h / 2 + (-a * 0.23 + yy * 0.97) * q * scale,
      b,
    ];
  }
  ctx.strokeStyle = "#424242";
  ctx.setLineDash([25, 10]);
  ctx.beginPath();
  ctx.ellipse(w / 2, h / 2, w * 0.38, h * 0.37, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  let faces = [];
  for (let i = 0; i < 7; i++) {
    let x = (i - 3) * 36,
      y = Math.sin(i * 2) * 22,
      k = 110 + Math.sin(i * 1.5) * 17;
    let v = [
      [-16, -k, -23],
      [16, -k, -23],
      [16, k, -23],
      [-16, k, -23],
      [-16, -k, 23],
      [16, -k, 23],
      [16, k, 23],
      [-16, k, 23],
    ].map((p) => project(p[0] + x, p[1] + y, p[2]));
    [
      [[0, 1, 2, 3], 48],
      [[4, 7, 6, 5], 35],
      [[0, 4, 5, 1], 92],
      [[3, 2, 6, 7], 20],
      [[0, 3, 7, 4], 65],
      [[1, 5, 6, 2], 29],
    ].forEach((f) => {
      let p = f[0].map((j) => v[j]);
      faces.push({ p, n: f[1], z: p.reduce((s, k) => s + k[2], 0) / 4 });
    });
  }
  for (let z of [-32, 32]) {
    let p = [
      [-65, 82],
      [-65, -82],
      [65, 82],
      [65, -82],
    ].map((k) => project(k[0], k[1], z));
    faces.push({ p, logo: true, z: p.reduce((s, k) => s + k[2], 0) / 4 });
  }
  faces
    .sort((a, b) => b.z - a.z)
    .forEach((f) => {
      ctx.beginPath();
      f.p.forEach((p, i) =>
        i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]),
      );
      if (f.logo) {
        ctx.strokeStyle = "#0425fb";
        ctx.lineWidth = 11 * scale;
        ctx.lineJoin = "round";
        ctx.stroke();
      } else {
        ctx.closePath();
        let g = ctx.createLinearGradient(
          f.p[0][0],
          f.p[0][1],
          f.p[2][0] + 0.01,
          f.p[2][1] + 0.01,
        );
        g.addColorStop(0, `rgb(${f.n},${f.n},${f.n})`);
        let n = Math.max(9, f.n - 22);
        g.addColorStop(1, `rgb(${n},${n},${n})`);
        ctx.fillStyle = g;
        ctx.fill();
      }
    });
  if (!paused) raf = requestAnimationFrame(draw);
}
function terminal(i) {
  selected = i;
  clearTimeout(timer);
  const out = page.querySelector(".output");
  if (!out) return;
  page.querySelectorAll(".solution").forEach((b, j) => {
    b.classList.toggle("active", i === j);
    b.setAttribute("aria-pressed", i === j);
  });
  const str = [
    "novalles@linux:~$ uname -s",
    "Linux",
    "",
    ...services[i][4],
    "",
    "WE BUILD IT.",
  ].join("\n");
  let n = 0;
  function type() {
    n += paused ? str.length : 2;
    out.textContent = str.slice(0, n);
    out.scrollTop = out.scrollHeight;
    if (n < str.length) timer = setTimeout(type, 24);
  }
  type();
}
function finish() {
  clearTimeout(boot);
  intro.hidden = true;
  document
    .querySelectorAll("header,main,footer")
    .forEach((e) => (e.inert = false));
}
function play() {
  if (paused) return;
  clearTimeout(boot);
  intro.hidden = false;
  document
    .querySelectorAll("header,main,footer")
    .forEach((e) => (e.inert = true));
  document.querySelector("#skip").focus();
  boot = setTimeout(finish, 2300);
}
async function submit(e) {
  e.preventDefault();
  const f = e.currentTarget,
    b = f.querySelector("button"),
    status = f.querySelector("#status");
  b.disabled = true;
  status.textContent = "Sending…";
  try {
    const r = await fetch("api/contact.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(f))),
    });
    const data = await r.json();
    if (!r.ok) throw Error(data.error || "Unable to send.");
    status.textContent = "Thank you. Your enquiry has been received.";
    f.reset();
  } catch (err) {
    status.textContent = err.message || "Unable to send. Please try again.";
  } finally {
    b.disabled = false;
  }
}
function go() {
  let name = location.hash.slice(1).toLowerCase();
  if (!Object.hasOwn(pages, name)) name = "home";
  clearTimeout(timer);
  cancelAnimationFrame(raf);
  last = 0;
  document.documentElement.style.setProperty(
    "--accent",
    name === "home" ? "#00ff" : name === "resources" ? "#9279dc" : "#397bdf",
  );
  page.innerHTML = pages[name]();
  document.querySelectorAll("nav a").forEach((a) => {
    let active = a.hash === "#" + name;
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  page
    .querySelectorAll("h1,h2,h3,p,.eyebrow,.tile,.solution,.action")
    .forEach((e, i) => {
      e.classList.add("reveal");
      e.style.setProperty("--d", Math.min(i * 65, 600) + "ms");
    });
  if (name === "home") raf = requestAnimationFrame(draw);
  if (name === "about") {
    terminal(0);
    play();
  }
  page.querySelector("form")?.addEventListener("submit", submit);
  window.scrollTo(0, 0);
}
page.addEventListener("click", (e) => {
  const b = e.target.closest("[data-i]");
  if (b) terminal(Number(b.dataset.i));
  if (e.target.closest("#restart")) terminal(selected);
});
document.querySelector("#skip").onclick = finish;
document.querySelector("#replay").onclick = play;
const motion = document.querySelector("#motion");
function update() {
  document.body.classList.toggle("paused", paused);
  motion.textContent = paused ? "Play motion" : "Pause motion";
  motion.setAttribute("aria-pressed", paused);
}
motion.onclick = () => {
  paused = !paused;
  update();
  cancelAnimationFrame(raf);
  last = 0;
  if (!paused && page.querySelector("canvas"))
    raf = requestAnimationFrame(draw);
  if (page.querySelector(".output")) terminal(selected);
};
window.addEventListener("hashchange", go);
window.addEventListener("resize", () => {
  if (paused && page.querySelector("canvas")) draw(0);
});
update();
go();
if (!location.hash || location.hash === "#home") play();
