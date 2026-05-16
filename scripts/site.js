(function () {
  const topics = window.BHAGAVATAM_MEDICINE_TOPICS || [];
  const translations = window.BHAGAVATAM_MEDICINE_I18N || {};
  const supportedLanguages = ["en", "kn"];
  const storedLanguage = localStorage.getItem("bhagavatam-medicine-language");
  let currentLanguage = supportedLanguages.includes(storedLanguage) ? storedLanguage : "en";

  const translate = (key) => {
    if (currentLanguage === "en") return null;
    return translations[currentLanguage]?.[key] || null;
  };

  const localizeTopic = (topic, field) => {
    if (currentLanguage === "kn") {
      const kannadaValue = topic[`${field}Kn`];
      if (kannadaValue) return kannadaValue;
    }
    return topic[field];
  };

  const formatDate = (value) => {
    if (!value) return "";
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    }).format(new Date(`${value}T00:00:00`));
  };

  const renderIndex = () => {
    const indexRoot = document.querySelector("[data-topic-index]");
    if (!indexRoot) return;
    const sorted = [...topics].sort((a, b) => new Date(b.date) - new Date(a.date));
    indexRoot.innerHTML = sorted
      .map((topic, index) => {
        const title = localizeTopic(topic, "title");
        const subtitle = localizeTopic(topic, "subtitle");
        const description = localizeTopic(topic, "description");
        const category = localizeTopic(topic, "category");
        const keywords = currentLanguage === "kn" && topic.keywordsKn ? topic.keywordsKn : topic.keywords;

        return `
          <article class="topic-card">
            <a class="topic-card__media" href="${topic.href}" aria-label="${title}">
              <img src="${topic.image}" alt="" loading="${index === 0 ? "eager" : "lazy"}">
            </a>
            <div class="topic-card__body">
              <div class="eyebrow">${category} / ${formatDate(topic.date)}</div>
              <h3><a href="${topic.href}">${title}</a></h3>
              <p class="topic-card__subtitle">${subtitle}</p>
              <p>${description}</p>
              <div class="tag-row">
                ${keywords.map((keyword) => `<span>${keyword}</span>`).join("")}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  };

  const renderTopicNav = () => {
    const topicNav = document.querySelector("[data-topic-nav]");
    if (!topicNav) return;
    const current = topicNav.getAttribute("data-current");
    const position = topics.findIndex((topic) => topic.slug === current);
    const previous = topics[position - 1];
    const next = topics[position + 1];
    const previousLabel = translate("topic.previous") || "Previous:";
    const nextLabel = translate("topic.next") || "Next:";
    const backLabel = translate("topic.back") || "Back to index";
    const allLabel = translate("topic.all") || "All topics";

    topicNav.innerHTML = `
      ${previous ? `<a href="../${previous.href}">${previousLabel} ${localizeTopic(previous, "title")}</a>` : `<a href="../index.html">${backLabel}</a>`}
      ${next ? `<a href="../${next.href}">${nextLabel} ${localizeTopic(next, "title")}</a>` : `<a href="../index.html#topics">${allLabel}</a>`}
    `;
  };

  const applyStaticTranslations = () => {
    document.documentElement.lang = currentLanguage === "kn" ? "kn" : "en";
    document.body.classList.toggle("is-kannada", currentLanguage === "kn");

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const value = translate(node.getAttribute("data-i18n"));
      node.textContent = value || node.getAttribute("data-en") || node.textContent;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((node) => {
      const value = translate(node.getAttribute("data-i18n-html"));
      node.innerHTML = value || node.getAttribute("data-en-html") || node.innerHTML;
    });

    document.querySelectorAll("[data-i18n-title]").forEach((node) => {
      const value = translate(node.getAttribute("data-i18n-title"));
      if (value) node.setAttribute("title", value);
    });

    const toggle = document.querySelector("[data-language-toggle]");
    if (toggle) {
      const isKannada = currentLanguage === "kn";
      toggle.setAttribute("aria-pressed", String(isKannada));
      toggle.textContent = isKannada ? "English" : "ಕನ್ನಡ";
    }
  };

  const render = () => {
    applyStaticTranslations();
    renderIndex();
    renderTopicNav();
  };

  document.querySelectorAll("[data-language-toggle]").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      currentLanguage = currentLanguage === "kn" ? "en" : "kn";
      localStorage.setItem("bhagavatam-medicine-language", currentLanguage);
      render();
    });
  });

  render();
})();
