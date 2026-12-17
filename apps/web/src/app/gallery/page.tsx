import Container from "@/components/ui/Container";
import PageHeading from "@/components/ui/PageHeading";
import Placeholder from "@/components/ui/Placeholder";

export default function Gallery() {
  return (
    <Container className="py-16 sm:py-24">
      <PageHeading
        eyebrow="Portfolio"
        title="Gallery"
        description="A collection of completed work across styles and placements."
      />
      <Placeholder label="Portfolio gallery" className="mt-12 h-72" />
    </Container>
  );
}
