import { Link, useLocation } from "react-router-dom";
import {
  Activity, ArrowRight, BatteryMedium, ClipboardCheck, Hand,
  Moon, Route, ShieldAlert, Siren, Stethoscope, TestTube2, Users, Car,
} from "lucide-react";
import spotlight from "@/data/hub-spotlight.json";

type Spot = { heading: string; links: { href: string; title: string; image?: string }[] };
const DATA = spotlight as Record<string, Spot>;
const GUIDE_ICONS = [
  Activity, ShieldAlert, Stethoscope, Route, Users, TestTube2,
  BatteryMedium, ClipboardCheck, Hand, Moon, Siren, Car,
];

/** Related guides for strong hub pages (same destinations as the static HTML). */
const HubSpotlight = () => {
  const { pathname } = useLocation();
  const route = pathname.replace(/\/$/, "") || "/";
  const spot = DATA[route];
  if (!spot) return null;

  if (route === "/blog") {
    return (
      <nav aria-labelledby="hub-spotlight-heading" className="container mx-auto px-4 py-10 sm:py-14">
        <h2 id="hub-spotlight-heading" className="mb-6 text-2xl font-semibold tracking-tight sm:text-3xl">{spot.heading}</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {spot.links.map((link, index) => {
            const unillustratedIndex = spot.links.slice(0, index).filter((item) => !item.image).length;
            const Icon = GUIDE_ICONS[unillustratedIndex] || Activity;
            return (
              <li key={link.href} className="h-full">
                <Link
                  to={link.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:p-6"
                >
                  {link.image ? (
                    <img src={link.image} alt={link.title} width={1200} height={675} loading="lazy" decoding="async" fetchPriority="low" className="mb-5 aspect-video w-full rounded-xl object-cover" />
                  ) : (
                  <div aria-hidden="true" className="relative mb-5 flex h-24 items-center overflow-hidden rounded-xl bg-primary/5 px-5 dark:bg-primary/10">
                    <span className="absolute -right-3 -top-8 h-36 w-36 rounded-full border border-primary/10" />
                    <span className="absolute right-6 top-3 h-20 w-20 rounded-full border border-primary/10" />
                    <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-background shadow-sm">
                      <Icon aria-hidden="true" className="h-8 w-8 text-primary" strokeWidth={1.6} />
                    </span>
                  </div>
                  )}
                  <span className="mb-5 block text-base font-semibold leading-relaxed text-foreground sm:text-lg">{link.title}</span>
                  <span className="mt-auto flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    Read guide<span className="sr-only">: {link.title}</span> <ArrowRight aria-hidden="true" className="h-4 w-4 text-primary" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  return (
    <nav aria-labelledby="hub-spotlight-heading" className="container mx-auto px-4 py-8">
      <h2 id="hub-spotlight-heading" className="text-xl font-semibold mb-4">{spot.heading}</h2>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 text-sm">
        {spot.links.map((link) => (
          <li key={link.href}>
            <Link to={link.href} className="flex min-h-11 items-center text-primary hover:underline">{link.title}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default HubSpotlight;
