import { Link } from "react-router-dom";
import navigation from "@/data/reelResourceNavigationDec10.json";

const ServicesGrid = () => (
  <div className="container mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
    <section aria-labelledby="service-resources">
      <h2 id="service-resources" className="font-display text-3xl font-bold">{navigation.heading}</h2>
      <p className="mt-3 text-muted-foreground">{navigation.intro}</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {navigation.resources.map(({ title, description, path }) => (
          <li key={path} className="rounded-2xl border bg-card p-5 sm:p-6">
            <h3 className="font-display text-xl font-bold">
              <Link className="text-primary underline underline-offset-4" to={path}>{title}</Link>
            </h3>
            <p className="mt-2 text-muted-foreground">{description}</p>
          </li>
        ))}
      </ul>
    </section>
    <section aria-labelledby="service-faqs" className="mt-12">
      <h2 id="service-faqs" className="font-display text-3xl font-bold">{navigation.faqHeading}</h2>
      <div className="mt-5 divide-y border-y">
        {navigation.faqs.map(({ title, description, path }) => (
          <div key={path} className="py-4">
            <h3 className="font-display text-lg font-bold">{title}</h3>
            <p className="mt-2"><Link className="text-primary underline underline-offset-4" to={path}>{description}</Link></p>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export default ServicesGrid;
