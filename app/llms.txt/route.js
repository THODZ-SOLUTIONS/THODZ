import { buildLlmsTxt } from '@/lib/llms';

// /llms.txt: a short guide to the site for language models and the tools that
// feed them (llmstxt.org). Statically generated; not in the sitemap, since it
// is not a page for search results.
export const dynamic = 'force-static';

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
