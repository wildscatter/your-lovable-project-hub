import { useEffect, useRef } from "react";
import posthog from "posthog-js";
import SEOHead from "@/components/SEOHead";
import { affiliateName, affiliateUrl, profileImage, telegramUrl } from "@/config/vipPage";
import "./vip-home.css";

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "WildScatter",
  url: "https://wildscatter.com",
  description: "Casino bonus codes and help with bonus terms on Telegram",
};

// React 18.3 warns on camelCase `fetchPriority`; the lowercase attribute passes straight through to the HTML.
const highPriority = { fetchpriority: "high" } as Record<string, string>;

function TelegramIcon({ size = 21 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M21.5 3.2 2.9 10.4c-1.3.5-1.3 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.6zM8.6 13l9.3-5.9c.5-.3.9-.1.5.2l-7.9 7.2-.3 3.4L8.6 13z" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
    </svg>
  );
}

/**
 * Pointer-only polish, added after hydration (nothing here changes content):
 * the photo leans gently toward the cursor (spring-smoothed), a soft light follows it,
 * buttons lean toward the pointer and shine once on load and again on leave.
 */
function usePointerPolish(root: React.RefObject<HTMLDivElement>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const buttons = Array.from(el.querySelectorAll<HTMLAnchorElement>(".vh-btn"));
    const timers = buttons.map((b, i) => window.setTimeout(() => b.classList.add("is-shine"), reduce ? 0 : 1650 + i * 120));
    const cleanups: (() => void)[] = [() => timers.forEach(clearTimeout)];

    if (!reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const photo = el.querySelector<HTMLDivElement>(".vh-photo");
      let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
      const onMove = (e: PointerEvent) => {
        tx = e.clientX / window.innerWidth - 0.5;
        ty = e.clientY / window.innerHeight - 0.5;
        el.style.setProperty("--mx", `${e.clientX}px`);
        el.style.setProperty("--my", `${e.clientY}px`);
      };
      const loop = () => {
        x += (tx - x) * 0.08;
        y += (ty - y) * 0.08;
        if (photo) photo.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${y * -8}deg) translate3d(${x * 10}px, ${y * 6}px, 0)`;
        raf = requestAnimationFrame(loop);
      };
      el.addEventListener("pointermove", onMove);
      raf = requestAnimationFrame(loop);
      cleanups.push(() => { el.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); });

      buttons.forEach((b) => {
        const move = (e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.1}px, ${(e.clientY - r.top - r.height / 2) * 0.2}px)`;
        };
        const leave = () => {
          b.style.transform = "";
          b.classList.remove("is-shine");
          void b.offsetWidth; // restart the sheen
          b.classList.add("is-shine");
        };
        b.addEventListener("pointermove", move);
        b.addEventListener("pointerleave", leave);
        cleanups.push(() => { b.removeEventListener("pointermove", move); b.removeEventListener("pointerleave", leave); });
      });
    }
    return () => cleanups.forEach((fn) => fn());
  }, [root]);
}

export default function Index() {
  const root = useRef<HTMLDivElement>(null);
  usePointerPolish(root);

  return (
    <div ref={root} className="vh">
      <SEOHead
        title="WildScatter: Chat With Your VIP Manager on Telegram"
        description="Message Mia, your WildScatter VIP manager, on Telegram for today's bonus codes, or go straight to our featured casino (affiliate link). 18+. Play responsibly."
        canonical="https://wildscatter.com/"
        jsonLd={websiteJsonLd}
      />
      <div className="vh-sky" aria-hidden="true" />
      <div className="vh-bloom" aria-hidden="true" />
      <div className="vh-spot" aria-hidden="true" />

      <main className="vh-main">
        <p className="vh-kicker">Mia, your VIP manager</p>
        <h1 className="vh-title">
          <span className="vh-ln"><span>Bonus codes,</span></span>
          <span className="vh-ln"><span>sent to you.</span></span>
        </h1>

        <div className="vh-photo">
          <svg className="vh-ring" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <linearGradient id="vh-ring-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f3d9a4" />
                <stop offset="0.5" stopColor="#ff9ec7" />
                <stop offset="1" stopColor="#2aabee" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="49" pathLength={1} />
          </svg>
          <div className="vh-photo-inner">
            {profileImage && (
              <img
                src={profileImage}
                alt="Mia, your VIP manager"
                width={600}
                height={800}
                loading="eager"
                decoding="async"
                {...highPriority}
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            )}
          </div>
          <span className="vh-chip">
            <i aria-hidden="true"><TelegramIcon size={12} /></i>
            <b>Mia</b> replies on Telegram
          </span>
        </div>

        <svg className="vh-trails" viewBox="0 0 440 50" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="vh-g-tg" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#9fdcff" stopOpacity="0" />
              <stop offset="1" stopColor="#9fdcff" />
            </linearGradient>
            <linearGradient id="vh-g-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f3d9a4" stopOpacity="0" />
              <stop offset="1" stopColor="#f3d9a4" />
            </linearGradient>
          </defs>
          <path className="vh-trail a" pathLength={1} d="M220 0 C 220 30, 110 18, 110 50" />
          <path className="vh-trail b" pathLength={1} d="M220 0 C 220 30, 330 18, 330 50" />
        </svg>

        <div className="vh-ctas">
          <a
            className="vh-btn vh-tg"
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => posthog.capture("telegram_link_clicked", { location: "home_vip" })}
          >
            <span className="vh-btn-ic"><TelegramIcon /></span>
            <span><small>Message me on</small><strong>Telegram</strong></span>
            <span className="vh-btn-ring" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            className="vh-btn vh-bonus"
            href={affiliateUrl}
            target="_blank"
            rel="sponsored nofollow noopener"
            onClick={() => posthog.capture("casino_affiliate_link_clicked", { location: "home_fast_bonus", casino_name: affiliateName })}
          >
            <span className="vh-btn-ic"><BoltIcon /></span>
            <span><small>Get</small><strong>Instant bonus</strong></span>
            <span className="vh-btn-ring" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <p className="vh-fine">Bonus opens {affiliateName} · new players · T&amp;Cs apply</p>
      </main>

      <p className="vh-foot">
        <span>18+ only. We may earn a commission.</span>
        <a href="/responsible-gambling">Play responsibly</a>
      </p>
      <div className="vh-grain" aria-hidden="true" />
    </div>
  );
}
