import { MoonPhase } from "@/components/sky/Moon";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import PageHeading from "@/components/ui/PageHeading";

export default function NotFound() {
  return (
    <>
      <PageHeading
        title="Not here"
        description="This page doesn't exist or has moved."
        aside={<MoonPhase phase={0.25} className="float mx-auto size-40 lg:size-56" />}
      />
      <Container>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button text="Gallery" href="/gallery" variant="secondary" />
          <Button text="Home" href="/" variant="secondary" />
        </div>
      </Container>
    </>
  );
}
