"use client";
import Script from "next/script";
import { useEffect } from "react";
import { track } from "@/lib/track";
import { useConsent } from "@/lib/consent";
import { ConsentBanner } from "@/components/shared/ConsentBanner";

const GA_ID = "G-ME6GXBHFZ4";
const CLARITY_ID = "zf44688vd9";
const META_PIXEL_ID = "851110876224623";

export default function Analytics() {
  const consent = useConsent();
  useEffect(() => {
    if (consent === "all" && typeof window.gtag === "function") window.gtag("consent", "update", { analytics_storage: "granted" });
  }, [consent]);
  useEffect(() => {
    // Delegated click tracking for phone and WhatsApp links.
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("tel:")) track("call_click", { link_url: href, page_path: location.pathname });
      else if (href.includes("calendly.com/")) track("booking_click", { link_url: href, page_path: location.pathname });
      else if (href.includes("wa.me/") || href.includes("api.whatsapp.com"))
        track("whatsapp_click", { link_url: href, page_path: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      {/* The gtag library is 161 KB and ran 176 ms of script before the page settled
          (Lighthouse mobile, 4 Dec 2026). The inline ga4-init below still runs early, so
          window.gtag exists from the start and every event queues in dataLayer; the library
          loads after window load and flushes the queue. */}
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
      <Script id="ga4-init" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;
        var _c = null; try { _c = localStorage.getItem('inf_consent'); } catch (e) {}
        gtag('consent', 'default', { analytics_storage: _c === 'all' ? 'granted' : 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
        gtag('js', new Date());
        gtag('config', '${GA_ID}');
      `}</Script>
      <ConsentBanner />
      {consent === "all" && (
        <>
      <Script id="clarity-init" strategy="lazyOnload">{`
        (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window,document,"clarity","script","${CLARITY_ID}");
      `}</Script>
      <Script id="meta-pixel" strategy="afterInteractive">{`
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${META_PIXEL_ID}');
        fbq('track', 'PageView');
      `}</Script>
        </>
      )}
    </>
  );
}
