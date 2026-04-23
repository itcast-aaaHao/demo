(function () {
  const data = window.siteData || {};
  const zodiacGames = Array.isArray(data.zodiacGames) ? data.zodiacGames : [];
  const featuredCharacters = Array.isArray(data.featuredCharacters) ? data.featuredCharacters : [];
  const timelineStages = Array.isArray(data.timelineStages) ? data.timelineStages : [];
  const characterGroups = window.characterGroups || {};

  const escapeHtml = (value = "") =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const slugify = (value = "") =>
    String(value)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-")
      .replace(/^-+|-+$/g, "") || "section";

  const revealNodes = () => Array.from(document.querySelectorAll(".reveal"));

  const initReveal = () => {
    const nodes = revealNodes();
    if (!nodes.length) return;

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );

    nodes.forEach((node) => {
      if (!node.classList.contains("is-visible")) {
        observer.observe(node);
      }
    });
  };

  const setActiveNav = () => {
    const page = document.body?.dataset.page;
    if (!page) return;

    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.dataset.nav === page) {
        link.classList.add("is-active");
      }
    });
  };

  const renderZodiacPreview = () => {
    const container = document.querySelector("[data-zodiac-preview]");
    if (!container || !zodiacGames.length) return;

    container.innerHTML = zodiacGames
      .map(
        (game) => `
          <a class="zodiac-preview-card reveal" href="zodiac.html#${escapeHtml(game.id)}">
            <span class="zodiac-preview-card__symbol">${escapeHtml(game.symbol)}</span>
            <div>
              <h3>${escapeHtml(game.name)}</h3>
              <p>${escapeHtml(game.tagline)}</p>
            </div>
            <span class="pill">${escapeHtml(game.dangerLevel)}</span>
          </a>
        `
      )
      .join("");
  };

  const renderHomeCharacters = () => {
    const container = document.querySelector("[data-character-cards]");
    if (!container || !featuredCharacters.length) return;

    container.innerHTML = featuredCharacters
      .map(
        (character) => `
          <article class="character-card reveal">
            <p class="eyebrow">${escapeHtml(character.tag)}</p>
            <h3>${escapeHtml(character.name)}</h3>
            <p class="character-card__stance">${escapeHtml(character.stance)}</p>
            <p>${escapeHtml(character.style)}</p>
            <p class="character-card__tension">${escapeHtml(character.tension)}</p>
          </article>
        `
      )
      .join("");
  };

  const initTimeline = () => {
    const buttons = Array.from(document.querySelectorAll("[data-timeline-tab]"));
    const title = document.querySelector("[data-timeline-title]");
    const summary = document.querySelector("[data-timeline-summary]");
    const detail = document.querySelector("[data-timeline-detail]");
    if (!buttons.length || !title || !summary || !detail || !timelineStages.length) return;

    const stageMap = new Map(timelineStages.map((stage) => [stage.id, stage]));

    const renderStage = (id) => {
      const activeStage = stageMap.get(id) || timelineStages[0];
      title.textContent = activeStage.title;
      summary.textContent = activeStage.summary;
      detail.textContent = activeStage.detail;

      buttons.forEach((button) => {
        button.classList.toggle("is-active", button.dataset.timelineTab === activeStage.id);
      });
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => renderStage(button.dataset.timelineTab));
    });

    renderStage(timelineStages[0].id);
  };

  const initHomeGate = () => {
    if (document.body?.dataset.page !== "home") return;

    const gate = document.querySelector("[data-entry-gate]");
    const button = document.querySelector("[data-entry-button]");
    if (!gate || !button) return;

    const finishEntry = () => {
      document.body.classList.remove("is-gated", "is-entering");
      document.body.classList.add("is-entered");
      gate.remove();
      initReveal();
    };

    let seenGate = false;
    try {
      seenGate = sessionStorage.getItem("home-entry-gate-seen") === "true";
    } catch (error) {}

    if (seenGate) {
      finishEntry();
      return;
    }

    button.addEventListener("click", () => {
      button.disabled = true;
      document.body.classList.add("is-entering");

      try {
        sessionStorage.setItem("home-entry-gate-seen", "true");
        document.documentElement.classList.add("has-seen-home-gate");
      } catch (error) {}

      window.setTimeout(finishEntry, 520);
    });
  };

  const renderCharacterIndex = (groups) => {
    const container = document.querySelector("[data-character-index]");
    if (!container || !groups.length) return;

    container.innerHTML = groups
      .map(
        ([name, members], index) => `
          <a class="directory-index__link" href="#${slugify(name)}">
            <span>${String(index + 1).padStart(2, "0")}</span>
            <strong>${escapeHtml(name)}</strong>
            <span>${members.length} 人</span>
          </a>
        `
      )
      .join("");
  };

  const renderCharacterDirectory = () => {
    const container = document.querySelector("[data-character-directory]");
    if (!container) return;

    const groups = Object.entries(characterGroups).filter(
      ([, members]) => Array.isArray(members) && members.length
    );
    if (!groups.length) return;

    renderCharacterIndex(groups);

    container.innerHTML = groups
      .map(([name, members], index) => {
        const leadNames = members
          .slice(0, 3)
          .map((member) => member.name)
          .filter(Boolean)
          .join(" / ");

        return `
          <section class="faction-section reveal" id="${slugify(name)}">
            <div class="faction-section__head">
              <div>
                <p class="eyebrow">Faction ${String(index + 1).padStart(2, "0")}</p>
                <h2>${escapeHtml(name)}</h2>
              </div>
              <p>${escapeHtml(
                leadNames
                  ? `以 ${leadNames} 为代表，按阵营整理关键角色、能力和行动线索，方便沿着关系与立场继续回看。`
                  : `按阵营整理角色位置、能力与行动线索，方便沿着关系与立场继续回看。`
              )}</p>
            </div>
            <div class="faction-section__meta">
              <span class="pill">${members.length} 位角色</span>
            </div>
            <div class="faction-section__grid">
              ${members
                .map(
                  (member) => `
                    <article class="directory-card">
                      <div class="directory-card__top">
                        <div>
                          <h3>${escapeHtml(member.name)}</h3>
                          ${
                            member.header
                              ? `<p class="directory-card__header">${escapeHtml(member.header)}</p>`
                              : ""
                          }
                        </div>
                        ${
                          Array.isArray(member.tags) && member.tags.length
                            ? `<div class="directory-card__tags">
                                ${member.tags
                                  .filter(Boolean)
                                  .map(
                                    (tag) => `<span class="directory-tag">${escapeHtml(tag)}</span>`
                                  )
                                  .join("")}
                              </div>`
                            : ""
                        }
                      </div>
                      ${
                        member.status
                          ? `<p class="directory-card__power"><strong>状态：</strong>${escapeHtml(
                              member.status
                            )}</p>`
                          : ""
                      }
                      ${
                        member.power
                          ? `<p class="directory-card__power"><strong>能力：</strong>${escapeHtml(
                              member.power
                            )}</p>`
                          : ""
                      }
                      ${
                        member.trigger
                          ? `<p class="directory-card__trigger"><strong>契机：</strong>${escapeHtml(
                              member.trigger
                            )}</p>`
                          : ""
                      }
                      ${
                        member.summary
                          ? `<p class="directory-card__summary">${escapeHtml(member.summary)}</p>`
                          : ""
                      }
                    </article>
                  `
                )
                .join("")}
            </div>
          </section>
        `;
      })
      .join("");
  };

  document.addEventListener("DOMContentLoaded", () => {
    setActiveNav();
    renderZodiacPreview();
    renderHomeCharacters();
    renderCharacterDirectory();
    initTimeline();
    initHomeGate();
    initReveal();
  });
})();
