import posthog from "posthog-js";
import SEOHead from "@/components/SEOHead";
import { affiliateName, affiliateUrl, profileImage, telegramUrl } from "@/config/vipPage";

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "WildScatter",
  url: "https://wildscatter.com",
  description: "Casino bonus codes and help with bonus terms on Telegram",
};

// React 18.3 warns on camelCase `fetchPriority`; the lowercase attribute passes straight through to the HTML.
const highPriority = { fetchpriority: "high" } as Record<string, string>;

// Three static colour washes: violet behind the portrait, blue behind Telegram, amber behind the bonus button.
const washes = [
  "radial-gradient(50% 45% at 50% 38%, #3a2440 0%, transparent 70%)",
  "radial-gradient(35% 30% at 18% 70%, #173a52 0%, transparent 70%)",
  "radial-gradient(35% 30% at 82% 70%, #4a3412 0%, transparent 70%)",
].join(", ");

// Both CTAs: press feedback on transform (fast, strong ease-out), colour changes with plain ease, hover only on real pointers.
const ctaBase =
  "inline-flex w-full max-w-[380px] h-[62px] items-center justify-center gap-3 rounded-[20px] px-5 text-[19px] max-[359px]:text-[17px] font-extrabold tracking-[-0.01em] whitespace-nowrap select-none [touch-action:manipulation] " +
  "[transition:transform_160ms_cubic-bezier(0.23,1,0.32,1),background-color_200ms_ease,box-shadow_200ms_ease] active:scale-[0.97] motion-reduce:active:scale-100 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vip-ivory focus-visible:ring-offset-[3px] focus-visible:ring-offset-vip-ink " +
  "min-[820px]:h-[68px] min-[820px]:w-auto min-[820px]:max-w-none min-[820px]:px-7";

const sideBase = "flex w-full max-w-[380px] flex-col items-center gap-3 text-center min-[820px]:max-w-none";
const labelClass = "hidden text-[13px] font-semibold tracking-[0.02em] text-vip-mist min-[820px]:block";
const subClass = "hidden max-w-[230px] text-sm text-vip-haze min-[820px]:block";

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className="h-[26px] w-[26px] shrink-0">
      <path d="M21.5 3.2 2.9 10.4c-1.3.5-1.3 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.6zM8.6 13l9.3-5.9c.5-.3.9-.1.5.2l-7.9 7.2-.3 3.4L8.6 13z" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className="h-[26px] w-[26px] shrink-0">
      <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
    </svg>
  );
}

/** Hand-drawn arrow from the portrait toward a button. Desktop only; draws once via CSS (src/index.css). */
function Arrow({ side }: { side: "left" | "right" }) {
  const left = side === "left";
  return (
    <svg
      viewBox="0 0 120 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`vip-arrow ${left ? "" : "vip-arrow-late"} hidden h-[60px] w-[120px] text-vip-ivory/55 min-[820px]:block`}
    >
      <path pathLength={1} d={left ? "M116 10C80 6 40 14 12 46" : "M4 10C40 6 80 14 108 46"} />
      <path className="vip-arrow-head" d={left ? "M10 32 12 47 26 44" : "M110 32 108 47 94 44"} />
    </svg>
  );
}

/** Neutral head-and-shoulders placeholder, sits under the photo so a slow or missing image never shows as broken. */
function ProfilePlaceholder() {
  return (
    <svg viewBox="0 0 75 100" aria-hidden="true" focusable="false" className="absolute inset-0 h-full w-full">
      <circle cx="37.5" cy="40" r="14" fill="hsl(var(--vip-ivory) / 0.07)" />
      <path d="M4 104c2-24 15-38 33.5-38S69 80 71 104z" fill="hsl(var(--vip-ivory) / 0.07)" />
    </svg>
  );
}

