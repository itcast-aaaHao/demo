(function () {
  const data = window.siteData || {};
  const zodiacGames = data.zodiacGames || [];

  const setActiveNav = () => {
    const page = document.body.dataset.page;
    if (!page) return;
    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.dataset.nav === page) {
        link.classList.add("is-active");
      }
    });
  };

  const renderZodiacPreview = () => {
    const container = document.querySelector("[data-zodiac-preview]");
    if (!container) return;

    container.innerHTML = zodiacGames
      .map(
        (game) => `
          <a class="zodiac-preview-card reveal" href="zodiac.html#${game.id}">
            <span class="zodiac-preview-card__symbol">${game.symbol}</span>
            <div>
              <h3>${game.name}</h3>
              <p>${game.tagline}</p>
            </div>
            <span class="pill">${game.dangerLevel}</span>
          </a>
        `
      )
      .join("");
  };

  const renderZodiacIndex = () => {
    const container = document.querySelector("[data-zodiac-index]");
    if (!container) return;

    container.innerHTML = zodiacGames
      .map(
        (game) => `
          <a class="index-chip" href="#${game.id}">
            <span>${game.symbol}</span>
            <strong>${game.name}</strong>
          </a>
        `
      )
      .join("");
  };

  const metricBars = (metrics) => {
    const labels = [
      ["规则复杂度", metrics.complexity],
      ["心理压迫感", metrics.pressure],
      ["协作需求", metrics.cooperation],
      ["欺骗强度", metrics.deception]
    ];

    return labels
      .map(
        ([label, value]) => `
          <div class="metric">
            <div class="metric__label">
              <span>${label}</span>
              <span>${value}</span>
            </div>
            <div class="metric__track">
              <span class="metric__fill" style="width:${value}%"></span>
            </div>
          </div>
        `
      )
      .join("");
  };

  const renderZodiacArchive = () => {
    const container = document.querySelector("[data-zodiac-archive]");
    if (!container) return;

    container.innerHTML = zodiacGames
      .map(
        (game) => `
          <article class="archive-card reveal" id="${game.id}">
            <button class="archive-card__header" type="button" data-accordion>
              <div>
                <p class="eyebrow">生肖档案 ${game.symbol}</p>
                <h3>${game.name}</h3>
                <p>${game.tagline}</p>
              </div>
              <div class="archive-card__meta">
                <span class="pill">${game.dangerLevel}</span>
                <span class="accordion-mark">展开</span>
              </div>
            </button>
            <div class="archive-card__body">
              <div class="archive-grid">
                <section>
                  <h4>核心规则</h4>
                  <ul>
                    ${game.coreRules.map((item) => `<li>${item}</li>`).join("")}
                  </ul>
                  <h4>胜负机制</h4>
                  <p>${game.winCondition}</p>
                </section>
                <section>
                  <h4>心理博弈点</h4>
                  <ul>
                    ${game.mindGame.map((item) => `<li>${item}</li>`).join("")}
                  </ul>
                  <h4>代表性张力</h4>
                  <p>${game.tension}</p>
                </section>
              </div>
              <div class="archive-footer">
                <div>
                  <h4>涉及人物</h4>
                  <p>${game.relatedCharacters.join(" / ")}</p>
                </div>
                <div>
                  <h4>剧透提示</h4>
                  <p>${game.spoilerLevel}：展示规则和人物压力，不直接拆开终局谜底。</p>
                </div>
              </div>
              <div class="metric-grid">
                ${metricBars(game.metrics)}
              </div>
            </div>
          </article>
        `
      )
      .join("");
  };

  const renderSettingSections = () => {
    const container = document.querySelector("[data-setting-sections]");
    if (!container) return;

    container.innerHTML = (data.settingSections || [])
      .map(
        (section, index) => `
          <article class="setting-card reveal" id="${section.sectionId}">
            <div class="setting-card__heading">
              <span class="setting-card__index">0${index + 1}</span>
              <div>
                <p class="eyebrow">终焉设定</p>
                <h3>${section.title}</h3>
              </div>
            </div>
            <p class="setting-card__summary">${section.summary}</p>
            <ul class="setting-list">