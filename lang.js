/* Language switcher. Uses Google Translate, loaded only after a visitor picks a language other than English. */
(function () {
  const LANGS = [
    ["en", "English"], ["es", "Español"], ["fr", "Français"], ["de", "Deutsch"], ["pt", "Português"], ["it", "Italiano"],
    ["nl", "Nederlands"], ["pl", "Polski"], ["tr", "Türkçe"], ["ru", "Русский"], ["uk", "Українська"], ["ar", "العربية"],
    ["hi", "हिन्दी"], ["bn", "বাংলা"], ["id", "Bahasa Indonesia"], ["vi", "Tiếng Việt"], ["th", "ไทย"], ["tl", "Filipino"],
    ["zh-CN", "中文 (简体)"], ["zh-TW", "中文 (繁體)"], ["ja", "日本語"], ["ko", "한국어"], ["sw", "Kiswahili"], ["he", "עברית"],
  ];
  const KEY = "mindprint.lang.v1";
  const get = () => { try { return localStorage.getItem(KEY) || "en"; } catch { return "en"; } };
  window.currentLang = get;

  function setCookie(v) {
    const exp = v ? "" : "; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    const val = v ? `/en/${v}` : "";
    document.cookie = `googtrans=${val}; path=/${exp}`;
    document.cookie = `googtrans=${val}; path=/; domain=${location.hostname}${exp}`;
  }
  function loadGoogle() {
    if (window.__gtLoaded) return; window.__gtLoaded = true;
    const holder = document.createElement("div"); holder.id = "google_translate_element"; holder.hidden = true;
    document.body.appendChild(holder);
    window.mpGtInit = () => new google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
    const s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=mpGtInit"; s.async = true;
    document.head.appendChild(s);
  }
  function choose(code) {
    try { localStorage.setItem(KEY, code); } catch {}
    setCookie(code === "en" ? "" : code);
    location.reload();
  }

  function mount() {
    const nav = document.querySelector(".topnav"); if (!nav) return;
    const cur = get();
    const wrap = document.createElement("div");
    wrap.className = "lang notranslate"; wrap.setAttribute("translate", "no");
    wrap.innerHTML = `<label class="lang-btn" title="Language"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 12h18M12 3c2.6 2.8 2.6 15.2 0 18M12 3c-2.6 2.8-2.6 15.2 0 18" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><span>${cur === "en" ? "EN" : cur.split("-")[0].toUpperCase()}</span><select aria-label="Choose language">${LANGS.map(([c, n]) => `<option value="${c}"${c === cur ? " selected" : ""}>${n}</option>`).join("")}</select></label>`;
    nav.prepend(wrap);
    wrap.querySelector("select").addEventListener("change", (e) => choose(e.target.value));
    if (cur !== "en") { setCookie(cur); loadGoogle(); document.documentElement.lang = cur; }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
