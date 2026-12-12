/**
 * Homepage (VIP manager contact page) settings.
 * Edit the values below; nothing else needs to change.
 */
import { telegramUrl } from "@/lib/telegram";

/** Small round avatar in the post header. Square image (160x160 or larger) in /public/images. null shows a placeholder. */
export const avatarImage: string | null = "/images/vip-avatar.webp";

/** The main post photo. Portrait 4:5 (e.g. 1080x1350, at least 640x800) in /public/images. null shows a placeholder. */
export const postImage: string | null = "/images/vip-post.webp";

/** Name shown in the post header and caption. */
export const username = "vip.manager";

/** "FAST BONUS" button target. Replace with your current affiliate link. */
export const affiliateUrl = "https://cybetplay.com/tw4at7jqi";

/** Casino behind affiliateUrl, sent to PostHog with each click. Update it together with the link. */
export const affiliateName = "Cybet";

/** Telegram link: change it in src/lib/telegram.ts (shared by the whole site). */
export { telegramUrl };
