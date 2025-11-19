document.addEventListener("DOMContentLoaded", () => {
  const translations = {
    pt: {
      menuAbout: "O que é",
      menuPrevention: "Prevenção",
      menuStories: "Histórias",
      menuContact: "Fale Conosco",
      heroTitle: "Prevenção e Consequências",
      heroSubtitle: "Informação responsável para cuidar de quem você ama.",
      footerText: "© 2025 Outubro Rosa — Informação e prevenção caminham juntas."
    },
    en: {
      menuAbout: "About",
      menuPrevention: "Prevention",
      menuStories: "Stories",
      menuContact: "Contact Us",
      heroTitle: "Prevention and Consequences",
      heroSubtitle: "Responsible information to care for those you love.",
      footerText: "© 2025 Pink October — Information and prevention walk together."
    }
  };

  function applyLanguage(lang) {
    const dict = translations[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
  }

  const switcher = document.getElementById("languageSwitcher");
  const savedLang = localStorage.getItem("lang") || "pt";

  applyLanguage(savedLang);
  switcher.value = savedLang;

  switcher.addEventListener("change", () => {
    const lang = switcher.value;
    localStorage.setItem("lang", lang);
    applyLanguage(lang);
  });
});
