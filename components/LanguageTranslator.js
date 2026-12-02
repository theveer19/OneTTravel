"use client";

import { useEffect, useRef, useState } from "react";

// Lightweight Google Translate integration — lets visitors read the site in
// their own language. The widget is hidden; we drive it with a styled dropdown.
const LANGS = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
  { code: "de", label: "Deutsch" },
  { code: "ar", label: "العربية" },
  { code: "zh-CN", label: "中文" },
  { code: "ja", label: "日本語" },
  { code: "ru", label: "Русский" },
];

function setCookie(value) {
  const domain = window.location.hostname;
  const expiry = "Session";
  document.cookie = `googtrans=${value};path=/`;
  document.cookie = `googtrans=${value};path=/;domain=${domain}`;
  document.cookie = `googtrans=${value};path=/;domain=.${domain}`;
}

export default function LanguageTranslator({ onDark = false }) {
  const [lang, setLang] = useState("en");
  const loaded = useRef(false);
  const box = onDark
    ? "border-cream/25 bg-transparent text-cream hover:border-cream/45"
    : "border-graphite/10 bg-paper text-graphite hover:border-graphite/20";

  useEffect(() => {
    // Read current language from the Google Translate cookie, if any.
    const m = document.cookie.match(/googtrans=\/[^/]*\/([^;]+)/);
    if (m && m[1]) setLang(m[1]);

    if (loaded.current) return;
    loaded.current = true;

    window.googleTranslateElementInit = function () {
      /* eslint-disable no-new */
      new window.google.translate.TranslateElement(
        { pageLanguage: "en", autoDisplay: false },
        "google_translate_element"
      );
    };

    const s = document.createElement("script");
    s.src =
      "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    s.async = true;
    document.body.appendChild(s);
  }, []);

  const onChange = (e) => {
    const code = e.target.value;
    setLang(code);
    if (code === "en") {
      setCookie("/en/en");
    } else {
      setCookie(`/en/${code}`);
    }
    window.location.reload();
  };

  return (
    <>
      <div id="google_translate_element" className="hidden" aria-hidden />
      <label className="group relative flex items-center">
        <span className="sr-only">Select language</span>
        <svg
          className={`pointer-events-none absolute left-2.5 h-4 w-4 ${onDark ? "text-cream/60" : "text-muted"}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" />
        </svg>
        <select
          aria-label="Language"
          value={lang}
          onChange={onChange}
          className={`notranslate h-9 cursor-pointer appearance-none rounded-lg border pl-8 pr-7 text-[13px] font-medium outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-saffron ${box}`}
        >
          {LANGS.map((l) => (
            <option key={l.code} value={l.code} className="bg-white text-graphite">
              {l.label}
            </option>
          ))}
        </select>
        <svg
          className={`pointer-events-none absolute right-2.5 h-3 w-3 ${onDark ? "text-white/70" : "text-slate"}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </label>
    </>
  );
}
