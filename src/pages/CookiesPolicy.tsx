import { lazyWithRetry } from "@/lib/chunkRecovery";
import { Suspense } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import PageHero from "@/components/ui/PageHero";
import { FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CONTACT_EMAILS } from "@/config/contact";

const Footer = lazyWithRetry(() => import("@/components/Footer"));

const CookiesPolicy = () => (
  <>
    <Helmet>
      <title>Cookies Policy | Living With Arthritis</title>
      <meta name="description" content="How Living With Arthritis uses essential, functional, analytics and payment cookies — plus how to manage your cookie preferences." />
      <meta property="og:title" content="Cookies Policy | Living With Arthritis" />
      <meta property="og:description" content="Learn how Living With Arthritis uses cookies to improve your experience. Manage your cookie preferences easily." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://livingwitharthritis.org.uk/cookies" />
      <meta property="og:locale" content="en_GB" />
      <meta name="robots" content="index, follow" />
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Cookies Policy",
        "description": "Cookies Policy for Living With Arthritis explaining how we use cookies and how to manage preferences.",
        "url": "https://livingwitharthritis.org.uk/cookies",
        "inLanguage": "en-GB",
        "isPartOf": { "@type": "WebSite", "name": "Living With Arthritis", "url": "https://livingwitharthritis.org.uk" }
      })}</script>
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Cookies Policy – How We Use Cookies | Living With Arthritis" />
      <meta name="twitter:description" content="Cookies Policy for Living With Arthritis. Learn about essential, functional, analytics and payment cookies we use, why we use them, and how to manage your preferences under UK GDPR." />
      <meta name="twitter:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
        <meta property="og:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Cookies Policy | Living With Arthritis" />
        <meta name="twitter:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
    </Helmet>
    <div className="min-h-dvh bg-background">
      <Header />
      <PageHero
        gradient="from-muted/30 via-background to-muted/10"
        pattern="dots"
        badge={
          <Badge className="bg-muted text-muted-foreground border-0 text-xs font-bold px-3 py-1.5">
            <FileText aria-hidden="true" className="w-3 h-3 mr-1.5" /> Last updated: March 2026
          </Badge>
        }
        title="Cookies Policy"
        subtitle="Learn about the cookies we use, why we use them, and how you can manage your preferences."
      />
      <main id="main-content" className="w-full px-6 md:px-10 lg:px-20 py-10 md:py-16 max-w-5xl mx-auto">
        <div className="prose prose-lg max-w-none space-y-8 text-foreground/80 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">1. What Are Cookies?</h2>
            <p>Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work more efficiently, improve user experience and provide information to site owners. Cookies may be set by the website you are visiting ("first-party cookies") or by third parties whose services appear on the page ("third-party cookies").</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">2. How We Use Cookies</h2>
            <p>Living With Arthritis uses cookies for the following purposes:</p>

            <h3 className="text-lg font-semibold text-foreground mt-5 mb-2">Essential Cookies</h3>
            <p>These cookies are strictly necessary for the website to function. They enable core features such as security, form submissions, user authentication and accessibility. You cannot opt out of these cookies as the website would not work properly without them.</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Session management and authentication tokens</li>
              <li>Security and fraud prevention</li>
              <li>Cookie consent preferences</li>
            </ul>

            <h3 className="text-lg font-semibold text-foreground mt-5 mb-2">Functional Cookies</h3>
            <p>These cookies allow us to remember your preferences and choices (such as your language or region) to provide a more personalised experience. They may also be used to provide services you have requested, such as remembering items in a donation form.</p>

            <h3 className="text-lg font-semibold text-foreground mt-5 mb-2">Analytics Cookies</h3>
            <p>Before you choose, Google Analytics (measurement ID G-ZLLSD3PXZ9) loads with cookies turned off. It can send a cookieless measurement of the page, which does not store an analytics cookie on your device. If you choose Accept All, or turn on analytics in Customise, analytics cookies may then be used. Advertising cookies stay off unless you also opt in to marketing. If you choose Essential Only, measurement stays cookieless. This helps us understand how the site is used. It is not a way for us to identify you.</p>

            <h3 className="text-lg font-semibold text-foreground mt-5 mb-2">Payment Cookies</h3>
            <p>Donations open our GoFundMe campaign in a new tab. GoFundMe may set its own cookies on that site. We do not take card payments on this website.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">3. Third-Party Cookies</h2>
            <p>Some cookies on our site are set by third-party services that appear on our pages. We do not control these cookies. The third parties we work with include:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
                            <li><strong>Weglot:</strong> Provides optional machine translation of our pages. It loads only if you accept cookies. It sends page content to Weglot's servers to translate it and stores your chosen language in your browser. Translations are automatic and may contain errors.</li>
                            <li><strong>Fonts:</strong> Our typeface is self-hosted on this website, so no font files are loaded from Google or any other third party.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">4. Managing Your Cookie Preferences</h2>
            <p>You can control and manage cookies in several ways:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li><strong>Browser settings:</strong> Most browsers allow you to refuse or delete cookies through their settings. Please note that blocking all cookies may affect the functionality of our website.</li>
              <li><strong>Cookie consent banner:</strong> When you first visit our website, you can accept or decline non-essential cookies through our consent banner.</li>
            </ul>
            <p className="mt-3">For more information about managing cookies in your browser, visit <a href="https://www.aboutcookies.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">aboutcookies.org</a>.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">5. How Long Do Cookies Last?</h2>
            <p>Cookies can be either "session" or "persistent":</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong>Session cookies:</strong> Deleted automatically when you close your browser.</li>
              <li><strong>Persistent cookies:</strong> Remain on your device for a set period or until you delete them. Our persistent cookies typically last between 30 days and 12 months.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">6. Updates to This Policy</h2>
            <p>We may update this Cookies Policy from time to time to reflect changes in technology or legislation. Any updates will be published on this page with a revised date.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">7. Contact Us</h2>
            <p>If you have questions about our use of cookies, please contact us:</p>
            <p className="mt-2">
              Email: <a href={`mailto:${CONTACT_EMAILS.info}`} className="text-primary hover:underline">{CONTACT_EMAILS.info}</a><br />
              Phone: 07760 512 084
            </p>
            <p className="mt-3">For more information about your data rights, see our <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>.</p>
          </section>
        </div>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  </>
);

export default CookiesPolicy;
