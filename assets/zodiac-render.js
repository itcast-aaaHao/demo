(function () {
  "use strict";

  const archive = window.zodiacGameArchive?.games || [];

  if (!archive.length) return;

  const copy = {
    brandMark: "\u7ec8",
    brandTitle: "\u5341\u65e5\u7ec8\u7109",
    navHome: "\u9996\u9875",
    navZodiac: "\u751f\u8096\u6e38\u620f",
    navSetting: "\u7ec8\u7109\u8bbe\u5b9a",
    navCharacters: "\u4eba\u7269\u4e0e\u9635\u8425",
    heroEyebrow: "\u4e13\u9898\u6863\u6848 / \u751f\u8096\u6e38\u620f",
    heroTitle: "\u751f\u8096\u6e38\u620f\u5168\u6863\u6848",
    heroDescBefore:
      "\u8fd9\u4e00\u9875\u4e0d\u518d\u53ea\u662f\u751f\u8096\u6e38\u620f\u7684\u6982\u5ff5\u9884\u89c8\uff0c\u800c\u662f\u628a ",
    heroDescAfter:
      " \u91cc\u7684\u5168\u90e8\u6e38\u620f\u5b8c\u6574\u7eb3\u5165\u540c\u4e00\u5957\u9605\u8bfb\u7cfb\u7edf\u3002\u4f60\u53ef\u4ee5\u5148\u626b\u95e8\u7968\u3001\u4eba\u6570\u4e0e\u5956\u52b1\uff0c\u518d\u4e0b\u94bb\u89c4\u5219\u3001\u80dc\u8d1f\u6761\u4ef6\u548c\u653b\u7565\uff0c\u9605\u8bfb\u8282\u594f\u4f1a\u6bd4\u539f\u6765\u6e05\u6670\u5f97\u591a\u3002",
    indexEyebrow: "\u5feb\u901f\u7d22\u5f15",
    indexHint: "\u6309\u6e38\u620f\u540d\u79f0\u8df3\u8f6c",
    archiveEyebrow: "\u6863\u6848\u6b63\u6587",
    archiveTitle: "\u5168\u90e8\u6e38\u620f\u6761\u76ee",
    archiveDesc:
      "\u6bcf\u4e2a\u6761\u76ee\u90fd\u7edf\u4e00\u6574\u7406\u4e3a\u201c\u6807\u9898\u3001\u88c1\u5224\u8eab\u4efd\u3001\u4ee3\u4ef7\u4fe1\u606f\u3001\u5b8c\u6574\u6b63\u6587\u201d\u56db\u5c42\u3002\u8fd9\u6837\u65e2\u4fdd\u7559\u539f\u6587\u4fe1\u606f\u5bc6\u5ea6\uff0c\u4e5f\u8ba9\u9875\u9762\u6709\u660e\u786e\u79e9\u5e8f\uff0c\u4e0d\u4f1a\u518d\u662f\u4e00\u5776\u6324\u5728\u4e00\u8d77\u7684\u957f\u6587\u672c\u3002",
    guideEyebrow: "\u9605\u8bfb\u65b9\u5f0f",
    guideTitle: "\u8fd9\u9875\u600e\u4e48\u8bfb\u66f4\u987a",
    guideDesc:
      "\u751f\u8096\u6e38\u620f\u672c\u8eab\u4fe1\u606f\u91cf\u5927\uff0c\u771f\u6b63\u7684\u4f18\u5316\u4e0d\u53ea\u662f\u201c\u66f4\u597d\u770b\u201d\uff0c\u800c\u662f\u8ba9\u4eba\u77e5\u9053\u8be5\u5148\u770b\u4ec0\u4e48\u3001\u518d\u770b\u4ec0\u4e48\uff0c\u907f\u514d\u89c6\u89c9\u4e0a\u6709\u5c42\u7ea7\uff0c\u9605\u8bfb\u4e0a\u4f9d\u65e7\u6df7\u4e71\u3002",
    footerCopy:
      "\u9875\u9762\u6cbf\u7528\u73b0\u6709\u6df1\u8272\u6863\u6848\u98ce\u683c\u4e0e\u6db2\u6001\u73bb\u7483\u8d28\u611f\uff0c\u53ea\u91cd\u7ec4\u4fe1\u606f\u5c42\u7ea7\u4e0e\u9605\u8bfb\u8def\u5f84\uff0c\u4e0d\u6539\u6574\u4f53\u4e16\u754c\u89c2\u6c14\u8d28\u3002",
    statGames: "\u6e38\u620f\u6863\u6848",
    statHosts: "\u88c1\u5224\u8eab\u4efd",
    statTypes: "\u673a\u5236\u7c7b\u578b",
    fieldTicket: "\u95e8\u7968",
    fieldPlayers: "\u4eba\u6570",
    fieldReward: "\u5956\u52b1",
    cardSerialSuffix: "\u5c40\u6863\u6848",
    noMeta: "\u539f\u6587\u672a\u63d0\u4f9b\u95e8\u7968\u3001\u4eba\u6570\u6216\u5956\u52b1\u4fe1\u606f\u3002",
    toggleOpen: "\u5c55\u5f00\u5b8c\u6574\u6863\u6848",
    toggleClose: "\u6536\u8d77\u5b8c\u6574\u6863\u6848",
    sectionIntro: "\u573a\u666f\u4ecb\u7ecd",
    sectionHint: "\u63d0\u793a\u7ebf\u7d22",
    sectionRules: "\u89c4\u5219\u6b63\u6587",
    sectionWin: "\u80dc\u8d1f\u5224\u5b9a",
    sectionStrategy: "\u901a\u5173\u601d\u8def",
  };

  const fieldLabels = {
    ticket: copy.fieldTicket,
    players: copy.fieldPlayers,
    reward: copy.fieldReward,
  };

  const sectionLabels = [
    { key: "intro", label: copy.sectionIntro },
    { key: "hint", label: copy.sectionHint },
    { key: "rules", label: copy.sectionRules },
    { key: "winCondition", label: copy.sectionWin },
    { key: "strategy", label: copy.sectionStrategy },
  ];

  const tierOrder = [
    "\u4eba\u7ea7",
    "\u5730\u7ea7",
    "\u5929\u7ea7",
    "\u7279\u6b8a",
  ];

  const applyCopy = () => {
    const map = {
      "brand-mark": copy.brandMark,
      "brand-title": copy.brandTitle,
      "hero-eyebrow": copy.heroEyebrow,
      "hero-title": copy.heroTitle,
      "hero-desc-before": copy.heroDescBefore,
      "hero-desc-after": copy.heroDescAfter,
      "index-eyebrow": copy.indexEyebrow,
      "index-hint": copy.indexHint,
      "archive-eyebrow": copy.archiveEyebrow,
      "archive-title": copy.archiveTitle,
      "archive-desc": copy.archiveDesc,
      "guide-eyebrow": copy.guideEyebrow,
      "guide-title": copy.guideTitle,
      "guide-desc": copy.guideDesc,
      "footer-copy": copy.footerCopy,
    };

    Object.entries(map).forEach(([key, value]) => {
      const node = document.querySelector(`[data-copy="${key}"]`);
      if (node) node.textContent = value;
    });

    const navMap = {
      home: copy.navHome,
      zodiac: copy.navZodiac,
      setting: copy.navSetting,
      characters: copy.navCharacters,
    };

    Object.entries(navMap).forEach(([key, value]) => {
      const node = document.querySelector(`[data-nav="${key}"]`);
      if (node) node.textContent = value;
    });
  };

  const escapeHtml = (value = "") =>
    value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const textToHtml = (value = "") =>
    value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => `<p>${escapeHtml(line)}</p>`)
      .join("");

  const excerpt = (game) => {
    const source =
      game.intro || game.hint || game.rules || game.winCondition || game.strategy || "";
    const compact = source.replace(/\s+/g, " ").trim();
    return compact.length > 110 ? `${compact.slice(0, 110)}...` : compact;
  };

  const slug = (game) => `game-${String(game.order).padStart(2, "0")}`;

  const countBy = (key, normalizer) => {
    const map = new Map();
    archive.forEach((game) => {
      const value = normalizer ? normalizer(game[key], game) : game[key];
      if (!value) return;
      map.set(value, (map.get(value) || 0) + 1);
    });
    return map;
  };

  const topEntries = (map, preferred = []) => {
    const entries = [...map.entries()];
    entries.sort((a, b) => {
      const aIndex = preferred.indexOf(a[0]);
      const bIndex = preferred.indexOf(b[0]);
      if (aIndex !== -1 || bIndex !== -1) {
        return (aIndex === -1 ? 999 : aIndex) - (bIndex === -1 ? 999 : bIndex);
      }
      return b[1] - a[1];
    });
    return entries;
  };

  const renderStats = () => {
    const target = document.querySelector("[data-zodiac-stats]");
    if (!target) return;

    const categoryCount = new Set(archive.map((game) => game.category).filter(Boolean)).size;
    const hostCount = new Set(archive.map((game) => game.host).filter(Boolean)).size;

    target.innerHTML = [
      { value: archive.length, label: copy.statGames },
      { value: hostCount, label: copy.statHosts },
      { value: categoryCount, label: copy.statTypes },
    ]
      .map(
        (item) => `
          <div class="zodiac-stat">
            <span class="zodiac-stat__num">${item.value}</span>
            <span class="zodiac-stat__label">${item.label}</span>
          </div>
        `
      )
      .join("");
  };

  const renderIndex = () => {
    const target = document.querySelector("[data-zodiac-index]");
    if (!target) return;

    target.innerHTML = archive
      .map(
        (game) => `
          <a class="index-chip" href="#${slug(game)}">
            <span class="index-chip__title">${String(game.order).padStart(2, "0")}</span>
            <span class="index-chip__subtitle">${escapeHtml(game.name)}</span>
          </a>
        `
      )
      .join("");
  };

  const renderOverview = () => {
    const target = document.querySelector("[data-zodiac-overview]");
    if (!target) return;

    const tierMap = countBy("tier");
    const categoryMap = countBy("category");
    const hostMap = countBy("host", (host) => (host ? host.replace(/^[\u5929\u5730\u4eba]/, "") : ""));

    const cards = [
      {
        title: "\u88c1\u5224\u8c31\u7cfb",
        eyebrow: "Entry Ladder",
        items: topEntries(tierMap, tierOrder).map(([label, value]) => `${label} ${value} \u573a`),
      },
      {
        title: "\u673a\u5236\u5206\u5e03",
        eyebrow: "Game Types",
        items: topEntries(categoryMap).slice(0, 6).map(([label, value]) => `${label} ${value} \u573a`),
      },
      {
        title: "\u9ad8\u9891\u751f\u8096",
        eyebrow: "Host Zodiac",
        items: topEntries(hostMap).slice(0, 6).map(([label, value]) => `${label} ${value} \u573a`),
      },
      {
        title: "\u9605\u8bfb\u5efa\u8bae",
        eyebrow: "Reading Flow",
        items: [
          "\u5148\u770b\u95e8\u7968\u3001\u4eba\u6570\u3001\u5956\u52b1\uff0c\u5224\u65ad\u4ee3\u4ef7\u7ed3\u6784\u3002",
          "\u518d\u8bfb\u89c4\u5219\u4e0e\u80dc\u8d1f\u5224\u5b9a\uff0c\u6293\u771f\u6b63\u7684\u8fc7\u5173\u6761\u4ef6\u3002",
          "\u6700\u540e\u770b\u653b\u7565\uff0c\u786e\u8ba4\u7834\u89e3\u70b9\u843d\u5728\u4fe1\u606f\u3001\u534f\u4f5c\u8fd8\u662f\u5fc3\u7406\u3002",
        ],
      },
    ];

    target.innerHTML = cards
      .map(
        (card) => `
          <article class="zodiac-overview-card reveal">
            <p class="zac__eyebrow">${card.eyebrow}</p>
            <h3>${card.title}</h3>
            <ul class="zodiac-overview-list">
              ${card.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </article>
        `
      )
      .join("");
  };

  const renderArchive = () => {
    const target = document.querySelector("[data-zodiac-archive]");
    if (!target) return;

    target.innerHTML = archive
      .map((game) => {
        const meta = Object.entries(fieldLabels)
          .filter(([key]) => game[key])
          .map(
            ([key, label]) => `
              <li class="zac-meta__item">
                <span class="zac-meta__label">${label}</span>
                <span class="zac-meta__value">${escapeHtml(game[key])}</span>
              </li>
            `
          )
          .join("");

        const sections = sectionLabels
          .filter(({ key }) => game[key])
          .map(
            ({ key, label }) => `
              <section class="zac-section">
                <p class="zac-section__label">${label}</p>
                <div class="zac-section__content">${textToHtml(game[key])}</div>
              </section>
            `
          )
          .join("");

        const badges = [game.tier, game.host, game.category]
          .filter(Boolean)
          .map((label) => `<span class="zac-badge">${escapeHtml(label)}</span>`)
          .join("");

        return `
          <article class="zac reveal" id="${slug(game)}">
            <header class="zac__head zac__head--stream">
              <div class="zac__identity">
                <span class="zac__symbol">${escapeHtml(game.symbol)}</span>
                <div>
                  <p class="zac__eyebrow">\u7b2c ${String(game.order).padStart(2, "0")} ${copy.cardSerialSuffix}</p>
                  <h3 class="zac__name">${escapeHtml(game.name)}</h3>
                </div>
              </div>
              <div class="zac__badges">${badges}</div>
            </header>

            <p class="zac__summary">${escapeHtml(excerpt(game))}</p>

            <div class="zac__meta-wrap">
              <ul class="zac-meta">${meta || `<li class="zac-meta__item zac-meta__item--empty">${copy.noMeta}</li>`}</ul>
            </div>

            <button class="zac__toggle" type="button" aria-expanded="false">
              <span class="zac__toggle-label">${copy.toggleOpen}</span>
              <svg class="zac__toggle-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 5l5 5 5-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
            </button>

            <div class="zac__detail" aria-hidden="true">
              <div class="zac__detail-inner">
                <div class="zac__stream">${sections}</div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    bindToggles(target);
    revealNodes(target.querySelectorAll(".reveal"));
  };

  const renderGuide = () => {
    const target = document.querySelector("[data-zodiac-guide]");
    if (!target) return;

    const cards = [
      {
        title: "\u5148\u770b\u4ee3\u4ef7",
        body: "\u95e8\u7968\u3001\u4eba\u6570\u548c\u5956\u52b1\u51b3\u5b9a\u7684\u662f\u8fd9\u573a\u5c40\u5728\u7ecf\u6d4e\u5c42\u9762\u7684\u98ce\u9669\u7ed3\u6784\uff0c\u5b83\u4eec\u7ecf\u5e38\u6bd4\u6b63\u6587\u66f4\u65e9\u66b4\u9732\u51fa\u89c4\u5219\u503e\u5411\u3002",
      },
      {
        title: "\u518d\u770b\u89c4\u5219",
        body: "\u628a\u89c4\u5219\u6b63\u6587\u548c\u80dc\u8d1f\u5224\u5b9a\u653e\u5728\u4e00\u8d77\u8bfb\uff0c\u80fd\u66f4\u5feb\u8bc6\u522b\u771f\u6b63\u5f71\u54cd\u751f\u6b7b\u7684\u89e6\u53d1\u70b9\uff0c\u800c\u4e0d\u662f\u88ab\u53d9\u8ff0\u8868\u9762\u5e26\u504f\u3002",
      },
      {
        title: "\u6700\u540e\u770b\u653b\u7565",
        body: "\u653b\u7565\u6bb5\u4e0d\u662f\u5355\u7eaf\u7b54\u6848\uff0c\u5b83\u66f4\u50cf\u4f5c\u8005\u7ed9\u51fa\u7684\u7834\u89e3\u8def\u5f84\uff0c\u80fd\u5e2e\u52a9\u4f60\u5206\u8fa8\u8fd9\u662f\u4fe1\u606f\u5c40\u3001\u534f\u4f5c\u5c40\uff0c\u8fd8\u662f\u5fc3\u7406\u5c40\u3002",
      },
    ];

    target.innerHTML = cards
      .map(
        (card) => `
          <article class="zodiac-reading-card reveal">
            <p class="zac__eyebrow">Reading Note</p>
            <h3>${card.title}</h3>
            <p>${card.body}</p>
          </article>
        `
      )
      .join("");

    revealNodes(target.querySelectorAll(".reveal"));
  };

  const bindToggles = (root) => {
    root.querySelectorAll(".zac__toggle").forEach((button) => {
      button.addEventListener("click", () => {
        const card = button.closest(".zac");
        const detail = card.querySelector(".zac__detail");
        const label = button.querySelector(".zac__toggle-label");
        const isOpen = card.classList.toggle("is-open");

        button.setAttribute("aria-expanded", String(isOpen));
        detail.setAttribute("aria-hidden", String(!isOpen));
        label.textContent = isOpen ? copy.toggleClose : copy.toggleOpen;
        detail.style.maxHeight = isOpen ? `${detail.scrollHeight}px` : "0";
      });
    });

    const hash = window.location.hash.slice(1);
    if (!hash) return;

    const target = document.getElementById(hash);
    if (!target?.classList.contains("zac")) return;

    const button = target.querySelector(".zac__toggle");
    if (button && button.getAttribute("aria-expanded") !== "true") {
      button.click();
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  };

  const revealNodes = (nodes) => {
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16 }
    );

    nodes.forEach((node) => observer.observe(node));
  };

  const init = () => {
    applyCopy();
    renderStats();
    renderIndex();
    renderOverview();
    renderArchive();
    renderGuide();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
