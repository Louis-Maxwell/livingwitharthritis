import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/ui/PageHero";
import InternalLinks from "@/components/InternalLinks";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Shield, Users, FileText, MapPin, Mail, Phone,
  Scale, BookOpen, CheckCircle, Building2, Gavel, Heart
} from "lucide-react";
import { Link } from "react-router-dom";
import { CONTACT_EMAILS } from "@/config/contact";
import CharityRegBadge from "@/components/CharityRegBadge";
import { buildCharitySchema, injectJsonLd } from "@/lib/jsonLd";
import { CHARITY } from "@/config/charity";

const governancePolicies = [
  { title: "Privacy and data", desc: "Read how information submitted through the website is handled.", href: "/privacy" },
  { title: "Safeguarding", desc: "Read the published safeguarding information and how to raise a concern.", href: "/safeguarding" },
  { title: "Complaints", desc: "Read how to contact the charity with a complaint.", href: "/complaints" },
  { title: "Accessibility", desc: "Read the accessibility statement and how to report a barrier.", href: "/accessibility" },
];

const Governance = () => {
  useEffect(() => injectJsonLd("ld-charity-governance", buildCharitySchema()), []);

  return (
    <>
      <Helmet>
        <title>Governance {'&'} Constitution | {CHARITY.shortName} Charity</title>
        <meta name="description" content={`Our charity governance structure, board of trustees, constitution, and policies. Regulated by the ${CHARITY.regulator}.`} />
        <meta name="keywords" content="charity governance, trustees, constitution, charity commission, registered charity UK, arthritis charity governance" />
        <meta property="og:title" content={`Governance & Constitution | ${CHARITY.shortName}`} />
        <meta property="og:description" content="Full transparency on our charity governance, trustees, and constitution." />
        <meta property="og:locale" content="en_GB" />
        <meta name="geo.region" content="GB" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Governance & Constitution",
          url: `${CHARITY.siteUrl}/governance`,
          isPartOf: { "@id": `${CHARITY.siteUrl}/#website` },
          about: {
            "@id": `${CHARITY.siteUrl}/#organization`,
            "@type": "NGO",
            name: CHARITY.legalName,
            
            identifier: {
              "@type": "PropertyValue",
              propertyID: "GB-CHC",
              value: CHARITY.number,
              url: CHARITY.registerUrl,
            },
            areaServed: { "@type": "Country", name: "United Kingdom" },
          }
        })}</script>
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`Governance & Constitution | ${CHARITY.shortName} Charity`} />
      <meta name="twitter:description" content={`Our charity governance structure, board of trustees, constitution, and policies. Regulated by the ${CHARITY.regulator}.`} />
      <meta name="twitter:image" content={`${CHARITY.siteUrl}/images/hero-walking-group-1600.webp`} />
        <meta property="og:image" content={`${CHARITY.siteUrl}/images/hero-walking-group-1600.webp`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Governance | Living With Arthritis" />
        <meta name="twitter:image" content={`${CHARITY.siteUrl}/images/hero-walking-group-1600.webp`} />
    </Helmet>

      <Header />

      <PageHero
        badge={
          <div className="flex items-center gap-3 flex-wrap">
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
              <Shield className="w-3.5 h-3.5 mr-1.5" /> Charity Governance
            </Badge>
          </div>
        }
        title={<>Our <span className="text-primary">Governance</span> &amp; Constitution</>}
        subtitle="Check our official charity record, find published policies and contact us about governance. Registered with the Charity Commission for England and Wales."
      />

      <main id="main-content">
        {/* Registered Details */}
        <section className="py-14 lg:py-20 bg-muted/20">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <div className="mb-8">
              <CharityRegBadge variant="card" />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border border-border/40">
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="text-lg font-bold text-foreground">Registered Details</h2>
                  </div>
                  <dl className="space-y-3 text-sm">
                    <div>
                      <dt className="font-semibold text-foreground">Charity Name</dt>
                      <dd className="text-muted-foreground">{CHARITY.legalName}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-foreground">Structure</dt>
                      <dd className="text-muted-foreground">{CHARITY.type}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-foreground">Date of Registration</dt>
                      <dd className="text-muted-foreground">15 June {CHARITY.foundedYear}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-foreground">Regulator</dt>
                      <dd className="text-muted-foreground">{CHARITY.regulator}</dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>

              <Card className="border border-border/40">
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="text-lg font-bold text-foreground">Contact</h2>
                  </div>
                  <div className="space-y-2.5">
                    <a href={`mailto:${CONTACT_EMAILS.info}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                      <Mail className="w-4 h-4" /> {CONTACT_EMAILS.info}
                    </a>
                    <a href="tel:07760512084" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                      <Phone className="w-4 h-4" /> 07760 512 084
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Constitution Download */}
        <section className="py-14 lg:py-20">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <Card className="border border-primary/20 bg-gradient-to-br from-primary/5 to-background">
              <CardContent className="p-6 md:p-10 flex flex-col md:flex-row items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <FileText className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-xl font-bold text-foreground mb-2">Our Governing Document</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                    Use the Charity Commission register to check the charity's legal record. Contact us if you need a copy of the adopted governing document. This page does not generate or substitute a constitution.
                  </p>
                </div>
                <a href={CHARITY.registerUrl} target="_blank" rel="noopener noreferrer" className="rounded-full px-6 py-3 font-semibold border border-border text-foreground">View official register</a>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Charitable Objects */}
        <section className="py-14 lg:py-20 bg-muted/20">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Gavel className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">Charitable Objects</h2>
                <p className="text-sm text-muted-foreground">A plain-language summary of our focus, not a reproduction of the legal governing document</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { title: "Relief of Suffering", desc: "To relieve the suffering of people affected by arthritis and related musculoskeletal conditions through the provision of information, education, and support services." },
                { title: "Advancement of Education", desc: "To advance the education of the general public about arthritis, its causes, prevention, treatment, and management through evidence-based resources." },
                { title: "Promotion of Research", desc: "To promote research into the causes, treatment, and management of arthritis and to publish the useful results thereof for public benefit." },
              ].map((obj, i) => (
                <motion.div
                  key={obj.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Card className="border border-border/40">
                    <CardContent className="p-5 flex items-start gap-4">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <h3 className="font-semibold text-foreground text-sm mb-1">{obj.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{obj.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Board of Trustees with full bios */}
        <section className="py-14 lg:py-20">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">Board of Trustees</h2>
                <p className="text-sm text-muted-foreground">For the current trustee record, check the Charity Commission register.</p>
              </div>
            </div>

            <div className="border border-dashed border-border rounded-lg p-6 bg-muted/30 text-center">
              <p className="text-muted-foreground text-sm">
                Use the official register for trustee details. Contact the charity with governance questions; we do not present an unverified meeting schedule or trustee biography here.
              </p>
            </div>
          </div>
        </section>

        {/* Governance Policies */}
        <section className="py-14 lg:py-20">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Scale className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">Governance Policies</h2>
                <p className="text-sm text-muted-foreground">Links to the information currently published on this website</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {governancePolicies.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className="border border-border/40 h-full">
                    <CardContent className="p-5">
                      <h3 className="font-semibold text-foreground text-sm mb-1.5 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0" /> {p.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                      <Link to={p.href} className="inline-block mt-3 text-sm underline text-foreground">Read the page</Link>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-14 lg:py-20 bg-muted/20">
          <div className="container mx-auto px-6 md:px-10 max-w-2xl text-center">
            <Heart className="w-8 h-8 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-3">Questions About Our Governance?</h2>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed max-w-md mx-auto">
              We welcome enquiries about how we operate. Contact the charity or view the pages below.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/trust">
                <Button variant="outline" className="rounded-full px-6 h-10 text-sm font-medium">
                  <Shield className="w-4 h-4 mr-2" /> Trust &amp; Credibility
                </Button>
              </Link>
              <Link to="/impact">
                <Button variant="outline" className="rounded-full px-6 h-10 text-sm font-medium">
                  <Heart className="w-4 h-4 mr-2" /> Our Impact
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <InternalLinks />
      <Footer />
    </>
  );
};

export default Governance;
