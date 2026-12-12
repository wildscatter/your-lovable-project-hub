import { useState } from "react";
import posthog from "posthog-js";
import SEOHead from "@/components/SEOHead";
import { affiliateName, affiliateUrl, avatarImage, postImage, telegramUrl, username } from "@/config/vipPage";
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

const icon = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

const HeartIcon = ({ filled }: { filled: boolean }) => (
  <svg {...icon} fill={filled ? "currentColor" : "none"}>
    <path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.9 4 7.4 4c2 0 3.6 1.1 4.6 2.7C13 5.1 14.6 4 16.6 4c3.5 0 5.8 3.6 4.6 7.1-1.7 4.8-9.2 9.4-9.2 9.4z" />
  </svg>
);

const CommentIcon = () => (
  <svg {...icon}>
    <path d="M20.6 16.7A9 9 0 1 0 17 20.3l3.9 1.1z" />
  </svg>
);

const ShareIcon = () => (
  <svg {...icon}>
    <path d="M21.5 2.5 10.3 13.7M21.5 2.5l-7 19-4.2-7.8-7.8-4.2z" />
  </svg>
);

const DotsIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <circle cx="5" cy="12" r="1.6" />
    <circle cx="12" cy="12" r="1.6" />
    <circle cx="19" cy="12" r="1.6" />
  </svg>
);

const TelegramGlyph = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M21.5 3.2 2.9 10.4c-1.3.5-1.3 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.6zM8.6 13l9.3-5.9c.5-.3.9-.1.5.2l-7.9 7.2-.3 3.4L8.6 13z" />
  </svg>
);

/* Our own mark for the account (a gold seal with a check), not any platform's verification badge. */
const SealIcon = () => (
  <svg className="ip-seal" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      fill="#c9a45c"
      d="M12 1.8l2.4 1.8 3-.2 1 2.8 2.6 1.6-.7 2.9 1.2 2.7-2.3 1.9-.3 3-2.9.6-1.6 2.5-2.8-1-2.8 1-1.6-2.5-2.9-.6-.3-3L1.8 13l1.2-2.7-.7-2.9 2.6-1.6 1-2.8 3 .2z"
    />
    <path d="M8 12.3l2.7 2.6L16.2 9.4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const trackTelegram = (location: string) => () => posthog.capture("telegram_link_clicked", { location });

export default function Index() {
  const [liked, setLiked] = useState(false);
  const [shared, setShared] = useState(false);

  const share = async () => {
    const url = "https://wildscatter.com/";
    try {
      if (navigator.share) {
        await navigator.share({ title: "Your VIP manager", url });
      } else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        window.setTimeout(() => setShared(false), 1800);
      }
      posthog.capture("home_post_shared");
    } catch {
      /* share sheet closed */
    }
  };

  return (
    <div className="ip">
      <SEOHead
        title="WildScatter: Chat With Your VIP Manager on Telegram"
        description="Message your WildScatter VIP manager on Telegram for exclusive bonus codes, or open our featured casino bonus (affiliate link). 18+. Play responsibly."
        canonical="https://wildscatter.com/"
        jsonLd={websiteJsonLd}
      />

      <main className="ip-feed">
        <article className="ip-post" aria-labelledby="ip-caption">
          <header className="ip-head">
            <span className="ip-avatar">
              {avatarImage && <img src={avatarImage} alt="" width={160} height={160} />}
            </span>
            <span className="ip-name">
              {username}
              <SealIcon />
            </span>
            <a
              className="ip-fast"
              href={affiliateUrl}
              target="_blank"
              rel="sponsored nofollow noopener"
              onClick={() => posthog.capture("casino_affiliate_link_clicked", { location: "home_fast_bonus", casino_name: affiliateName })}
            >
              Fast bonus
              <span className="sr-only"> at {affiliateName} (opens in a new tab)</span>
            </a>
            <details className="ip-more">
              <summary aria-label="More options">
                <DotsIcon />
              </summary>
              <div className="ip-menu">
                <a href="/responsible-gambling">Responsible gambling</a>
                <a href="/terms">Terms</a>
              </div>
            </details>
          </header>

          <div className="ip-photo">
            {postImage ? (
              <img
                src={postImage}
                alt="Your VIP manager"
                width={640}
                height={800}
                loading="eager"
                decoding="async"
                onDoubleClick={() => setLiked(true)}
                {...highPriority}
              />
            ) : (
              <div className="ip-photo-empty" aria-hidden="true" />
            )}
          </div>

          <div className="ip-actions">
            <button
              type="button"
              className={liked ? "ip-act is-liked" : "ip-act"}
              aria-pressed={liked}
              aria-label="Like"
              onClick={() => setLiked((v) => !v)}
            >
              <HeartIcon filled={liked} />
            </button>
            <a
              className="ip-act"
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message on Telegram (opens in a new tab)"
              onClick={trackTelegram("home_post_comment")}
            >
              <CommentIcon />
            </a>
            <button type="button" className="ip-act" aria-label="Share" onClick={share}>
              <ShareIcon />
            </button>
            <span className="ip-copied" role="status">
              {shared ? "Link copied" : ""}
            </span>
          </div>

          <div className="ip-caption">
            <h1 id="ip-caption">
              <span className="ip-cap-user">{username}</span> YOUR VIP MANAGER ✨
            </h1>
            <p>Looking for exclusive bonuses?</p>
            <p className="ip-for">FOR BONUSES:</p>
            <a
              className="ip-tg"
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackTelegram("home_vip")}
            >
              <TelegramGlyph />
              Message me on Telegram
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </article>

        <footer className="ip-foot">
          18+ only · Fast bonus is an affiliate link and we may earn a commission ·{" "}
          <a href="/responsible-gambling">Play responsibly</a>
        </footer>
      </main>
    </div>
  );
}
