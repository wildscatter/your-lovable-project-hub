/**
 * Homepage (VIP manager contact page) settings.
 * Edit the values below; nothing else needs to change.
 */
import { telegramUrl } from "@/lib/telegram";

/**
 * Profile photo shown in the circle. Put a square image (at least 480x480) in
 * /public/images and set its path here, e.g. "/images/vip-manager.webp".
 * Leave as null to show the neutral placeholder.
 */
export const profileImage: string | null = null;

/** "FAST BONUS" button target. Replace with your current affiliate link. */
export const affiliateUrl = "https://cybetplay.com/tw4at7jqi";

/** Casino behind affiliateUrl, sent to PostHog with each click. Update it together with the link. */
export const affiliateName = "Cybet";

/** Telegram link: change it in src/lib/telegram.ts (shared by the whole site). */
export { telegramUrl };
