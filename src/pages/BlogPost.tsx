import { Fragment, type MouseEvent } from "react";
import { useParams, Link } from "react-router-dom";
import posthog from "posthog-js";
import { ArrowLeft, CalendarDays, User } from "lucide-react";
import Header from "@/components/casino/Header";
import Footer from "@/components/casino/Footer";
import { blogPosts, EDITORIAL_TEAM } from "@/data/blogPosts";
import NotFound from "./NotFound";
import SEOHead, { DEFAULT_OG_IMAGE } from "@/components/SEOHead";
import TelegramBonusBox, { MobileCTABar } from "@/components/casino/TelegramBonusBox";

/** "intro … ## A … ## B …" → ["intro … ## A …", "## B …"]; one part if there is no second heading. */
const splitAfterFirstSection = (content: string): string[] => {
  const headings = [...content.matchAll(/^## /gm)];
  if (headings.length < 2) return [content];
  const at = headings[1].index ?? content.length;
  return [content.slice(0, at), content.slice(at)];
};

const linkify = (text: string) =>
  text.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_match, label: string, href: string) => {
      const url = new URL(href, "https://wildscatter.com");
      if (!["https:", "http:"].includes(url.protocol)) return label;
      const external = url.origin !== "https://wildscatter.com";
      const attributes = external ? ' target="_blank" rel="sponsored nofollow noopener"' : "";
      const safeHref = href.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
      return `<a href="${safeHref}"${attributes} class="text-primary font-semibold hover:underline">${label}</a>`;
    }
  );

const boldify = (text: string) =>
  linkify(text.replace(/\*\*(.+?)\*\*/g, '<strong class="text-foreground font-semibold">$1</strong>'));

const renderMarkdown = (content: string) => {
  return content
    .trim()
    .split("\n\n")
    .map((block) => {
      const trimmed = block.trim();
      if (trimmed.startsWith("### ")) {
        // "### Heading\nparagraph": only the first line is the heading.
        const [heading, ...rest] = trimmed.split("\n");
        const h3 = `<h3 class="text-lg sm:text-xl font-bold text-foreground mt-6 sm:mt-8 mb-3">${heading.slice(4)}</h3>`;
        const body = rest.join(" ").trim();
        return body ? `${h3}<p class="text-sm sm:text-base text-muted-foreground leading-relaxed my-4">${boldify(body)}</p>` : h3;
      }
      if (trimmed.startsWith("## "))
        return `<h2 class="text-xl sm:text-2xl font-bold text-primary mt-8 sm:mt-10 mb-4">${trimmed.slice(3)}</h2>`;
      if (trimmed.startsWith("- ") || trimmed.startsWith("1. ")) {
        const items = trimmed.split("\n").map((line) => {
          const text = line.replace(/^(?:-|\d+[.)])\s*/, "");
          return `<li class="text-muted-foreground leading-relaxed">${boldify(text)}</li>`;
        });
        const tag = trimmed.startsWith("1.") ? "ol" : "ul";
        const cls = tag === "ol" ? "list-decimal" : "list-disc";
        return `<${tag} class="${cls} pl-5 sm:pl-6 my-4 space-y-2">${items.join("")}</${tag}>`;
      }
      return `<p class="text-sm sm:text-base text-muted-foreground leading-relaxed my-4">${boldify(trimmed)}</p>`;
    })
    .join("");
};

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) return <NotFound />;

  const url = `https://wildscatter.com/blog/${post.slug}`;
  const updated = post.updated ?? post.date;
  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.metaDescription || post.excerpt,
        mainEntityOfPage: url,
        image: [DEFAULT_OG_IMAGE],
        author:
          !post.author || post.author === EDITORIAL_TEAM
            ? { "@type": "Organization", name: EDITORIAL_TEAM, url: "https://wildscatter.com/about" }
            : { "@type": "Person", name: post.author },
        datePublished: `${post.date}T00:00:00Z`,
        dateModified: `${updated}T00:00:00Z`,
        publisher: {
          "@type": "Organization",
          "@id": "https://wildscatter.com/#org",
          name: "WildScatter",
          url: "https://wildscatter.com/",
          logo: { "@type": "ImageObject", url: "https://wildscatter.com/wildscatter-icon.png" },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://wildscatter.com/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://wildscatter.com/blog" },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  // Partner links come from the post's markdown, so track them with one delegated handler.
  const trackPartnerClick = (event: MouseEvent<HTMLDivElement>) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[rel~="sponsored"]');
    if (link) {
      posthog.capture("casino_affiliate_link_clicked", {
        location: "blog_post",
        post_slug: post.slug,
        casino_host: new URL(link.href).hostname,
      });
    }
  };

  // Split after the first section so the Telegram/bonus box sits where a reader decides to stay or leave.
  const contentParts = splitAfterFirstSection(post.content);

  return (
    <div className="min-h-screen bg-background pb-20 sm:pb-0">
      <SEOHead
        title={post.seoTitle ?? `${post.title} | WildScatter`}
        description={post.metaDescription || post.excerpt}
        canonical={url}
        type="article"
        jsonLd={articleJsonLd}
      />
      <Header />
      <main className="container mx-auto px-4 py-8 sm:py-12 md:py-20">
        <article className="max-w-3xl mx-auto">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-primary font-semibold mb-6 sm:mb-8 hover:underline min-h-[44px] py-2"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mb-3 sm:mb-4 leading-snug">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-sm text-muted-foreground mb-8 sm:mb-10">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-US", {
                  timeZone: "UTC",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </span>
            {post.author && (
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4" />
                {post.author}
              </span>
            )}
          </div>

          <p className="-mt-4 mb-8 rounded-lg border border-border bg-card px-4 py-3 text-xs sm:text-sm text-muted-foreground">
            {updated !== post.date && <>Last updated <time dateTime={updated}>{updated}</time>. </>}
            We may earn a commission if you sign up through partner links on this page. This doesn't change what we write. 18+. T&amp;Cs apply.{" "}
            <a href="/responsible-gambling" className="text-primary hover:underline">Play responsibly</a>.
          </p>

          {contentParts.map((part, index) => (
            <Fragment key={index}>
              {index === 1 && <TelegramBonusBox location="blog_inline" />}
              <div
                className="prose-dark"
                onClick={trackPartnerClick}
                dangerouslySetInnerHTML={{ __html: renderMarkdown(part) }}
              />
            </Fragment>
          ))}
          <TelegramBonusBox location="blog_end" />

          {/* Author Bio */}
          {post.author && post.authorBio && (
            <div className="mt-10 sm:mt-12 rounded-xl border border-border bg-card p-5 sm:p-6 flex items-start gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <User className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground mb-1">About {post.author}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{post.authorBio}</p>
              </div>
            </div>
          )}

          <nav aria-label="More guides" className="mt-10 sm:mt-12">
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-4">More guides</h2>
            <ul className="space-y-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <a href={`/blog/${p.slug}`} className="text-primary font-semibold hover:underline">{p.title}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-border">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:underline min-h-[44px] py-2"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Link>
          </div>
        </article>
      </main>
      <Footer />
      <MobileCTABar location="blog_sticky" />
    </div>
  );
};

export default BlogPost;
