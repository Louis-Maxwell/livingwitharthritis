import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

const SITE_URL = "https://livingwitharthritis.org.uk";

/**
 * Homepage <head>: title, description, social cards and the Home breadcrumb.
 * Organization / WebSite JSON-LD is emitted once by <RootOrganizationSchema />.
 */
export default function HomeHead() {
  useEffect(() => {
    // Organization / WebSite JSON-LD is emitted once by
    // <RootOrganizationSchema /> (and the matching static scripts in
    // index.html). A second MedicalOrganization here split the entity
    // and omitted the charity number.
    const breadcrumbId = "ld-home-breadcrumb";
    document.getElementById(breadcrumbId)?.remove();
    const breadcrumbScript = document.createElement("script");
    breadcrumbScript.type = "application/ld+json";
    breadcrumbScript.id = breadcrumbId;
    breadcrumbScript.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL + "/",
        },
      ],
    });
    document.head.appendChild(breadcrumbScript);

    return () => {
      document.getElementById(breadcrumbId)?.remove();
    };
  }, []);

  return (
    <Helmet>
      <title>Arthritis Advice, Exercises & Support | Living With Arthritis</title>
      <meta
        name="description"
        content="Free arthritis advice, exercises, pain and flare help, daily living tips, PIP and benefits guidance and a helpline. Registered charity 1218461."
      />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={SITE_URL + "/"} />
      <meta
        property="og:title"
        content="Arthritis Advice, Exercises & Support | Living With Arthritis"
      />
      <meta
        name="twitter:title"
        content="Arthritis Advice, Exercises & Support | Living With Arthritis"
      />
      <meta
        property="og:description"
        content="Free arthritis advice, exercises, pain and flare help, daily living tips, PIP and benefits guidance and a helpline. Registered charity 1218461."
      />
      <meta
        name="twitter:description"
        content="Free arthritis advice, exercises, pain and flare help, daily living tips, PIP and benefits guidance and a helpline. Registered charity 1218461."
      />
      <meta property="og:image" content={`${SITE_URL}/og/landing-share.png`} />
      <meta property="og:image:secure_url" content={`${SITE_URL}/og/landing-share.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="People walking together — Living With Arthritis free joint-pain support"
      />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@ArthritisOrgHQHQ" />
      <meta name="twitter:creator" content="@ArthritisOrgHQHQ" />
      <meta name="twitter:image" content={`${SITE_URL}/og/landing-share.png`} />
      <meta
        name="twitter:image:alt"
        content="People walking together — Living With Arthritis free joint-pain support"
      />
    </Helmet>
  );
}
