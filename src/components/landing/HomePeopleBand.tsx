import { PEOPLE_PHOTOS } from "./peoplePhotos";

/** Licensed stock photography only. These are models, not members of the charity,
 * so there are no names, quotes or testimonials here. */
export default function HomePeopleBand() {
  return (
    <section aria-labelledby="people-band-heading" className="bg-muted/40 py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h2 id="people-band-heading" className="text-center font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Arthritis touches many lives
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-base text-muted-foreground">
          Whatever your age or joint, practical help starts with understanding what is going on.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
          {PEOPLE_PHOTOS.map((p, i) => (
            <li key={p.src} className="overflow-hidden rounded-xl border-b-4 border-primary bg-card shadow-sm">
              <img src={p.src} alt={p.alt} loading="lazy" decoding="async" width={560} height={373} sizes="(min-width: 768px) 20vw, 50vw"
                className="aspect-[3/2] h-full w-full object-cover" data-index={i} />
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-3xl text-center text-xs text-muted-foreground" data-wg-notranslate="true">
          Stock photographs, not members of Living With Arthritis. Free to use (CC0) via{" "}
          {PEOPLE_PHOTOS.map((p, i) => (
            <span key={p.src}>
              <a href={p.source} target="_blank" rel="noopener noreferrer" className="underline">{p.creator}</a>
              {i < PEOPLE_PHOTOS.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