export default function Index() {
  return (
    <div className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-vip-ink px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] font-inter text-vip-ivory antialiased selection:bg-vip-gold selection:text-vip-gold-foreground min-[820px]:pb-5 min-[820px]:pt-7">
      <SEOHead
        title="WildScatter: Chat With Your VIP Manager on Telegram"
        description="Message Mia, your WildScatter VIP manager, on Telegram for today's bonus codes, or go straight to our featured casino (affiliate link). 18+. Play responsibly."
        canonical="https://wildscatter.com/"
        jsonLd={websiteJsonLd}
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: washes }} />

      <main className="grid w-full max-w-[1040px] grid-cols-1 justify-items-center gap-y-4 min-[820px]:grid-cols-[1fr_auto_1fr] min-[820px]:items-center min-[820px]:gap-7">
        <div className="text-center min-[820px]:col-span-3 min-[820px]:mb-2">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-[13px] font-semibold leading-[18px] text-vip-mist shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-vip-gold" />
            Your VIP manager
          </p>
          <h1 className="mt-3 text-balance text-[clamp(34px,5vw,56px)] max-[359px]:text-[30px] font-extrabold leading-[1.02] tracking-[-0.035em] min-[820px]:mt-3.5">
            <span className="whitespace-nowrap">Hi, I'm Mia.</span>{" "}
            <em className="whitespace-nowrap font-fraunces font-medium italic tracking-[-0.01em] text-vip-gold">Pick one.</em>
          </h1>
          <p className="mt-2 text-[15px] leading-snug text-vip-haze min-[820px]:text-base">Casino bonus codes, sent to you on Telegram.</p>
        </div>

        {/* Portrait: second in DOM so mobile reads heading, photo, then the two buttons; on desktop it sits in the centre column. */}
        <figure className="relative aspect-[3/4] w-[clamp(150px,calc((100svh-430px)*0.75),min(240px,58vw))] overflow-hidden rounded-[999px_999px_28px_28px] bg-vip-surface shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8),0_0_0_1px_rgb(255_255_255/0.08)] min-[820px]:col-start-2 min-[820px]:row-start-2 min-[820px]:w-[clamp(220px,calc((100svh-300px)*0.75),300px)]">
          <ProfilePlaceholder />
          {profileImage && (
            <img
              src={profileImage}
              alt="Mia, your WildScatter VIP manager"
              width={600}
              height={800}
              loading="eager"
              decoding="async"
              {...highPriority}
              onError={(e) => (e.currentTarget.style.display = "none")}
              className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
            />
          )}
          <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl bg-vip-ink/[0.78] px-3.5 py-2.5 text-sm max-[359px]:inset-x-1.5 max-[359px]:bottom-1.5 max-[359px]:justify-center max-[359px]:rounded-xl max-[359px]:px-2 max-[359px]:py-2">
            {/* Below 360px the bar is too narrow for both; the h1 already says "Mia". */}
            <b className="font-bold max-[359px]:hidden">Mia</b>
            <span className="truncate text-[13px] text-vip-mist max-[359px]:text-xs">On Telegram</span>
          </figcaption>
        </figure>

        <div className={`${sideBase} mt-1 min-[820px]:col-start-1 min-[820px]:row-start-2 min-[820px]:mt-0 min-[820px]:items-end min-[820px]:text-right`}>
          <Arrow side="left" />
          <span className={labelClass}>For bonus codes and questions</span>
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => posthog.capture("telegram_link_clicked", { location: "home_vip" })}
            className={`${ctaBase} bg-vip-telegram text-white shadow-[0_14px_30px_-12px_hsl(var(--vip-telegram)/0.7)] pointer-hover:bg-vip-telegram-hover`}
          >
            <TelegramIcon />
            Message me on Telegram
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <span className={subClass}>I reply with today's codes and explain the terms.</span>
        </div>

        <div className={`${sideBase} min-[820px]:col-start-3 min-[820px]:row-start-2 min-[820px]:items-start min-[820px]:text-left`}>
          <Arrow side="right" />
          <span className={labelClass}>Prefer to go direct?</span>
          <a
            href={affiliateUrl}
            target="_blank"
            rel="sponsored nofollow noopener"
            onClick={() => posthog.capture("casino_affiliate_link_clicked", { location: "home_fast_bonus", casino_name: affiliateName })}
            className={`${ctaBase} bg-vip-gold text-vip-gold-foreground shadow-[0_14px_30px_-12px_hsl(var(--vip-gold)/0.6)] pointer-hover:bg-vip-gold-hover`}
          >
            <BoltIcon />
            Get instant bonus
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <span className="block max-w-[260px] text-[13px] leading-snug text-vip-haze min-[820px]:text-sm">Opens {affiliateName} · New players · T&amp;Cs apply</span>
        </div>
      </main>

      {/* One line from 360px up; below that "Play responsibly" drops to its own line instead of leaving a dangling dot. */}
      <footer className="mt-3 flex flex-wrap items-center justify-center gap-x-2 text-xs text-vip-dusk min-[820px]:mt-7">
        <span className="inline-flex items-center gap-2 whitespace-nowrap">
          18+<Dot />We may earn a commission
        </span>
        <span className="inline-flex items-center gap-2 whitespace-nowrap">
          <span className="max-[359px]:hidden">
            <Dot />
          </span>
          <a
            href="/responsible-gambling"
            className="inline-flex min-h-11 items-center rounded-sm underline decoration-vip-dusk/60 underline-offset-[3px] transition-colors duration-200 [transition-timing-function:ease] pointer-hover:text-vip-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vip-ivory"
          >
            Play responsibly
          </a>
        </span>
      </footer>
    </div>
  );
}

function Dot() {
  return (
    <span aria-hidden="true" className="opacity-50">
      ·
    </span>
  );
}
