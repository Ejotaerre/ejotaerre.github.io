const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
let en = false;
try {
  en = localStorage.getItem("lang") === "en";
} catch {}
const t = (pt, eng) => (en ? eng : pt);
const brl = (n) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(n);
const art = window.artwork || [];
const live = art.filter((x) => /^[CL]/.test(x.id));
const photos = art.filter((x) => x.id.startsWith("V"));
const bio = art.find((x) => x.id.startsWith("R"));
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
    t("Fundador e desenvolvedor", "Founder and developer"),
    t(
      "Desenvolvi a API, o design do produto e as integrações de vendas e cobranças. Criei painéis para comparar produtos e vendedores.",
      "I developed the API, product design and integrations for sales and billing. I built dashboards to compare products and salespeople.",
    ),
  ],
  [
    "2025 — " + t("hoje", "now"),
    "EJIM Intelligence",
    t("Fundador e desenvolvedor", "Founder and developer"),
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
      tip: t(
        "Altere o período para comparar receita e custos.",
        "Change the time period to compare revenue and costs.",
      ),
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
      tip: t(
        "Experimente as combinações de cores de uma página de exemplo.",
        "Try different colors on this example profile.",
      ),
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
      tip: t(
        "Ajuste as horas de serviço para recalcular o orçamento.",
        "Adjust service hours to recalculate the estimate.",
      ),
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
      tip: t(
        "Veja as etapas de produção de uma aula.",
        "Explore the stages of making a lesson.",
      ),
    },
  ];
}
function visual(key, n = 0, detail = false) {
  if (key === "salg") {
    const [rev, cost, heights] = [
      [12480, 4140, [22, 42, 28, 60, 42, 78, 95]],
      [
        48320,
        14600,
        [12, 32, 16, 28, 45, 26, 44, 67, 51, 40, 53, 74, 55, 69, 94],
      ],
      [
        136800,
        40320,
        [
          20, 22, 35, 28, 17, 34, 27, 39, 59, 47, 29, 44, 56, 50, 43, 63, 82,
          58, 71, 68, 76, 65, 80, 79, 95,
        ],
      ],
    ][n];
    return (
      '<div class="dash"><div class="dash-head"><b>salg<span>✳</span></b><span>' +
      [7, 30, 90][n] +
      " " +
      t("dias", "days") +
      " ⌄</span></div><small>" +
      t("Receita líquida", "Net revenue") +
      "</small><strong>" +
      brl(rev - cost) +
      '</strong><div class="bars">' +
      heights.map((h) => '<i style="--h:' + h + '%"></i>').join("") +
      '</div><div class="stats"><span>' +
      t("Receita", "Revenue") +
      " &nbsp; " +
      brl(rev) +
      "</span><span>" +
      t("Custos", "Costs") +
      " &nbsp; " +
      brl(cost) +
      "</span></div></div>"
    );
  }
  if (key === "vie") {
    const bg = photos.length ? photos[n % photos.length].src : "";
    return (
      '<div class="phone t' +
      n +
      '"><div class="phone-image" ' +
      (bg ? 'style="background-image:url(' + bg + ')"' : "") +
      "></div><b>Lume.</b><small>" +
      t("Estúdio de design", "Design studio") +
      "</small>" +
      [
        t("Projetos", "Projects"),
        t("Sobre o estúdio", "Our studio"),
        t("Contato", "Contact"),
      ]
        .map((a) => '<div class="phone-line">' + a + arrow + "</div>")
        .join("") +
      "<strong>viebio</strong></div>"
    );
  }
  if (key === "ejim") {
    const h = n + 2;
    return (
      '<div class="receipt"><div class="receipt-title">EJIM<span>#0251</span></div><p>' +
      t("ORÇAMENTO", "ESTIMATE") +
      "</p><div>" +
      t("Diagnóstico", "Assessment") +
      " <span>R$ 90</span></div><div>" +
      t("Serviço", "Service") +
      " × " +
      h +
      "h <span>R$ " +
      h * 120 +
      "</span></div><strong>Total <span>" +
      brl(90 + 120 * h) +
      '</span></strong><div class="barcode"></div></div>'
    );
  }
  if (key === "club")
    return (
      '<div class="lesson"><small>SALG CLUB &nbsp; / &nbsp; 0' +
      (n + 1) +
      "</small><b>" +
      [
        t("Roteiro", "Script"),
        t("Gravação", "Recording"),
        t("Edição", "Editing"),
      ][n] +
      "</b><div>" +
      Array.from(
        { length: 55 },
        (_, i) =>
          '<i style="height:' +
          (12 + Math.abs(Math.sin(i * 0.32 + n) * Math.cos(i * 6)) * 86) +
          '%"></i>',
      ).join("") +
      "</div></div>"
    );
}
const viewer = $("#viewer"),
  rail = $(".frames");
