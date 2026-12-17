import Container from "@/components/ui/Container";
import PageHeading from "@/components/ui/PageHeading";
import Placeholder from "@/components/ui/Placeholder";

export default function Aftercare() {
  return (
    <Container className="py-16 sm:py-24">
      <PageHeading
        eyebrow="Healing"
        title="Aftercare"
        description="How to care for your new tattoo so it heals well and stays vivid."
      />
      <Placeholder label="Aftercare instructions" className="mt-12 h-72" />
    </Container>
  );
}
