const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
let en = false;
try {
  en = localStorage.getItem("lang") === "en";
} catch {}
const t = (pt, eng) => (en ? eng : pt);
const nav = $("#nav"),
  panel = $("#case");
let projects = [],
  current = 0;
const timeline = () => [
  [
    "2026 — " + t("hoje", "now"),
    "Viebio",
    t("Cofundador e desenvolvedor", "Co-founder and developer"),
    t(
      "Construo páginas personalizáveis para links na bio com Next.js, TypeScript e Supabase. Também participo da prospecção de clientes e da gestão das redes sociais.",
      "I build customizable link-in-bio pages with Next.js, TypeScript and Supabase. I also work on client outreach and social media.",
    ),
  ],
  [
    "2026 — " + t("hoje", "now"),
    "EVIG",
    t("Sócio, produção e design", "Co-owner, production and design"),
    t(
      "A EVIG é a antiga SALG Agência, que toco com meus sócios. Atendo os clientes, entendo o que eles precisam, pesquiso estilos e desenvolvo as ideias. Também produzo peças em áudio, vídeo e design, como as da GF2 Car.",
      "EVIG, formerly SALG Agência, is a business I run with my partners. I talk to clients, work out what they need, research styles and develop ideas. I also produce audio, video and design work, such as the GF2 Car pieces.",
    ),
  ],
  [
    "2026 — " + t("hoje", "now"),
    "SALG Club",
    t("Cofundador e instrutor", "Co-founder and instructor"),
    t(
      "Ajudei a construir a área de membros, com aulas e emissão de certificados. Escrevo, gravo e edito aulas de inteligência artificial e programação.",
      "I helped build a learning platform with lessons and certificates. I script, record and edit programming and AI courses.",
    ),
  ],
  [
    "2025 — " + t("hoje", "now"),
    "SALG",
    t("Cofundador e desenvolvedor", "Co-founder and developer"),
    t(
      "Desenvolvi a API, o design do produto e as integrações de vendas e cobranças. Criei painéis para comparar produtos e vendedores.",
      "I developed the API, product design and integrations for sales and billing. I built dashboards to compare products and salespeople.",
    ),
  ],
  [
    "2025 — " + t("hoje", "now"),
    "EJIM Intelligence",
    t("Cofundador e desenvolvedor", "Co-founder and developer"),
    t(
      "Desenvolvo sistemas de gestão e automações de atendimento. Trabalho também com suporte técnico, atendimento e gestão financeira.",
      "I build management software and support automations. I also work in IT support, customer service and financial management.",
    ),
  ],
  [
    "2025 — 2026",
    "LXP",
    t("Gerente financeiro e desenvolvedor", "Finance manager and developer"),
    t(
      "Calculei custos, conferi pagamentos e comparei indicadores comerciais. No SALG, corrigi falhas, ajustei telas para celular e automatizei o rastreamento de campanhas no Meta Ads.",
      "I calculated costs, checked payments and compared sales metrics. In SALG I fixed bugs, adapted mobile layouts and automated Meta Ads tracking.",
    ),
  ],
  [
    "2025",
    "Senac",
    t("Instrutor", "Instructor"),
    t(
      "Planejei e ministrei aulas sobre recursos tecnológicos e processos administrativos no programa de aprendizagem profissional.",
      "I designed and taught classes on digital tools and administrative processes in a vocational program.",
    ),
  ],
  [
    "2024 — 2025",
    "UFBA",
    t("Supervisor de laboratório", "Lab supervisor"),
    t(
      "Supervisionei o laboratório do Instituto de Computação e prestei suporte técnico aos usuários.",
      "I supervised a computing lab and provided technical support at the Institute of Computing.",
    ),
  ],
];
function portfolio() {
  return [
    {
      key: "salg",
      name: "SALG",
      tag: t(
        "Produto digital · Desenvolvimento full stack",
        "Digital product · Full-stack development",
      ),
      lead: t(
        "De qual campanha veio a venda e quanto sobrou depois dos custos?",
        "Which campaign led to a sale, and how much was left after costs?",
      ),
      body: t(
        "Para responder a essa pergunta, desenvolvi uma API em Node.js e TypeScript que integra eventos de venda e cobrança aos dados das campanhas do Meta Ads. No painel em React, a equipe pode comparar períodos, produtos e vendedores.",
        "I built a Node.js and TypeScript API that brings together sales, billing events and Meta Ads campaign data. The React dashboard lets the team compare periods, products and salespeople.",
      ),
      stack: "React · TypeScript · Node.js · PostgreSQL · Supabase · Meta Ads",
      url: "https://salg.online",
      note: t(
        "Telas reais do SALG com dados de demonstração.",
        "Real SALG screens with demo data.",
      ),
      screens: [
        ["salg-1", t("Dashboard", "Dashboard")],
        ["salg-2", t("Rastreamento", "Tracking")],
        ["salg-3", t("Metas", "Targets")],
        ["salg-4", t("Ranking", "Ranking")],
      ],
    },
    {
      key: "vie",
      name: "Viebio",
      tag: t(
        "Design de interface · Desenvolvimento web",
        "Interface design · Web development",
      ),
      lead: t(
        "Uma página de links que pode mudar de identidade sem mudar de endereço.",
        "A link page that can change its identity without changing its address.",
      ),
      body: t(
        "Como cofundador, desenvolvo páginas personalizáveis para profissionais que usam o Instagram como ponto de contato. Trabalho na interface, na organização dos links e no registro dos cliques, para que cada pessoa entenda quais caminhos seus visitantes escolhem.",
        "As co-founder, I build customizable pages for professionals who rely on Instagram. I work on the interface, link structure and click tracking so people can see where their visitors go.",
      ),
      stack: "Next.js · React · TypeScript · Supabase",
      url: "https://viebio.app",
      note: t(
        "Páginas de clientes criadas no Viebio.",
        "Client pages built with Viebio.",
      ),
      screens: [
        ["vie-1", "João Oliveira"],
        ["vie-2", "Confeitaria Montenegro"],
        ["vie-3", "Montenegro Ateliê"],
        ["vie-4", "Preciosa"],
        ["vie-5", "EJIM"],
      ],
    },
    {
      key: "ejim",
      name: "EJIM System",
      tag: t(
        "Sistema de gestão · Automações",
        "Business software · Automation",
      ),
      lead: t(
        "Do primeiro orçamento ao registro do serviço em um só sistema.",
        "From the first estimate to the service record in one system.",
      ),
      body: t(
        "Construí módulos de CRM, orçamentos e serviços para a EJIM. O projeto inclui 108 testes automatizados, dos quais 25 verificam regras financeiras. No atendimento, também construí um fluxo de chatbot com n8n.",
        "I built CRM, quoting and service management modules for EJIM. The project contains 108 automated tests, including 25 for financial rules. I also created a customer service chatbot workflow using n8n.",
      ),
      stack: "Next.js · Supabase · Vitest · n8n",
      note: t(
        "Telas reais do sistema com dados fictícios.",
        "Real system screens with sample data.",
      ),
      screens: [
        ["ejim-dashboard", "Dashboard"],
        ["ejim-crm", "CRM"],
        ["ejim-leads", t("Funil de leads", "Lead pipeline")],
        ["ejim-financeiro", t("Financeiro", "Finance")],
        ["ejim-1", t("Nova entrada", "New intake")],
      ],
    },
    {
      key: "club",
      name: "SALG Club",
      tag: t("Educação · Produção audiovisual", "Education · Video production"),
      lead: t(
        "Como ensinar programação e IA a quem está começando?",
        "How do you teach programming and AI to beginners?",
      ),
      body: t(
        "Participei da criação de uma escola de IA com área de membros, aulas e certificados. Minha parte vai do desenvolvimento da plataforma ao roteiro, gravação e edição das videoaulas. Também crio carrosséis e peças de redes sociais com IA generativa.",
        "I co-founded an AI school with a learning portal, lessons and certificates. My work ranges from building the platform to scripting, recording and editing video lessons. I also create visual content and carousels with generative AI.",
      ),
      stack: "Next.js · TypeScript · Supabase",
      url: "https://salg.club",
      note: t(
        "Telas reais da área de membros e trechos das minhas aulas.",
        "Real member portal screens and clips from my lessons.",
      ),
      screens: [
        ["club-painel", t("Painel", "Home")],
        ["videos", t("Videoaulas", "Video lessons")],
        ["club-aulas", t("Trilhas", "Tracks")],
        ["club-aula", t("Dentro da aula", "Inside a lesson")],
        ["club-hubs", "Hubs"],
      ],
    },
  ];
}
const shot = (name, alt) =>
  '<img src="assets/' + name + '.webp" alt="' + alt + '" loading="lazy">';
