import posthog from "posthog-js";
import { Send } from "lucide-react";
import { affiliateName, affiliateUrl, profileImage, telegramUrl } from "@/config/vipPage";

type Props = {
  /** Sent with every click so PostHog can tell the placements apart, e.g. "blog_inline". */
  location: string;
};

/**
 * The homepage's two actions (Telegram + fast bonus) as a card for content pages,
 * in the homepage's story colours so the funnel looks like one site.
 */
export default function TelegramBonusBox({ location }: Props) {
  return (
    <aside
      aria-label="Get bonus codes on Telegram"
      className="not-prose my-10 overflow-hidden rounded-2xl bg-gradient-to-br from-[#5b2be0] via-[#c13584] to-[#f56040] p-[1px] shadow-[0_24px_48px_-24px_rgba(193,53,132,.7)]"
    >
      <div className="flex flex-col items-center gap-4 rounded-[15px] bg-[#1a0f24]/80 px-5 py-6 text-center sm:flex-row sm:text-left">
        {profileImage && (
          <img
            src={profileImage}
            alt=""
            width={64}
            height={64}
            loading="lazy"
            decoding="async"
            className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-white ring-offset-2 ring-offset-[#c13584]"
          />
        )}
        <div className="flex-1">
          <p className="text-base font-medium text-white">Want a code for this?</p>
          <p className="mt-1 text-sm text-white/75">
            Message our VIP manager on Telegram for current bonus codes. Free to ask. 18+ only.
          </p>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto">
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => posthog.capture("telegram_link_clicked", { location })}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-5 font-medium text-[#1a1020] transition active:scale-[.98]"
          >
            <Send className="h-5 w-5 text-[#229ed9]" aria-hidden="true" />
            Message on Telegram
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={affiliateUrl}
            target="_blank"
            rel="sponsored nofollow noopener"
            onClick={() =>
              posthog.capture("casino_affiliate_link_clicked", { location, casino_name: affiliateName })
            }
            className="inline-flex min-h-[44px] items-center justify-center rounded-full px-5 text-sm text-white/90 ring-1 ring-white/50 transition hover:bg-white/10 active:scale-[.98]"
          >
            Fast bonus at {affiliateName}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
      <p className="bg-[#1a0f24] px-5 py-2 text-center text-[11px] text-white/60">
        18+ · T&amp;Cs apply · Affiliate link ·{" "}
        <a href="/responsible-gambling" className="underline underline-offset-2">
          Play responsibly
        </a>
      </p>
    </aside>
  );
}

/** Mobile-only bottom bar with the same two actions; hidden from sm up, where the inline box is enough. */
export function MobileCTABar({ location }: Props) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/10 bg-[#120e1b]/95 px-3 pt-2 pb-[max(8px,env(safe-area-inset-bottom))] backdrop-blur sm:hidden">
      <a
        href={telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => posthog.capture("telegram_link_clicked", { location })}
        className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-white font-medium text-[#1a1020] active:scale-[.98]"
      >
        <Send className="h-5 w-5 text-[#229ed9]" aria-hidden="true" />
        Bonus codes on Telegram
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <a
        href={affiliateUrl}
        target="_blank"
        rel="sponsored nofollow noopener"
        onClick={() => posthog.capture("casino_affiliate_link_clicked", { location, casino_name: affiliateName })}
        className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-br from-[#c13584] to-[#f56040] px-4 text-sm font-medium text-white active:scale-[.98]"
      >
        Fast bonus
        <span className="sr-only"> at {affiliateName} (opens in a new tab)</span>
      </a>
    </div>
  );
}
