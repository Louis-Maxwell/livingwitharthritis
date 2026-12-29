import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

// Batch D (26 Dec 2026): exercise articles convert well in search, but
// several sat with no inbound in-content links. These guards keep the
// reciprocal exercise cluster and the visible Quick Answer parity
// (visible block copied verbatim from each post's direct_answer).
const CLUSTER: Record<string, string[]> = {
  "knee-arthritis-exercises-what-to-do-and-avoid": [
    "best-exercises-osteoarthritis-knee-pain-home",
    "best-low-impact-exercises-for-arthritis",
    "arthritis-exercise-programme",
  ],
  "best-low-impact-exercises-for-arthritis": [
    "knee-arthritis-exercises-what-to-do-and-avoid",
    "walking-with-arthritis",
    "arthritis-exercise-for-beginners",
  ],
  "safe-arthritis-exercises-at-home": [
    "arthritis-exercise-for-beginners",
    "bed-exercises-for-arthritis-pain-and-limited-mobility",
    "virtual-physiotherapy-for-arthritis-how-it-works",
  ],
  "walking-with-arthritis": [
    "best-walking-shoes-arthritis-uk",
    "best-low-impact-exercises-for-arthritis",
    "what-to-do-after-exercise-arthritis-pain-flares",
  ],
  "arthritis-exercise-programme": [
    "knee-arthritis-exercises-what-to-do-and-avoid",
    "best-low-impact-exercises-for-arthritis",
    "what-to-do-after-exercise-arthritis-pain-flares",
  ],
  "what-to-do-after-exercise-arthritis-pain-flares": [
    "arthritis-exercise-programme",
    "walking-with-arthritis",
    "safe-arthritis-exercises-at-home",
  ],
  "virtual-physiotherapy-for-arthritis-how-it-works": [
    "safe-arthritis-exercises-at-home",
    "arthritis-exercise-for-beginners",
    "knee-arthritis-exercises-what-to-do-and-avoid",
  ],
  "arthritis-exercise-for-beginners": [
    "safe-arthritis-exercises-at-home",
    "best-low-impact-exercises-for-arthritis",
    "arthritis-exercise-programme",
  ],
  "bed-exercises-for-arthritis-pain-and-limited-mobility": [
    "safe-arthritis-exercises-at-home",
    "arthritis-exercise-for-beginners",
    "best-low-impact-exercises-for-arthritis",
  ],
  "best-exercises-osteoarthritis-knee-pain-home": [
    "knee-arthritis-exercises-what-to-do-and-avoid",
    "arthritis-exercise-programme",
    "best-low-impact-exercises-for-arthritis",
  ],
  "best-walking-shoes-arthritis-uk": [
    "walking-with-arthritis",
    "best-low-impact-exercises-for-arthritis",
    "what-to-do-after-exercise-arthritis-pain-flares",
  ],
  "lwa-archive-best-exercise-for-rheumatoid-arthritis": [
    "best-low-impact-exercises-for-arthritis",
    "lwa-archive-pilates-for-arthritis",
    "walking-with-arthritis",
  ],
  "lwa-archive-pilates-for-arthritis": [
    "best-low-impact-exercises-for-arthritis",
    "arthritis-exercise-for-beginners",
    "lwa-archive-best-exercise-for-rheumatoid-arthritis",
  ],
};

const QUICK_ANSWER_PARITY = [
  "arthritis-exercise-for-beginners",
  "best-exercises-osteoarthritis-knee-pain-home",
  "tai-chi-for-arthritis-uk",
  "best-walking-shoes-arthritis-uk",
  "hydrotherapy-pools-uk",
  "static-bike-frail-osteoarthritis-uk",
];

function post(slug: string) {
  return JSON.parse(
    readFileSync(resolve(`src/content/blog/posts/${slug}.json`), "utf8"),
  );
}

describe("exercise cluster internal links (Batch D)", () => {
  it("cluster articles link to their peers and the exercise hub", () => {
    for (const [slug, peers] of Object.entries(CLUSTER)) {
      const { content, is_published } = post(slug);
      expect(is_published, slug).not.toBe(false);
      for (const peer of peers) {
        expect(content, `${slug} -> ${peer}`).toContain(`href="/blog/${peer}"`);
        expect(post(peer).is_published, peer).not.toBe(false);
      }
      expect(content, `${slug} -> hub`).toContain('href="/exercises"');
    }
  });

  it("visible Quick Answer matches direct_answer verbatim (40-55 words)", () => {
    for (const slug of QUICK_ANSWER_PARITY) {
      const { content, direct_answer } = post(slug);
      const words = direct_answer.trim().split(/\s+/).length;
      expect(words, slug).toBeGreaterThanOrEqual(40);
      expect(words, slug).toBeLessThanOrEqual(55);
      expect(content, slug).toContain(
        `<p class="quick-answer"><strong>Quick answer:</strong> ${direct_answer.trim()}</p>`,
      );
    }
  });
});
