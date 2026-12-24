import { notFound, permanentRedirect } from "next/navigation";
import { fetchListingBySlug, slugifyCity } from "@/app/[city]/[slug]/lib";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function LegacyListingRedirectPage({ params }: PageProps) {
  const { slug } = await params;
  const listing = await fetchListingBySlug(slug);

  if (!listing?.slug) {
    notFound();
  }

  permanentRedirect(`/${slugifyCity(listing.city)}/${listing.slug}`);
}
