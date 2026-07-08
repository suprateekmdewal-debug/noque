"use client";

import { useEffect, useState } from "react";
import { Languages } from "lucide-react";

const STORAGE_KEY = "goodbyeq_lang";
export const LANG_EVENT = "goodbyeq:lang";

function applyLang(hindi: boolean) {
  document.body.classList.toggle("hindi", hindi);
  window.dispatchEvent(new CustomEvent(LANG_EVENT, { detail: { hindi } }));
}

export default function LanguageToggle({ className = "" }: { className?: string }) {
  // Default to English until we know better, to avoid a hydration flash.
  const [isHindi, setIsHindi] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration sync from localStorage, not a reactive external subscription
    setMounted(true);
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const hindi = saved === "hi";
    setIsHindi(hindi);
    applyLang(hindi);
  }, []);

  const toggle = () => {
    const next = !isHindi;
    setIsHindi(next);
    applyLang(next);
    window.localStorage.setItem(STORAGE_KEY, next ? "hi" : "en");
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle Hindi/English"
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#D9CDA9] text-xs font-dm-sans font-semibold text-[#1B4332] hover:bg-[#1B4332]/10 transition-colors ${className}`}
    >
      <Languages size={14} />
      {!mounted ? "हिंदी" : isHindi ? "English" : "हिंदी"}
    </button>
  );
}
