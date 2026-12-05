interface SiteConfig {
  name: string;
  description: string;
  // URL(s) of an existing sitemap to mirror at /sitemap.xml with hosts
  // rewritten to this site's domain. Empty to disable.
  sourceSitemapUrl: string | string[];
}

export const SITE_CONFIG: SiteConfig = {
  name: "Leadbay Docs",
  description:
    "How to use Leadbay: product guides, the Leadbay MCP, best practices and answers to common questions.",
  sourceSitemapUrl: "",
};
