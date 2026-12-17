import Container from "@/components/ui/Container";
import PageHeading from "@/components/ui/PageHeading";
import Placeholder from "@/components/ui/Placeholder";

export default function Contact() {
  return (
    <Container className="py-16 sm:py-24">
      <PageHeading
        eyebrow="Get in touch"
        title="Contact"
        description="Reach out with questions or find the studio."
      />
      <Placeholder label="Contact details" className="mt-12 h-72" />
    </Container>
  );
}