const lessons = () => [
  ["a07", t("O Triângulo do Prompt", "The Prompt Triangle")],
  ["a14", t("Ecossistema Google", "Google Ecosystem")],
  ["b16", t("Skills na IDE", "Skills in the IDE")],
  ["b17", t("O que é MCP", "What is MCP")],
];
// Trechos curtos e sem som; com movimento reduzido, só tocam pelos controles.
const clips = () =>
  '<div class="clips">' +
  lessons()
    .map(
      ([id, name]) =>
        "<figure><video muted loop playsinline " +
        (motion.matches ? "controls" : "autoplay") +
        ' aria-label="' +
        name +
        '" poster="assets/aula-' +
        id +
        '.webp" src="assets/aula-' +
        id +
        '.mp4"></video><figcaption>' +
        name +
        "</figcaption></figure>",
    )
    .join("") +
  "</div>";
function tile(pr) {
  if (pr.key === "vie")
    return (
      '<div class="phones">' +
      ["vie-1", "vie-2", "vie-3"].map((n) => shot(n, "")).join("") +
      "</div>"
    );
  return (
    '<div class="window">' +
    shot(pr.key === "salg" ? "salg-tile" : pr.key + "-capa", "") +
    "</div>"
  );
}
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const viewer = $("#viewer"),
  strip = $(".strip"),
  rail = $(".frames");
