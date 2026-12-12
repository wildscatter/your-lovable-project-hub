import posthog from "posthog-js";
import SEOHead from "@/components/SEOHead";
import { affiliateName, affiliateUrl, profileImage, telegramUrl } from "@/config/vipPage";

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "WildScatter",
  url: "https://wildscatter.com",
  description: "VIP casino bonuses, independent recommendations and direct VIP guidance on Telegram",
};

// Shared press/focus behaviour for both buttons: instant feedback on press, keyboard focus always visible.
const pressable =
  "transition-[transform,background-color,box-shadow] duration-200 [transition-timing-function:ease] active:scale-[0.97] active:duration-150 active:ease-out-strong motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vip-gold focus-visible:ring-offset-4 focus-visible:ring-offset-vip-ink [touch-action:manipulation] select-none";

/** Telegram mark (paper plane cut out of the circle), so the button's own colour shows through. */
function TelegramMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      <path
        fill="currentColor"
        d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
      />
    </svg>
  );
}

/** Neutral head-and-shoulders placeholder, used until `profileImage` is set in src/config/vipPage.ts. */
function ProfilePlaceholder() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" className="h-full w-full">
      <circle cx="50" cy="40" r="15" fill="hsl(var(--vip-ivory) / 0.07)" />
      <path d="M14 104c2-22 16-36 36-36s34 14 36 36z" fill="hsl(var(--vip-ivory) / 0.07)" />
    </svg>
  );
}

function Dot() {
  return <span aria-hidden="true" className="mx-1.5 text-vip-ivory/25">·</span>;
}

export default function Index() {
  return (
    <div className="relative isolate flex min-h-[100svh] flex-col items-center bg-vip-ink px-6 text-vip-ivory antialiased selection:bg-vip-gold selection:text-vip-ink">
      <SEOHead
        title="WildScatter: Your VIP Manager on Telegram"
        description="Message your WildScatter VIP manager on Telegram for personal casino bonus offers. 18+ only. Play responsibly."
        canonical="https://wildscatter.com/"
        jsonLd={websiteJsonLd}
      />

      {/* One faint lift of light behind the portrait, so the black has depth without a visible gradient. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(55% 40% at 50% 44%, hsl(var(--vip-charcoal)), transparent)" }}
      />

      <header className="flex w-full justify-center pt-[max(1.25rem,env(safe-area-inset-top))] sm:pt-8">
        <a
          href={affiliateUrl}
          target="_blank"
          rel="sponsored nofollow noopener"
          onClick={() => posthog.capture("casino_affiliate_link_clicked", { location: "home_fast_bonus", casino_name: affiliateName })}
          className={`${pressable} group inline-flex h-11 items-center gap-2 rounded-full pl-5 pr-[calc(1.25rem-0.22em)] text-[11px] font-semibold uppercase tracking-[0.22em] text-vip-gold shadow-[inset_0_0_0_1px_hsl(var(--vip-gold)/0.38)] pointer-hover:bg-vip-gold/10 pointer-hover:shadow-[inset_0_0_0_1px_hsl(var(--vip-gold)/0.7)]`}
        >
          Fast bonus
          <svg
            viewBox="0 0 12 12"
            aria-hidden="true"
            focusable="false"
            className="h-2.5 w-2.5 transition-transform duration-200 ease-out-strong group-pointer-hover:translate-x-px group-pointer-hover:-translate-y-px motion-reduce:transition-none"
          >
            <path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </header>

      <main className="flex w-full flex-1 flex-col items-center justify-center py-10 text-center sm:py-14 lg:pb-24">
        <h1 className="text-[12px] font-medium uppercase leading-none tracking-[0.32em] -mr-[0.32em] text-vip-gold sm:text-[13px]">
          Your VIP manager
        </h1>

        <div className="mt-6 rounded-full p-[7px] shadow-[inset_0_0_0_1px_hsl(var(--vip-gold)/0.28)] sm:mt-8 sm:p-2">
          <div className="relative h-[172px] w-[172px] overflow-hidden rounded-full bg-vip-charcoal shadow-[0_28px_60px_-18px_rgb(0_0_0/0.75)] sm:h-[216px] sm:w-[216px] lg:h-[232px] lg:w-[232px]">
            {/* Placeholder stays underneath, so a slow or missing photo never shows a broken image. */}
            <ProfilePlaceholder />
            {profileImage && (
              <img
                src={profileImage}
                alt="Your VIP manager"
                width={464}
                height={464}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onError={(e) => (e.currentTarget.style.display = "none")}
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
          </div>
        </div>

        <p className="mt-9 -mr-[0.24em] text-[11px] font-medium uppercase leading-none tracking-[0.24em] text-vip-ivory/60 sm:mt-10">
          For bonuses:
        </p>

        <a
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => posthog.capture("telegram_link_clicked", { location: "home_vip" })}
          className={`${pressable} mt-3.5 inline-flex h-[52px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-vip-ivory px-7 text-vip-ink max-[359px]:px-5 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.8)] pointer-hover:bg-white`}
        >
          <TelegramMark className="h-6 w-6 shrink-0 text-[#2AABEE]" />
          <span className="text-[15px] max-[359px]:text-[14px] font-semibold tracking-[-0.01em]">Message me on Telegram</span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </main>

      <footer className="flex flex-wrap items-center justify-center pb-[max(1.25rem,env(safe-area-inset-bottom))] text-[11px] leading-none tracking-[0.02em] text-vip-ivory/50 sm:pb-8">
        18+<Dot />T&amp;Cs apply<Dot />Affiliate link<Dot />
        <a
          href="/responsible-gambling"
          className="inline-flex min-h-11 items-center rounded-sm underline decoration-vip-ivory/25 underline-offset-[3px] transition-colors duration-200 pointer-hover:text-vip-ivory/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-vip-gold"
        >
          Play responsibly
        </a>
      </footer>
    </div>
  );
}
