import ListingCarousel from "@/components/common/ListingCarousel";

export default function OfficeOptions() {
  return (
    <ListingCarousel
      title="Premium locations for office space"
      subtitle="Coworking, office space, or managed office — tailored workspace solutions for every need."
      tagName="Premium"
      backgroundClass="bg-white"
      viewAllHref="/filters?tag_name=Premium"
    />
  );
}
