import Container from "@/components/ui/Container";
import PageHeading from "@/components/ui/PageHeading";
import Placeholder from "@/components/ui/Placeholder";

export default function Inquire() {
  return (
    <Container className="py-16 sm:py-24">
      <PageHeading
        eyebrow="Start here"
        title="Inquire"
        description="Tell us about your tattoo idea, placement and references."
      />
      <Placeholder label="Inquiry form" className="mt-12 h-72" />
    </Container>
  );
}
