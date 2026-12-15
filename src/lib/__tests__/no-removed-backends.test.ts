/// <reference types="node" />
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import { removedBackendDependencies, removedBackendSignals,
  unexpectedCloudFiles } from "@/test/removedBackendGuard";

const ROOT = process.cwd();

const SCAN_ROOTS = ["src", "scripts", "public", ".github"];
const SKIP_FILES = new Set([
  "src/lib/__tests__/no-removed-backends.test.ts",
]);

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (name === "node_modules" || name === "dist" || name === ".git") continue;
      walk(full, out);
    } else {
      out.push(full);
    }
  }
  return out;
}

function pathExists(rel: string): boolean {
  try {
    statSync(join(ROOT, rel));
    return true;
  } catch {
    return false;
  }
}

describe("no removed backends", () => {
  it("does not import removed supabase/vercel/cloudflare packages in src/", () => {
    const files = walk(join(ROOT, "src")).filter(
      (f) => !f.endsWith(`${join("lib", "__tests__", "no-removed-backends.test.ts")}`),
    );
    const hits: string[] = [];
    for (const file of files) {
      const text = readFileSync(file, "utf8");
      const rel = relative(ROOT, file);
      if (rel === "src/test/removedBackendGuard.ts") continue;
      for (const signal of removedBackendSignals(rel, text)) {
        hits.push(`${rel}: ${signal}`);
      }
    }
    expect(hits, hits.join("\n")).toEqual([]);
  });

  it("allows static redirects and only the managed Cloud integration", () => {
    // vercel.json is the static 301 map for the Vercel preview. It must not
    // grow a rewrite to index.html (that is the soft 404) or any serverless
    // backend. .vercel/ and @vercel imports stay forbidden.
    expect(pathExists("vercel.json")).toBe(true);
    const vercel = JSON.parse(readFileSync(join(ROOT, "vercel.json"), "utf8")) as {
      redirects?: { source: string; destination: string; statusCode: number }[];
      rewrites?: unknown;
      routes?: unknown;
      functions?: unknown;
      builds?: unknown;
      crons?: unknown;
    };
    expect(vercel.rewrites).toBeUndefined();
    expect(vercel.routes).toBeUndefined();
    expect(vercel.functions).toBeUndefined();
    expect(vercel.builds).toBeUndefined();
    expect(vercel.crons).toBeUndefined();
    const shop = vercel.redirects?.find((rule) => rule.source === "/shop");
    expect(shop).toEqual({ source: "/shop", destination: "/supplements", statusCode: 301 });
    expect(vercel.redirects?.some((rule) => rule.destination.includes("index.html"))).toBe(false);
    expect(pathExists(".vercel")).toBe(false);
    const files = pathExists("src/integrations")
      ? walk(join(ROOT, "src/integrations")) : [];
    expect(unexpectedCloudFiles(files.map((file) => relative(ROOT, file))))
      .toEqual([]);
  });

  it("rejects dormant servers and application-owned Cloud functions", () => {
    expect(pathExists("server.js")).toBe(false);
    expect(pathExists("src/api")).toBe(false);
    expect(pathExists("src/api/routes/articles.js")).toBe(false);
    const files = pathExists("supabase") ? walk(join(ROOT, "supabase")) : [];
    expect(unexpectedCloudFiles(files.map((file) => relative(ROOT, file))))
      .toEqual([]);
    expect(pathExists(".github/workflows/edge-functions-preflight.yml")).toBe(false);
    expect(pathExists("database-optimizations.sql")).toBe(false);
    expect(pathExists("scripts/meta-descriptions-update.sql")).toBe(false);
    expect(pathExists("deploy-performance-optimizations.sh")).toBe(false);
    expect(pathExists("scripts/fix-long-page-titles.mjs")).toBe(false);
  });

  it("does not keep CodeRabbit or Cursor config (Grok Bot owns reviews)", () => {
    for (const rel of [".coderabbit.yaml", ".coderabbit.yml", ".cursor", ".cursorrules", ".cursorignore", ".cursorindexingignore", ".vercelignore"]) {
      expect(pathExists(rel), rel).toBe(false);
    }
  });

  it("allows the generated client dependency but rejects other removed packages", () => {
    const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    const hits = removedBackendDependencies(deps);
    expect(hits, hits.join(", ")).toEqual([]);
  });

  it("does not keep deleted GSC client stubs", () => {
    expect(pathExists("src/lib/gsc-indexing.ts")).toBe(false);
    expect(pathExists("src/lib/gsc-advanced.ts")).toBe(false);
    expect(pathExists("src/lib/bulk-indexing.ts")).toBe(false);
    expect(pathExists("src/components/GSCDashboard.tsx")).toBe(false);
  });

  it("scans src/scripts/public/.github for live backend resurrection signals", () => {
    const hits: string[] = [];
    for (const root of SCAN_ROOTS) {
      if (!pathExists(root)) continue;
      for (const file of walk(join(ROOT, root)).filter((file) =>
        /\.(?:ts|tsx|mts|js|jsx|mjs|cjs|yml|yaml|json|html)$/.test(file),
      )) {
        const rel = relative(ROOT, file);
        if (SKIP_FILES.has(rel) || rel === "src/test/removedBackendGuard.ts") continue;
        const text = readFileSync(file, "utf8");
        for (const signal of removedBackendSignals(rel, text)) {
          hits.push(`${rel}: ${signal}`);
        }
      }
    }
    expect(hits, hits.join("\n")).toEqual([]);
  });
});


