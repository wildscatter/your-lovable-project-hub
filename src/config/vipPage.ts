/**
 * Homepage (VIP manager contact page) settings.
 * Edit the values below; nothing else needs to change.
 */
import { telegramUrl } from "@/lib/telegram";

/**
 * Round profile photo. Put a square photo (800x800 or larger, face centred) in /public/images
 * and set its path here. null shows a neutral placeholder.
 */
export const profileImage: string | null = "/images/vip-manager-2.webp";

/** "FAST BONUS" button target. Replace with your current affiliate link. */
export const affiliateUrl = "https://cybetplay.com/tvhhirv4o";

/** Casino behind affiliateUrl, sent to PostHog with each click. Update it together with the link. */
export const affiliateName = "Cybet";

/** Telegram link: change it in src/lib/telegram.ts (shared by the whole site). */
export { telegramUrl };
