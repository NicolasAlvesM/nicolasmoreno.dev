document.addEventListener("DOMContentLoaded", function () {
  const themeToggle = document.getElementById("theme-toggle");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

  function applyTheme(theme) {
    if (theme === "dark") {
      document.body.classList.add("dark-theme");
      themeToggle.classList.add("dark");
    } else {
      document.body.classList.remove("dark-theme");
      themeToggle.classList.remove("dark");
    }
    localStorage.setItem("preferred-theme", theme);
  }

  themeToggle.addEventListener("click", function () {
    const stored = localStorage.getItem("preferred-theme");
    applyTheme(stored === "dark" ? "light" : "dark");
  });

  (function initTheme() {
    const stored = localStorage.getItem("preferred-theme");
    if (stored) applyTheme(stored);
    else applyTheme(prefersDark.matches ? "dark" : "light");
  })();

  const langToggle = document.getElementById("lang-toggle");

  const titles = {
    "pt-BR": "Nicolas Moreno | Software Engineer — Golang, NestJS, React",
    "en": "Nicolas Moreno | Software Engineer — Golang, NestJS, React"
  };

  const ariaLabels = {
    "theme-toggle": {
      "pt-BR": "Alternar tema claro/escuro",
      "en": "Toggle light/dark theme"
    },
    "lang-toggle": {
      "pt-BR": "Mudar idioma para inglês",
      "en": "Switch language to Portuguese"
    },
    "whatsapp": {
      "pt-BR": "Enviar mensagem no WhatsApp",
      "en": "Send a WhatsApp message"
    },
    "mail": {
      "pt-BR": "Enviar e-mail para contato@nicolasmoreno.dev",
      "en": "Send email to contato@nicolasmoreno.dev"
    },
    "linkedin": {
      "pt-BR": "Perfil de Nicolas Moreno no LinkedIn",
      "en": "Nicolas Moreno's LinkedIn profile"
    },
    "github": {
      "pt-BR": "Perfil de Nicolas Moreno no GitHub",
      "en": "Nicolas Moreno's GitHub profile"
    }
  };

  function applyLang(lang) {
    document.documentElement.dataset.lang = lang;
    document.documentElement.lang = lang;
    document.title = titles[lang];
    for (const id in ariaLabels) {
      const el = document.getElementById(id);
      if (el) el.setAttribute("aria-label", ariaLabels[id][lang]);
    }
    localStorage.setItem("preferred-lang", lang);
  }

  langToggle.addEventListener("click", function () {
    const stored = localStorage.getItem("preferred-lang");
    applyLang(stored === "en" ? "pt-BR" : "en");
  });

  (function initLang() {
    const stored = localStorage.getItem("preferred-lang");
    if (stored) applyLang(stored);
    else applyLang((navigator.language || "").toLowerCase().startsWith("pt") ? "pt-BR" : "en");
  })();

  (function setAge() {
    const birth = new Date("1999-04-06");
    const now = new Date();
    let age = now.getFullYear() - birth.getFullYear();
    const m = now.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age--;
    document.getElementById("age").textContent = age;
  })();
});
