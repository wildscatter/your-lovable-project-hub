import SEOHead from "@/components/SEOHead";

const PrivacyPolicy = () => (
  <div className="min-h-screen bg-background">
    <SEOHead
      title="Privacy Policy | WildScatter"
      description="Privacy policy for wildscatter.com: what visit data we collect, how we use analytics and cookies, and how to contact us about it."
      canonical="https://wildscatter.com/privacy-policy"
    />
    <header className="container mx-auto max-w-3xl px-4 pt-8">
      <a href="/" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
        ← WildScatter
      </a>
    </header>
    <main className="py-10 md:py-16">
      <div className="container mx-auto max-w-3xl px-4">
        <h1 className="mb-2 text-3xl font-bold text-foreground md:text-4xl">Privacy Policy</h1>
        <p className="mb-8 text-sm text-muted-foreground">Last updated: December 13, 2026</p>

        <div className="space-y-6 text-sm leading-relaxed text-muted-foreground md:text-base">
          <p>
            <strong className="text-foreground">WildScatter</strong> ("we", "us") runs wildscatter.com. This policy
            explains what information we collect when you visit the site and how we use it.
          </p>

          <h2 className="pt-4 text-xl font-semibold text-foreground">What we collect</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong className="text-foreground">Usage data:</strong> browser type, device, pages visited, time on
              page, referring URL and the buttons you click.
            </li>
            <li>
              <strong className="text-foreground">Session recordings:</strong> we record how pages are used (scrolls,
              clicks) to improve the site. Anything typed into form fields is masked and never recorded.
            </li>
            <li>
              <strong className="text-foreground">Cookies:</strong> small files that let our analytics tell one visit
              from another.
            </li>
          </ul>
          <p>We do not ask for your name, email or any account details on this site.</p>

          <h2 className="pt-4 text-xl font-semibold text-foreground">How we use it</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>To keep the site working and fix technical problems</li>
            <li>To understand which parts of the site people use, so we can improve it</li>
          </ul>

          <h2 className="pt-4 text-xl font-semibold text-foreground">Third-party services</h2>
          <p>
            We use PostHog for analytics and Cloudflare for hosting. They process data only to provide these services
            to us. The Telegram button opens Telegram, which has its own privacy policy.
          </p>

          <h2 className="pt-4 text-xl font-semibold text-foreground">Your rights</h2>
          <p>Depending on where you live, you may ask us to:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Tell you what data we hold about you</li>
            <li>Correct or delete it</li>
          </ul>
          <p>You can also block cookies in your browser settings.</p>

          <h2 className="pt-4 text-xl font-semibold text-foreground">Children</h2>
          <p>This site is not meant for anyone under 18, and we do not knowingly collect data from children.</p>

          <h2 className="pt-4 text-xl font-semibold text-foreground">Changes</h2>
          <p>If we change this policy, we will post the new version here and update the date above.</p>

          <h2 className="pt-4 text-xl font-semibold text-foreground">Contact</h2>
          <p>
            Questions about this policy:{" "}
            <a href="mailto:contact@wildscatter.com" className="font-medium text-primary underline">
              contact@wildscatter.com
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  </div>
);

export default PrivacyPolicy;
