import posthog from "posthog-js";
import SEOHead from "@/components/SEOHead";
import { blogPosts } from "@/data/blogPosts";
import { affiliateName, affiliateUrl, profileImage, telegramUrl } from "@/config/vipPage";

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://wildscatter.com/#org",
      name: "WildScatter",
      url: "https://wildscatter.com/",
      logo: "https://wildscatter.com/wildscatter-icon.png",
      email: "contact@wildscatter.com",
    },
    {
      "@type": "WebSite",
      "@id": "https://wildscatter.com/#website",
      name: "WildScatter",
      url: "https://wildscatter.com/",
      description: "Casino bonus offers from your personal VIP manager on Telegram, plus guides to bonuses and safe casinos.",
      publisher: { "@id": "https://wildscatter.com/#org" },
    },
  ],
};

// React 18.3 warns on camelCase `fetchPriority`; the lowercase attribute passes straight through to the HTML.
const highPriority = { fetchpriority: "high" } as Record<string, string>;

/** "What Is X? The Guide" → "What Is X?"; "Title: subtitle" → "Title". */
const shortTitle = (title: string) => title.match(/^[^:?]*\??/)?.[0].trim() ?? title;

/** Telegram mark: paper plane cut out of a circle. */
function TelegramMark() {
  return (
    <svg className="vl-tg-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
      />
    </svg>
  );
}

export default function Index() {
  return (
    <div className="vl">
      <div className="vl-atmos" aria-hidden="true">
        <span className="vl-warm" />
        <span className="vl-grain" />
      </div>
      <SEOHead
        title="WildScatter: Your VIP Manager on Telegram"
        description="Message the WildScatter VIP manager on Telegram for personal casino bonus codes, plus guides to bonuses and safe casinos. 18+. T&Cs apply. Play responsibly."
        canonical="https://wildscatter.com/"
        jsonLd={websiteJsonLd}
      />

      <header className="vl-top">
        <a
          className="vl-fast"
          href={affiliateUrl}
          target="_blank"
          rel="sponsored nofollow noopener"
          onClick={() => posthog.capture("casino_affiliate_link_clicked", { location: "home_fast_bonus", casino_name: affiliateName })}
        >
          Fast bonus <span className="vl-fast-casino">· {affiliateName}</span>
          <span className="vl-arrow" aria-hidden="true">
            <svg viewBox="0 0 12 12" focusable="false">
              <path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" />
            </svg>
            <svg viewBox="0 0 12 12" focusable="false">
              <path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" />
            </svg>
          </span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </header>

      <main className="vl-main">
        <h1 className="vl-title">
          <span className="vl-title-line" aria-hidden="true" />
          <span className="vl-title-text">Your VIP manager</span>
          <span className="vl-title-line" aria-hidden="true" />
        </h1>

        <div className="vl-portrait">
          <span className="vl-halo" aria-hidden="true" />
          {profileImage ? (
            <img
              src={profileImage}
              alt="Portrait of the WildScatter VIP manager"
              width={800}
              height={1067}
              loading="eager"
              decoding="async"
              {...highPriority}
            />
          ) : (
            <span className="vl-portrait-empty" aria-hidden="true" />
          )}
        </div>

        <p className="vl-lede">I send personal casino bonus codes on Telegram. Free to ask, 18+ only.</p>
        <a
          className="vl-tg"
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => posthog.capture("telegram_link_clicked", { location: "home_vip" })}
        >
          <TelegramMark />
          <span>Message me on Telegram</span>
          <span className="vl-badge" aria-hidden="true">Bonus codes</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </main>

      <footer className="vl-foot">
        <nav className="vl-links" aria-label="Articles">
          {blogPosts.map((post) => (
            <a key={post.slug} href={`/blog/${post.slug}`}>
              {shortTitle(post.title)}
            </a>
          ))}
        </nav>
        <nav className="vl-links" aria-label="Site">
          <a href="/blog">Blog</a>
          <a href="/about">About</a>
          <a href="/support">Support</a>
          <a href="/privacy-policy">Privacy</a>
          <a href="/terms">Terms</a>
        </nav>
        <p className="vl-legal">
          <span>18+</span>
          <span aria-hidden="true">·</span>
          <span>T&amp;Cs apply</span>
          <span aria-hidden="true">·</span>
          <span>Affiliate link</span>
          <span aria-hidden="true">·</span>
          <a href="/responsible-gambling">Play responsibly</a>
        </p>
      </footer>
    </div>
  );
}
