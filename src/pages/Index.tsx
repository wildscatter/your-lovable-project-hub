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

function TelegramGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M21.5 3.2 2.9 10.4c-1.3.5-1.3 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.6zM8.6 13l9.3-5.9c.5-.3.9-.1.5.2l-7.9 7.2-.3 3.4L8.6 13z" />
    </svg>
  );
}

export default function Index() {
  return (
    <div className="vp">
      <SEOHead
        title="WildScatter: Chat With Your VIP Manager on Telegram"
        description="Message your WildScatter VIP manager on Telegram for today's bonus codes, or go straight to our featured casino (affiliate link). 18+. Play responsibly."
        canonical="https://wildscatter.com/"
        jsonLd={websiteJsonLd}
      />

      <header className="vp-top">
        <a
          className="vp-fast"
          href={affiliateUrl}
          target="_blank"
          rel="sponsored nofollow noopener"
          onClick={() => posthog.capture("casino_affiliate_link_clicked", { location: "home_fast_bonus", casino_name: affiliateName })}
        >
          Fast bonus
          <span className="sr-only"> at {affiliateName} (opens in a new tab)</span>
        </a>
      </header>

      <main className="vp-main">
        <figure className="vp-photo">
          {profileImage ? (
            <img
              src={profileImage}
              alt="Your VIP manager"
              width={800}
              height={800}
              loading="eager"
              decoding="async"
              {...highPriority}
            />
          ) : (
            <div className="vp-photo-empty" aria-hidden="true" />
          )}
        </figure>

        <div className="vp-text">
          <h1 className="vp-title">
            Your VIP <span className="vp-br">Manager</span>
          </h1>
          <hr className="vp-rule" />
          <p className="vp-for">For bonuses:</p>
          <a
            className="vp-tg"
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => posthog.capture("telegram_link_clicked", { location: "home_vip" })}
          >
            <TelegramGlyph />
            Message me on Telegram
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </main>

      <footer className="vp-foot">
        <span>18+ only</span>
        <span>Fast bonus is an affiliate link</span>
        <a href="/responsible-gambling">Play responsibly</a>
      </footer>
    </div>
  );
}