const slides = works.flatMap((work) =>
  work.slides.map((src, i) => ({ src, work, i })),
);
const glide = () => (motion.matches ? "instant" : "smooth");
const centerOf = (el) =>
  el.offsetLeft - (strip.clientWidth - el.offsetWidth) / 2;
let slide = 0;
function nearest() {
  let best = 0,
    gap = Infinity;
  [...strip.children].forEach((el, i) => {
    const d = Math.abs(centerOf(el) - strip.scrollLeft);
    if (d < gap) {
      gap = d;
      best = i;
    }
  });
  return best;
}
function caption() {
  const { work, i } = slides[slide];
  $("#viewer figcaption").textContent =
    t(work.label, work.english) +
    (work.slides.length > 1
      ? "   ·   " + (i + 1) + "/" + work.slides.length
      : "");
  $("#prev").disabled = slide === 0;
  $("#forward").disabled = slide === slides.length - 1;
  [...strip.children].forEach((el, n) =>
    el.classList.toggle("current", n === slide),
  );
}
function showSlide(index, behavior = glide()) {
  slide = Math.max(0, Math.min(slides.length - 1, index));
  strip.scrollTo({ left: centerOf(strip.children[slide]), behavior });
  caption();
}
function openViewer(index) {
  viewer.showModal();
  showSlide(index, "instant");
  strip.focus({ preventScroll: true });
}
let settle;
strip.addEventListener(
  "scroll",
  () => {
    clearTimeout(settle);
    settle = setTimeout(() => {
      if (!viewer.open || strip.classList.contains("dragging")) return;
      slide = nearest();
      caption();
    }, 90);
  },
  { passive: true },
);
$("#prev").onclick = () => showSlide(slide - 1);
$("#forward").onclick = () => showSlide(slide + 1);
viewer.addEventListener("keydown", (e) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  e.preventDefault();
  showSlide(slide + step);
});
let wheelAt = 0;
strip.addEventListener(
  "wheel",
  (e) => {
    if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
    e.preventDefault();
    if (e.timeStamp - wheelAt < 320 || Math.abs(e.deltaY) < 8) return;
    wheelAt = e.timeStamp;
    showSlide(slide + Math.sign(e.deltaY));
  },
  { passive: false },
);
// Toque e touchpad usam a rolagem nativa; aqui entra o arraste com o mouse.
function draggable(el, release) {
  let from = null,
    moved = 0;
  el.addEventListener("dragstart", (e) => e.preventDefault());
  el.addEventListener("pointerdown", (e) => {
    moved = 0;
    if (e.pointerType !== "mouse" || e.button) return;
    from = { x: e.clientX, left: el.scrollLeft };
  });
  addEventListener("pointermove", (e) => {
    if (!from) return;
    moved = from.x - e.clientX;
    if (Math.abs(moved) > 5) el.classList.add("dragging");
    if (el.classList.contains("dragging")) el.scrollLeft = from.left + moved;
  });
  const end = () => {
    if (!from) return;
    from = null;
    if (!el.classList.contains("dragging")) return;
    release(moved);
    setTimeout(() => el.classList.remove("dragging"), motion.matches ? 0 : 420);
  };
  addEventListener("pointerup", end);
  addEventListener("pointercancel", end);
  el.addEventListener(
    "click",
    (e) => {
      if (Math.abs(moved) > 5) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
}
draggable(strip, (moved) => {
  const near = nearest();
  showSlide(
    near === slide && Math.abs(moved) > 50 ? slide + Math.sign(moved) : near,
  );
});
draggable(rail, (moved) => {
  const unit = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
  const at = rail.scrollLeft / unit;
  rail.scrollTo({
    left: (moved > 0 ? Math.ceil(at - 0.15) : Math.floor(at + 0.15)) * unit,
    behavior: glide(),
  });
});
function moveRail(direction) {
  const unit = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
  const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
  const dest =
    direction > 0 && atEnd
      ? 0
      : direction < 0 && rail.scrollLeft < 5
        ? rail.scrollWidth
        : rail.scrollLeft + direction * unit;
  rail.scrollTo({ left: dest, behavior: glide() });
}
$("#left").onclick = () => moveRail(-1);
$("#right").onclick = () => moveRail(1);
function render() {
  document.documentElement.lang = en ? "en" : "pt-BR";
  document.title =
    "Emmanuel Marcos Júnior — " +
    t("Desenvolvimento e design", "Development and design");
  $(".lang").textContent = t("EN", "PT");
  $(".lang").setAttribute("aria-label", t("English", "Português"));
  $$("[data-en]").forEach((el) => {
    el.dataset.pt ??= el.textContent;
    el.textContent = en ? el.dataset.en : el.dataset.pt;
  });
  projects = portfolio();
  $("#viewer").setAttribute("aria-label", t("Galeria", "Gallery"));
  $$("[data-aria]").forEach((el) => {
    el.dataset.original ??= el.getAttribute("aria-label");
    el.setAttribute("aria-label", t(el.dataset.original, el.dataset.aria));
  });
  rail.replaceChildren();
  covers.forEach(([id, index]) => {
    const at = slides.findIndex((x) => x.work.id === id && x.i === index);
    const { src, work } = slides[at];
    const name = t(work.label, work.english);
    const btn = document.createElement("button");
    btn.innerHTML =
      '<img src="' + src + '" alt="" loading="lazy"><span>' + name + "</span>";
    btn.onclick = () => openViewer(at);
    rail.append(btn);
  });
  strip.replaceChildren(
    ...slides.map(({ src, work, i }, n) => {
      const img = document.createElement("img");
      img.loading = "lazy";
      img.alt = t(work.label, work.english) + " " + (i + 1);
      img.className = /gf2|l03/.test(src) ? "story" : "";
      img.src = src;
      img.onclick = () => n !== slide && showSlide(n);
      return img;
    }),
  );

  $("#collection").innerHTML = projects
    .map(
      (pr, i) =>
        '<article class="project"><button class="tile ' +
        pr.key +
        '" aria-label="' +
        t("Ver projeto ", "View project ") +
        pr.name +
        '" data-project="' +
        i +
        '">' +
        tile(pr) +
        '</button><div class="proj-info"><div><h3>' +
        pr.name +
        "</h3><p>" +
        pr.tag +
        '</p></div><button class="go" data-project="' +
        i +
        '" tabindex="-1" aria-label="' +
        pr.name +
        '">' +
        arrow +
        "</button></div></article>",
    )
    .join("");
  $(".history").innerHTML = timeline()
    .map(
      ([period, name, role, desc]) =>
        '<details><summary><span class="micro">' +
        period +
        "</span><strong>" +
        name +
        "</strong><span>" +
        role +
        "</span></summary><p>" +
        desc +
        "</p></details>",
    )
    .join("");
  $(".bio-visual").innerHTML =
    '<img loading="lazy" alt="Emmanuel Marcos Júnior" src="assets/r08.webp">';
}
function openCase(idx) {
  current = idx;
  const pr = projects[idx],
    k = pr.key;
  $("#case .micro").textContent = "0" + (idx + 1) + " / " + pr.tag;
  $("#case-body").innerHTML =
    '<h2 id="case-name">' +
    pr.name +
    '</h2><p class="lead">' +
    pr.lead +
    '</p><div class="stage ' +
    k +
    '" aria-live="polite"></div><div class="controls"></div><p class="note"></p><h3>' +
    t("Minha contribuição", "My contribution") +
    "</h3><p>" +
    pr.body +
    "</p><h3>" +
    t("Ferramentas", "Tools") +
    "</h3><p>" +
    pr.stack +
    "</p>" +
    (pr.url
      ? '<a class="visit" href="' +
        pr.url +
        '" target="_blank" rel="noopener">' +
        t("Visitar ", "Visit ") +
        pr.url.replace("https://", "") +
        arrow +
        "</a>"
      : "") +
    '<button class="next">' +
    t("Próximo projeto", "Next project") +
    " &nbsp; →</button>";
  const stage = $(".stage"),
    controls = $(".controls");
  function update(n) {
    const [name, label] = pr.screens[n];
    stage.innerHTML =
      name === "videos" ? clips() : shot(name, pr.name + " · " + label);
    [...controls.children].forEach((b, i) =>
      b.setAttribute("aria-pressed", i === n),
    );
  }
  pr.screens.forEach(([, label], i) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.onclick = () => update(i);
    controls.append(b);
  });
  $(".note").textContent = pr.note;
  update(0);
  $(".next").onclick = () => openCase((current + 1) % projects.length);
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  panel.querySelector(".close").focus({ preventScroll: true });
}
$(".lang").onclick = () => {
  en = !en;
  try {
    localStorage.setItem("lang", en ? "en" : "pt");
  } catch {}
  render();
};
$(".menu").onclick = () => nav.showModal();
$$("dialog").forEach((d) => {
  d.querySelector(".close").onclick = () => d.close();
  d.addEventListener("close", () =>
    d.querySelectorAll("video").forEach((v) => v.pause()),
  );
  d.onclick = (e) => {
    if (e.clientX < d.getBoundingClientRect().left || e.target.closest("a"))
      d.close();
  };
});
$("#collection").onclick = (e) => {
  let b = e.target.closest("[data-project]");
  if (b) openCase(+b.dataset.project);
};
panel.addEventListener("keydown", (e) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  const all = $$(".controls button");
  const now = all.findIndex((b) => b.getAttribute("aria-pressed") === "true");
  all[(now + step + all.length) % all.length].click();
});
function clock() {
  $("time").textContent = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Bahia",
  }).format(new Date());
}
clock();
setInterval(clock, 15000);
render();
const hero = $(".hero"),
  scene = $(".scene");
function scrollFrame() {
  const dist = scene.offsetHeight - hero.offsetHeight;
  const pct = dist > 0 ? Math.max(0, Math.min(1, scrollY / dist)) : 0;
  hero.style.setProperty("--scale", motion.matches ? 1 : 1 - pct * 0.115);
}
addEventListener("scroll", scrollFrame, { passive: true });
addEventListener("resize", scrollFrame);
scrollFrame();

// Os clipes da bancada só tocam enquanto estão visíveis.
const bench = $$(".bench video");
if (motion.matches) bench.forEach((v) => (v.controls = true));
else {
  const watch = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) =>
        isIntersecting ? target.play().catch(() => {}) : target.pause(),
      ),
    { threshold: 0.25 },
  );
  bench.forEach((v) => watch.observe(v));
}