let slide = 0;
function displaySlide(index) {
  slide = (index + live.length) % live.length;
  let item = live[slide],
    caption = t(item.label, item.english);
  $("#viewer img").src = item.src;
  $("#viewer img").alt = caption;
  $("#viewer figcaption").textContent =
    "0" + (slide + 1) + " / 08   ·   " + caption;
  if (!viewer.open) viewer.showModal();
}
$("#prev").onclick = () => displaySlide(slide - 1);
$("#forward").onclick = () => displaySlide(slide + 1);
viewer.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") displaySlide(slide + 1);
  if (e.key === "ArrowLeft") displaySlide(slide - 1);
});
let touch;
viewer.addEventListener(
  "touchstart",
  (e) => {
    touch = e.touches.length === 1 ? e.touches[0].clientX : null;
  },
  { passive: true },
);
viewer.addEventListener(
  "touchend",
  (e) => {
    if (touch != null && Math.abs(e.changedTouches[0].clientX - touch) > 48)
      displaySlide(slide + (touch > e.changedTouches[0].clientX ? -1 : 1));
  },
  { passive: true },
);
function moveRail(direction) {
  const unit = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
  const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
  const dest =
    direction > 0 && atEnd
      ? 0
      : direction < 0 && rail.scrollLeft < 5
        ? rail.scrollWidth
        : rail.scrollLeft + direction * unit;
  rail.scrollTo({
    left: dest,
    behavior: motion.matches ? "instant" : "smooth",
  });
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
  live.forEach((item, i) => {
    const btn = document.createElement("button");
    btn.innerHTML =
      '<img src="' +
      item.src +
      '" alt="' +
      t(item.label, item.english) +
      '" loading="lazy"><span>' +
      t(item.label, item.english) +
      "</span>";
    btn.onclick = () => displaySlide(i);
    rail.append(btn);
  });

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
        visual(pr.key) +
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
  $(".bio-visual").innerHTML = bio
    ? '<img loading="lazy" alt="Emmanuel Marcos Júnior" src="' + bio.src + '">'
    : '<div class="bio-type">EM<span>J.</span></div>';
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
    '</p><button class="next">' +
    t("Próximo projeto", "Next project") +
    " &nbsp; →</button>";
  let n = 0;
  const labels = {
    salg: [7, 30, 90].map((num) => num + t(" dias", " days")),
    vie: [t("Âmbar", "Amber"), t("Índigo", "Indigo"), t("Sálvia", "Sage")],
    club: [
      t("Roteiro", "Script"),
      t("Gravação", "Recording"),
      t("Edição", "Editing"),
    ],
  };
  let c = $(".controls");
  function update() {
    $(".stage").innerHTML = visual(k, n, true);
    {
      $(".note").textContent =
        (k === "club"
          ? ""
          : t(
              "Demonstração com dados fictícios. ",
              "Demo with sample data. ",
            )) + pr.tip;
      if (k === "club")
        $(".note").textContent = [
          t(
            "Roteiro · Defino o que a turma deve conseguir fazer ao final e organizo a explicação em etapas.",
            "Script · I define the learning goal and break the explanation down into steps.",
          ),
          t(
            "Gravação · Mostro a aplicação do conceito na tela enquanto explico cada decisão.",
            "Recording · I demonstrate the idea on screen and explain each decision.",
          ),
          t(
            "Edição · Ajusto o ritmo da explicação e preparo a aula para a área de membros.",
            "Editing · I refine the pacing and prepare the lesson for the member portal.",
          ),
        ][n];
      if (k === "ejim") $("#hours").textContent = n + 2 + " h";
      else
        $$(".controls button").forEach((b, i) =>
          b.setAttribute("aria-pressed", i === n),
        );
    }
  }
  if (k === "ejim") {
    c.innerHTML =
      '<button class="prev" aria-label="' +
      t("Diminuir horas", "Reduce hours") +
      '">' +
      "−" +
      '</button><span id="' +
      "hours" +
      '"></span><button class="more" aria-label="' +
      t("Aumentar horas", "Increase hours") +
      '">' +
      "+" +
      "</button>";
    const change = (d) => {
      n = Math.min(8, Math.max(-1, n + d));
      if (k === "ejim") {
        $(".prev").disabled = n === -1;
        $(".more").disabled = n === 8;
      }
      update();
    };
    $(".prev").onclick = () => change(-1);
    $(".more").onclick = () => change(1);
  } else {
    labels[k].forEach((txt, i) => {
      const b = document.createElement("button");
      b.textContent = txt;
      b.onclick = () => {
        n = i;
        update();
      };
      c.append(b);
    });
  }
  update();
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
  if (e.key === "ArrowRight") $(".more")?.click();
  if (e.key === "ArrowLeft") $(".prev")?.click();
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
  scene = $(".scene"),
  motion = matchMedia("(prefers-reduced-motion: reduce)");
function scrollFrame() {
  const dist = scene.offsetHeight - hero.offsetHeight;
  const pct = dist > 0 ? Math.max(0, Math.min(1, scrollY / dist)) : 0;
  hero.style.setProperty("--scale", motion.matches ? 1 : 1 - pct * 0.115);
}
addEventListener("scroll", scrollFrame, { passive: true });
addEventListener("resize", scrollFrame);
scrollFrame();
