import { Link } from "react-router-dom";
import { CHARITY } from "@/config/charity";

/**
 * Organisation-level byline for priority pages. It names who publishes the
 * site and links the reviewer profile; it does not claim that the page has
 * had a new review (each page's own note says whether it has).
 */
export default function PublisherLine() {
  return (
    <p className="text-sm text-muted-foreground" data-publisher-line>
      Published by Living With Arthritis (registered charity {CHARITY.number}), founded by David Williams. Operations Director and clinical reviewer for the site:{" "}
      <Link to="/authors/maxwell" className="underline">Louis Maxwell, HCPC PH128483</Link>. See{" "}
      <Link to="/editorial-standards" className="underline">how we write and check our information</Link>.
    </p>
  );
}
