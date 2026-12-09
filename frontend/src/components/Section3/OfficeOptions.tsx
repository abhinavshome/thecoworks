import ListingCarousel from "@/components/common/ListingCarousel";

export default function FeaturedOffice() {
  return (
    <ListingCarousel
      title="Featured Properties"
      subtitle="Browse our featured properties offering flexible coworking spaces, private offices, meeting rooms, and managed office solutions tailored to your business needs."
      tagName="Featured"
      backgroundClass="bg-white"
      viewAllHref="/filters?tag_name=Featured"
    />
  );
}
