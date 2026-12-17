import Container from "@/components/ui/Container";
import PageHeading from "@/components/ui/PageHeading";
import Placeholder from "@/components/ui/Placeholder";

export default function About() {
  return (
    <Container className="py-16 sm:py-24">
      <PageHeading
        eyebrow="The artist"
        title="About"
        description="The story, background and approach behind Kuro Tattoo."
      />
      <Placeholder label="Artist biography" className="mt-12 h-72" />
    </Container>
  );
}
