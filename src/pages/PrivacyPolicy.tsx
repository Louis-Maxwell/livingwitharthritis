import { lazyWithRetry } from "@/lib/chunkRecovery";
import { Suspense } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import PageHero from "@/components/ui/PageHero";
import { Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CONTACT_EMAILS } from "@/config/contact";
import { CHARITY } from "@/config/charity";

const Footer = lazyWithRetry(() => import("@/components/Footer"));

const PrivacyPolicy = () => (
  <>
    <Helmet>
      <title>Privacy Policy | {CHARITY.shortName}</title>
      <meta name="description" content="Read how the Living With Arthritis website handles enquiries, newsletter requests, local help chat, optional cookies and GoFundMe donations." />
      <meta property="og:title" content={`Privacy Policy | ${CHARITY.shortName}`} />
      <meta property="og:description" content="Read how the Living With Arthritis website handles enquiries, newsletter requests, local help chat, optional cookies and GoFundMe donations." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${CHARITY.siteUrl}/privacy`} />
      <meta property="og:locale" content="en_GB" />
      <meta name="robots" content="index, follow" />
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Privacy Policy",
        "description": `Privacy Policy for ${CHARITY.shortName} — website data handling.`,
        "url": `${CHARITY.siteUrl}/privacy`,
        "inLanguage": "en-GB",
        "isPartOf": { "@type": "WebSite", "name": CHARITY.shortName, "url": CHARITY.siteUrl }
      })}</script>
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`Privacy Policy – UK GDPR Data Protection | ${CHARITY.shortName}`} />
      <meta name="twitter:description" content="Read how the Living With Arthritis website handles enquiries, newsletter requests, local help chat, optional cookies and GoFundMe donations." />
      <meta name="twitter:image" content={`${CHARITY.siteUrl}/images/hero-walking-group-1600.webp`} />
        <meta property="og:image" content={`${CHARITY.siteUrl}/images/hero-walking-group-1600.webp`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Privacy Policy | Living With Arthritis" />
        <meta name="twitter:image" content={`${CHARITY.siteUrl}/images/hero-walking-group-1600.webp`} />
    </Helmet>
    <div className="min-h-dvh bg-background">
      <Header />
      <PageHero
        gradient="from-muted/30 via-background to-muted/10"
        pattern="grid"
        badge={
          <Badge className="bg-muted text-muted-foreground border-0 text-xs font-bold px-3 py-1.5">
            <Shield aria-hidden="true" className="w-3 h-3 mr-1.5" /> Last updated: 1 December 2026
          </Badge>
        }
        title="Privacy Policy"
        subtitle="How this website handles enquiries, newsletter requests, local help chat and optional cookies."
      />
      <main id="main-content" className="w-full px-6 md:px-10 lg:px-20 py-10 md:py-16 max-w-5xl mx-auto">
        <div className="prose prose-lg max-w-none space-y-8 text-foreground/80 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">1. Who We Are</h2>
            <p>Living With Arthritis ("we", "us", "our") is committed to protecting your personal data. This policy explains how we collect, use and safeguard information when you use our website and services. We operate in accordance with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">2. Information We Collect</h2>
            <p>We may collect the following types of personal information:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li><strong>Contact details:</strong> Your name, email address and phone number when you choose to contact us. Most forms open a draft in your email app, which you must send yourself. Newsletter requests instead send your email address, opt-in statement and source to FormSubmit.co for delivery to our inbox, with an email-draft fallback.</li>
              <li><strong>Health-related information:</strong> Information you choose to enter in self-help tools or the help chat is processed locally in your browser. Chat messages and optional profile details are held in session storage for that tab, not a website account or server history. Use New chat or Clear to remove chat messages; avoid names, contact details and identifiable health information.</li>
              <li><strong>Usage data:</strong> Information about how you navigate our website, including pages visited, time spent and device information, collected through cookies and similar technologies.</li>
              <li><strong>Donation data:</strong> Donation buttons link to our external GoFundMe campaign. GoFundMe handles the donation and payment details under its own privacy terms. This website does not take card payments.</li>
              <li><strong>Communication records:</strong> Content of messages you send us by email, phone, or (if enabled) chat feedback tools. We do not currently operate a server-side form database on this website.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">3. How We Use Your Information</h2>
            <p>We use your personal data to:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Provide educational guides, self-help tools and local help-chat answers.</li>
              <li>Respond to enquiries you send us.</li>
              <li>Process and acknowledge donations. Gift Aid reclaim will only apply after HMRC Gift Aid registration is live; we will update this policy when that happens.</li>
              <li>Understand website use. Google Analytics loads on each page with cookies off until you choose. Before consent it may send a cookieless measurement only. If you accept analytics, it may then use an analytics cookie. Advertising storage stays off unless you opt in to marketing. Evarist, Searchable Analytics and Microsoft Clarity still load only after analytics consent. Microsoft Clarity records how pages are used, such as clicks, scrolling and page views, to help us fix confusing pages; we have turned its advertising storage off. Optional machine translation is provided by Weglot after you accept cookies; it processes page content and your language choice. Translations are automatic and may contain errors. These providers may process device and usage information; analytics should not be described as guaranteed anonymous.</li>
              <li>Searchable Analytics measures website visits, including traffic referred by AI assistants; it sets no cookies by default and collects no personally identifiable information.</li>
              <li>Comply with legal obligations and protect against fraud.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">4. Legal Basis for Processing</h2>
            <p>We process your data based on one or more of the following grounds:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li><strong>Consent:</strong> Where you have given clear consent for us to process your personal data for a specific purpose.</li>
              <li><strong>Contract:</strong> Where processing is necessary to fulfil a service you have requested (e.g. responding to a donation or enquiry).</li>
              <li><strong>Legitimate interests:</strong> Where we have a genuine reason to use your data and this does not override your rights (e.g. improving our services).</li>
              <li><strong>Legal obligation:</strong> Where we are required to process data by law.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">5. Sharing Your Information</h2>
            <p>We do not sell your personal information to third parties. We may share data with:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Service providers involved in the choices you make on this website, including hosting, FormSubmit email delivery, optional analytics and external GoFundMe donations. Each provider also has its own privacy terms.</li>
              <li>Regulatory or law enforcement bodies where required by law.</li>
              <li>HMRC for Gift Aid processing only once Gift Aid registration is live and a valid declaration exists.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">6. Data Retention</h2>
            <p>We retain personal data only for as long as necessary to fulfil the purposes for which it was collected. Donation records are kept for up to 7 years for financial compliance. Contact enquiries are kept for up to 2 years unless ongoing communication is required.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">7. Your Rights</h2>
            <p>Under UK GDPR, you have the right to:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Access the personal data we hold about you.</li>
              <li>Request correction of inaccurate or incomplete data.</li>
              <li>Request deletion of your data (right to be forgotten).</li>
              <li>Restrict or object to certain processing activities.</li>
              <li>Data portability — receive your data in a structured, machine-readable format.</li>
              <li>Withdraw consent at any time where processing is based on consent.</li>
            </ul>
            <p className="mt-3">To exercise any of these rights, please contact us at <a href={`mailto:${CONTACT_EMAILS.info}`} className="text-foreground hover:underline">{CONTACT_EMAILS.info}</a>.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">8. Security</h2>
            <p>We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure or destruction. All data transmitted through our website is encrypted using industry-standard TLS/SSL protocols.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">9. Children's Privacy</h2>
            <p>Children can read our educational pages without signing up. Do not submit a child's name, contact information, photos or identifiable health details through the website or help chat. If you are under 18, ask a parent, carer or trusted adult for help with an enquiry. We do not offer child accounts, parental-consent verification, face recognition or biometric identity checks. If you believe a child's personal information has been sent to us, contact us about removal.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">10. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">11. Current website processing model</h2>
            <p>
              As of 29 November 2026 this website is a static educational site with no member accounts or website database. Many forms
              hand off to email (mailto) rather than posting personal data to our servers. Analytics
              Google Analytics loads on every page and, before you choose, sends only a cookieless measurement. Evarist, Searchable Analytics and Microsoft Clarity load only after you accept analytics cookies. Donation
              payments are handled on GoFundMe, outside this website. The local help chat uses prepared answers, not a generative AI service, and cannot confirm organisational policies or make commitments. This summary is not a substitute for solicitor-reviewed
              privacy wording; trustees should commission a formal review as processing expands.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mt-8 mb-3">12. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy or our data practices, please contact:</p>
            <p className="mt-2">
              <strong>Living With Arthritis</strong><br />
              Email: <a href={`mailto:${CONTACT_EMAILS.info}`} className="text-foreground hover:underline">{CONTACT_EMAILS.info}</a><br />
              Phone: 07760 512 084
            </p>
            <p className="mt-3">You also have the right to lodge a complaint with the Information Commissioner's Office (ICO) at <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-foreground hover:underline">ico.org.uk</a>.</p>
          </section>
        </div>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  </>
);

export default PrivacyPolicy;
