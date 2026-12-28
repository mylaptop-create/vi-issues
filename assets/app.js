/* Vi request sheet — theme, language, PUK copy, checklist. No dependencies. */
(function () {
  var COPY = window.VI_COPY || {};
  var root = document.documentElement;
  var lang = root.getAttribute("data-lang") === "mr" ? "mr" : "en";
  var copiedUntil = 0;
  var themeMeta = document.getElementById("theme-color");
  var themeButton = document.getElementById("theme-toggle");
  var copyButton = document.getElementById("copy-puk");

  function t(key, which) {
    var entry = COPY[key];
    if (!entry) return "";
    return entry[which || lang] || entry.en || "";
  }

  function setMeta(id, value) {
    var el = document.getElementById(id);
    if (el) el.setAttribute("content", value);
  }

  function setThemeChrome() {
    var dark = root.classList.contains("dark");
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#111112" : "#ffffff");
    if (themeButton) {
      var key = dark ? "ui_theme_light" : "ui_theme_dark";
      themeButton.setAttribute("aria-label", t(key));
      themeButton.setAttribute("data-i18n-aria", key);
    }
  }

  function setCopyLabel() {
    var label = copyButton && copyButton.querySelector(".puk-copy-label");
    if (!label) return;
    label.textContent = Date.now() < copiedUntil ? t("ui_copied") : t("item_1_ui_copy");
  }

  function applyLang(next, persist) {
    lang = next === "mr" ? "mr" : "en";
    root.lang = lang === "mr" ? "mr" : "en-IN";
    root.setAttribute("data-lang", lang);

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      nodes[i].textContent = t(key);
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < ariaNodes.length; j++) {
      ariaNodes[j].setAttribute("aria-label", t(ariaNodes[j].getAttribute("data-i18n-aria")));
    }

    var langButtons = document.querySelectorAll("[data-set-lang]");
    for (var k = 0; k < langButtons.length; k++) {
      langButtons[k].setAttribute(
        "aria-pressed",
        langButtons[k].getAttribute("data-set-lang") === lang ? "true" : "false"
      );
    }

    document.title = t("page_title");
    setMeta("description", t("page_description"));
    setMeta("og-title", t("page_title"));
    setMeta("og-description", t("page_description"));
    setMeta("tw-title", t("page_title"));
    setMeta("tw-description", t("page_description"));

    var locale = document.querySelector('meta[property="og:locale"]');
    if (locale) locale.setAttribute("content", lang === "mr" ? "mr_IN" : "en_IN");

    setThemeChrome();
    setCopyLabel();

    if (persist) {
      try {
        localStorage.setItem("vi-lang", lang);
      } catch (e) {}
    }
  }

  function toggleTheme() {
    var dark = root.classList.toggle("dark");
    try {
      localStorage.setItem("vi-theme", dark ? "dark" : "light");
    } catch (e) {}
    setThemeChrome();
  }

  function fallbackCopy(text) {
    var field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.top = "-100px";
    document.body.appendChild(field);
    field.select();
    try {
      document.execCommand("copy");
      markCopied();
    } catch (e) {}
    document.body.removeChild(field);
  }

  function markCopied() {
    copiedUntil = Date.now() + 1600;
    setCopyLabel();
    window.setTimeout(setCopyLabel, 1700);
  }

  function copyPuk() {
    var puk = "27118753";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(puk).then(markCopied, function () {
        fallbackCopy(puk);
      });
    } else {
      fallbackCopy(puk);
    }
  }

  applyLang(lang, false);

  /* checklist — remembered on this device only */
  var checksKey = "vi-checks";
  var checks = document.querySelectorAll("[data-check]");

  function readChecks() {
    try {
      var raw = localStorage.getItem(checksKey);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.map(String);
      // tolerate the shapes an older build may have written
      if (parsed && typeof parsed === "object") {
        return Object.keys(parsed).filter(function (key) {
          return parsed[key];
        });
      }
      if (typeof parsed === "string") return parsed.split(",");
      if (typeof parsed === "number") return [String(parsed)];
    } catch (e) {}
    return [];
  }

  function saveChecks() {
    var done = [];
    for (var i = 0; i < checks.length; i++) {
      if (checks[i].checked) done.push(checks[i].getAttribute("data-check"));
    }
    try {
      localStorage.setItem(checksKey, JSON.stringify(done));
    } catch (e) {}
  }

  var saved = readChecks();
  for (var c = 0; c < checks.length; c++) {
    try {
      checks[c].checked = saved.indexOf(checks[c].getAttribute("data-check")) !== -1;
    } catch (e) {
      checks[c].checked = false;
    }
    checks[c].addEventListener("change", saveChecks);
  }

  var langs = document.querySelectorAll("[data-set-lang]");
  for (var l = 0; l < langs.length; l++) {
    langs[l].addEventListener("click", function () {
      applyLang(this.getAttribute("data-set-lang"), true);
    });
  }

  if (themeButton) themeButton.addEventListener("click", toggleTheme);
  if (copyButton) copyButton.addEventListener("click", copyPuk);

  var printButton = document.getElementById("print-button");
  if (printButton) {
    printButton.addEventListener("click", function () {
      window.print();
    });
  }

  var resetButton = document.getElementById("reset-checks");
  if (resetButton) {
    resetButton.addEventListener("click", function () {
      for (var r = 0; r < checks.length; r++) checks[r].checked = false;
      try {
        localStorage.removeItem(checksKey);
      } catch (e) {}
    });
  }

})();
