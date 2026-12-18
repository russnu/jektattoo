import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import PageHeading from "@/components/ui/PageHeading";
import WorkGrid from "@/components/ui/WorkGrid";

export const metadata: Metadata = {
  title: "Work",
  description: "Completed custom tattoos by Kuro Tattoo, across styles and placements.",
};

/*
 * Style and placement filters, piece pages (/work/[slug]) and the photo
 * carousel arrive with the Sanity integration (user decision 2026-12-17).
 */
export default function Work() {
  return (
    <>
      <PageHeading
        title="Work"
        description="Completed pieces across styles and placements, newest first."
      />
      <Container>
        <WorkGrid count={10} />
        <div className="mt-24 flex flex-col items-start gap-6 border-t border-ink/10 pt-10 sm:flex-row sm:items-center sm:justify-between lg:mt-36">
          <p className="font-display text-[2rem] leading-tight">Want something like this, made for you?</p>
          <Button text="Start an inquiry" href="/inquire" variant="primary" />
        </div>
      </Container>
    </>
  );
}
