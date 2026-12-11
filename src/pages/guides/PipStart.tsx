import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { sanitizeHtml } from "@/utils/sanitizeHtml";
import { PIP_START_PATH, PIP_START_TITLE, PIP_START_DESCRIPTION, PIP_START_HTML } from "@/data/benefitsGuides/pipStartContent";
import "./PipStart.css";

export default function PipStart() {
  return <>
    <Helmet>
      <title>{PIP_START_TITLE} | Living With Arthritis</title>
      <meta name="description" content={PIP_START_DESCRIPTION} />
      <link rel="canonical" href={`https://livingwitharthritis.org.uk${PIP_START_PATH}`} />
    </Helmet>
    <Header />
    <main id="main-content" className="pip-start" dangerouslySetInnerHTML={{ __html: sanitizeHtml(PIP_START_HTML) }} />
    <Footer />
  </>;
}
