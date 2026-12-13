import SEOHead from "@/components/SEOHead";

const NotFound = () => (
  <main className="flex min-h-screen items-center justify-center bg-background px-4">
    <SEOHead title="Page Not Found | WildScatter" description="This page could not be found." noindex />
    <div className="text-center">
      <h1 className="mb-4 text-4xl font-bold text-foreground">404</h1>
      <p className="mb-6 text-lg text-muted-foreground">This page doesn't exist.</p>
      <a href="/" className="text-primary underline underline-offset-4 hover:text-primary/90">
        Back to the home page
      </a>
    </div>
  </main>
);

export default NotFound;
