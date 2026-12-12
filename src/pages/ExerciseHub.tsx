import { Link } from "react-router-dom";
import ApprovedArthritisHub from "@/pages/ApprovedArthritisHub";

const RELATED = [
  ["/exercises/ankle-arthritis-exercises", "Ankle arthritis exercises"],
  ["/exercises/neck-arthritis-exercises", "Neck arthritis exercises"],
  ["/exercises/swimming-for-ankle-arthritis", "Swimming for ankle arthritis"],
  ["/exercises/swimming-for-back-arthritis", "Swimming for back arthritis"],
  ["/exercises/walking-for-back-arthritis", "Walking for back arthritis"],
  ["/exercises/yoga-for-ankle-arthritis", "Yoga for ankle arthritis"],
];

export default function Page() {
  return (
    <>
      <ApprovedArthritisHub path="/exercises" />
      <nav aria-label="More joint exercise guides" className="max-w-3xl mx-auto px-4 pb-12">
        <h2 className="text-xl font-semibold mb-3">Guides for the ankle, back and neck</h2>
        <ul className="list-disc pl-5 space-y-1">
          {RELATED.map(([to, label]) => (
            <li key={to}><Link className="underline" to={to}>{label}</Link></li>
          ))}
        </ul>
      </nav>
    </>
  );
}
