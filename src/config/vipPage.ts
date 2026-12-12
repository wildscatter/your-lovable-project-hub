/**
 * Homepage (VIP manager contact page) settings.
 * Edit the values below; nothing else needs to change.
 */
import { telegramUrl } from "@/lib/telegram";

/**
 * Profile photo shown in the arch. Use a 3:4 portrait (600x800) in /public/images.
 * Leave as null to show the neutral placeholder.
 */
export const profileImage: string | null = "/images/vip-manager.webp";

/** "FAST BONUS" button target. Replace with your current affiliate link. */
export const affiliateUrl = "https://cybetplay.com/tw4at7jqi";

/** Casino behind affiliateUrl, sent to PostHog with each click. Update it together with the link. */
export const affiliateName = "Cybet";

/** Telegram link: change it in src/lib/telegram.ts (shared by the whole site). */
export { telegramUrl };
