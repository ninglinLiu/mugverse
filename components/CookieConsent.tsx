"use client";
import { useEffect, useState } from "react";

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("cookie-consent");
    if (!saved) {
      setOpen(true);
    } else {
      const consent = JSON.parse(saved);
      setAnalytics(consent.analytics);
    }
  }, []);

  const acceptAll = () => {
    const consent = { analytics: true };
    localStorage.setItem("cookie-consent", JSON.stringify(consent));
    setAnalytics(true);
    setOpen(false);
    loadAnalytics();
  };

  const essentialsOnly = () => {
    const consent = { analytics: false };
    localStorage.setItem("cookie-consent", JSON.stringify(consent));
    setOpen(false);
  };

  const loadAnalytics = () => {
    if (process.env.NEXT_PUBLIC_GA_ID) {
      // Load Google Analytics
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`;
      document.head.appendChild(script);

      // Initialize gtag
      (window as any).dataLayer = (window as any).dataLayer || [];
      function gtag(...args: any[]) {
        (window as any).dataLayer.push(args);
      }
      (window as any).gtag = gtag;
      gtag('js', new Date());
      gtag('config', process.env.NEXT_PUBLIC_GA_ID);
    }
  };

  useEffect(() => {
    if (analytics) {
      loadAnalytics();
    }
  }, [analytics]);

  if (!open) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-white border border-cream rounded-xl shadow-lg p-6 max-w-lg w-[90%] z-50">
      <div className="text-sm text-dark mb-4">
        当サイトでは、体験向上のためクッキーを使用します。解析用クッキーの使用に同意しますか？
      </div>
      <div className="flex gap-3 justify-end">
        <button 
          onClick={essentialsOnly}
          className="px-4 py-2 border border-cream rounded-lg text-sm hover:bg-cream/50 transition-colors"
        >
          必須のみ
        </button>
        <button 
          onClick={acceptAll}
          className="px-4 py-2 bg-sand text-white rounded-lg text-sm hover:bg-sand/90 transition-colors"
        >
          すべて許可
        </button>
      </div>
    </div>
  );
}


