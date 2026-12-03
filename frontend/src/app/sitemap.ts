import type { MetadataRoute } from "next";

const SITE_URL = "https://thecoworks.com";

type Item = {
  url: string;
  lastModified?: string;
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

function getNow() {
  return new Date().toISOString();
}

// 🔥 Escape XML characters (IMPORTANT)
function escapeXml(url: string) {
  return url.replace(/&/g, "&amp;");
}

// ✅ Static Pages
async function getStaticPages(): Promise<Item[]> {
  const now = getNow();

  return [
    { url: `${SITE_URL}/`, lastModified: now },
    { url: `${SITE_URL}/about-us`, lastModified: now },
    { url: `${SITE_URL}/contact-us`, lastModified: now },
    { url: `${SITE_URL}/privacy-policy`, lastModified: now },
    { url: `${SITE_URL}/terms-and-condition`, lastModified: now },
    { url: `${SITE_URL}/blogs`, lastModified: now },

    // optional (consider removing from SEO)
    { url: `${SITE_URL}/list-your-space`, lastModified: now },
    { url: `${SITE_URL}/listing-dashboard`, lastModified: now },
    { url: `${SITE_URL}/login`, lastModified: now },
  ];
}

// ✅ Filter Pages (Dynamic URLs)
async function getFilterPages(): Promise<Item[]> {
  const now = getNow();

  const cities = ["Noida", "Delhi", "Gurgaon", "Greater Noida"];
  const types = ["coworking", "office_space", "managed_office"];

  const urls: Item[] = [];

  for (const city of cities) {
    for (const type of types) {
      // main filter URL
      urls.push({
        url: escapeXml(
          `${SITE_URL}/filters?city=${encodeURIComponent(
            city,
          )}&listing_type=${type}`,
        ),
        lastModified: now,
      });

      // optional: only if really needed
      if (type === "office_space") {
        urls.push({
          url: escapeXml(
            `${SITE_URL}/filters?city=${encodeURIComponent(
              city,
            )}&listing_type=${type}&search=`,
          ),
          lastModified: now,
        });
      }
    }
  }

  return urls;
}

// ✅ Final Sitemap
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [staticPages, filterPages] = await Promise.all([
    getStaticPages(),
    getFilterPages(),
  ]);

  return [...staticPages, ...filterPages].map((item) => ({
    url: item.url,
    lastModified: item.lastModified,
  }));
}
