import ts from 'typescript';

// Exact platform-owned paths, not blanket exclusions of integration folders.
export const MANAGED_CLOUD_FILES = new Set([
  'src/integrations/supabase/client.ts',
  'src/integrations/supabase/previewAuthStorage.ts',
  'src/integrations/supabase/types.ts',
  'supabase/config.toml',
  'supabase/functions/_shared/cron-auth.ts',
]);

export function unexpectedCloudFiles(paths: string[]): string[] {
  return paths.filter((path) => !MANAGED_CLOUD_FILES.has(path));
}

export function removedBackendDependencies(
  dependencies: Record<string, string>,
): string[] {
  return Object.keys(dependencies).filter((name) =>
    (name.startsWith('@supabase/') && name !== '@supabase/supabase-js') ||
    name === 'wrangler' || name === '@cloudflare/workers-types' ||
    name === 'twilio' || name.startsWith('@vercel/'),
  );
}

export function removedBackendSignals(path: string, text: string): string[] {
  if (!/supabase|vercel|cloudflare|wrangler|twilio|mcpPlugin|express/.test(text)) {
    return [];
  }
  const isCode = /\.(?:[cm]?[jt]sx?)$/.test(path);
  const source = ts.createSourceFile(
    path, text, ts.ScriptTarget.Latest, true,
    path.endsWith('tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const findings: string[] = [];
  const checkModule = (name: string) => {
    if (path === 'src/integrations/supabase/client.ts' &&
      name === '@supabase/supabase-js') return;
    if (/^(?:@supabase\/|@\/integrations\/supabase|@vercel\/|vercel\/|@cloudflare\/|cloudflare:(?:workers|email)|wrangler$|twilio$)/.test(name)) {
      findings.push(`removed backend import: ${name}`);
    }
  };
  if (isCode) {
    const visit = (node: ts.Node) => {
      if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
        node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
        checkModule(node.moduleSpecifier.text);
      }
      if (ts.isCallExpression(node) &&
        (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
          (ts.isIdentifier(node.expression) &&
            node.expression.text === 'require'))) {
        const argument = node.arguments[0];
        if (argument && ts.isStringLiteral(argument)) checkModule(argument.text);
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
  }
  // The parser removes comments without mistaking URL strings for comments.
  const executable = isCode
    ? ts.createPrinter({ removeComments: true }).printFile(source)
    : text;
  const forbiddenLive = [
    { label: 'live Cloud client call', re: /\bsupabase\s*\.\s*(?:auth|functions|from|rpc|storage)\b/ },
    { label: 'function endpoint reference', re: /supabase\/functions\/[a-z]/ },
    { label: 'Vercel project reference', re: /['"]\.vercel['"]/ },
    { label: 'Vercel redirect export', re: /\bvercelRedirects\b/ },
    { label: 'MCP plugin invocation', re: /\bmcpPlugin\s*\(/ },
    { label: 'Express server stub', re: /require\s*\(\s*['"]express['"]\s*\)/ },
  ];
  for (const { label, re } of forbiddenLive) {
    if (re.test(executable)) findings.push(label);
  }
  return findings;
}
