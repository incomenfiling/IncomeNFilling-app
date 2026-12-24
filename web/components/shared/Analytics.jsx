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
    if (consent === "all" && typeof window.gtag === "function") window.gtag("consent", "update", { analytics_storage: "granted", ad_storage: "granted", ad_user_data: "granted" });
  }, [consent]);
  useEffect(() => {
    // Delegated click tracking for phone and WhatsApp links.
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("tel:")) track("call_click", { link_url: href, page_path: location.pathname });
      else if (href.includes("calendly.com/")) track("booking_click", { link_url: href, page_path: location.pathname });
      else if (href.includes("wa.me/") || href.includes("api.whatsapp.com")) {
        track("whatsapp_click", { link_url: href, page_path: location.pathname });
        // On a desktop, wa.me does not go to WhatsApp. It redirects to an interstitial that
        // asks the visitor to click a second time, and only then does WhatsApp Web start
        // loading. Sending a non-touch device straight to the send URL removes that hop and
        // the second click. Touch devices keep wa.me, which deep-links into the installed app
        // and is the fastest path there. Rewriting here is safe: this handler runs
        // synchronously before the browser reads href, and it never calls preventDefault, so
        // navigation is not delayed. WhatsApp Web's own load time is WhatsApp's, not ours.
        try {
          if (!window.matchMedia("(pointer: coarse)").matches && href.includes("wa.me/")) {
            const u = new URL(a.href);
            const num = u.pathname.replace(/\D/g, "");
            const text = u.searchParams.get("text");
            if (num) a.href = `https://web.whatsapp.com/send?phone=${num}${text ? `&text=${encodeURIComponent(text)}` : ""}`;
          }
        } catch {
          // Leave the original wa.me link alone if anything here fails; it still works.
        }
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;
        var _c = null; try { _c = localStorage.getItem('inf_consent'); } catch (e) {}
        gtag('consent', 'default', { analytics_storage: _c === 'all' ? 'granted' : 'denied', ad_storage: _c === 'all' ? 'granted' : 'denied', ad_user_data: _c === 'all' ? 'granted' : 'denied', ad_personalization: 'denied' });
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