describe('managed infrastructure guard regression cases', () => {
  it('allows only the generated client module import', () => {
    const source = "import { createClient } from '@supabase/supabase-js';";
    expect(removedBackendSignals('src/integrations/supabase/client.ts', source))
      .toEqual([]);
    expect(removedBackendSignals('src/pages/Example.tsx', source))
      .toEqual(['removed backend import: @supabase/supabase-js']);
  });
  it.each([
    "import { supabase } from '@/integrations/supabase/client';",
    "const client = import('@/integrations/supabase/client');",
    "const client = require('@supabase/supabase-js');",
    "export { supabase } from '@/integrations/supabase/client';",
    "supabase.auth.signInWithPassword({});",
    "supabase.functions.invoke('remote-chat');",
    "supabase.from('profiles').select();",
    "import twilio from 'twilio';",
  ])('rejects retired application features: %s', (source) => {
    expect(removedBackendSignals('src/pages/Example.tsx', source).length)
      .toBeGreaterThan(0);
  });
  it('ignores historical comments, including URL-containing comments', () => {
    const source = `// import { supabase } from '@/integrations/supabase/client';
      /* supabase.functions.invoke('remote-chat'); https://example.org */
      const url = 'https://example.org';`;
    expect(removedBackendSignals('src/pages/Example.tsx', source)).toEqual([]);
  });
  it('does not exempt other providers in a generated file', () => {
    expect(removedBackendSignals('src/integrations/supabase/client.ts',
      "import twilio from 'twilio';")).toEqual(['removed backend import: twilio']);
  });
  it('rejects unapproved infrastructure paths', () => {
    expect(unexpectedCloudFiles([
      'supabase/config.toml', 'supabase/functions/_shared/cron-auth.ts',
      'supabase/functions/remote-chat/index.ts',
      'src/integrations/supabase/customClient.ts',
    ])).toEqual([
      'supabase/functions/remote-chat/index.ts',
      'src/integrations/supabase/customClient.ts',
    ]);
  });
  it('permits the required dependency, not other provider packages', () => {
    expect(removedBackendDependencies({ '@supabase/supabase-js': '2.120.0' }))
      .toEqual([]);
    expect(removedBackendDependencies({ '@supabase/auth-js': '1', twilio: '1' }))
      .toEqual(['@supabase/auth-js', 'twilio']);
  });
});
