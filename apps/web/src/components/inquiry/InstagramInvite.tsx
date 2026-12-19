import CurveEdge from "@/components/sky/CurveEdge";
import { MoonHalo } from "@/components/sky/Moon";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { leadClass, titleClass } from "@/lib/typography";
import InstagramGlyph from "./InstagramGlyph";

/** The first choice on the Inquire page: message the artist on Instagram. */
export default function InstagramInvite({ profile }: { profile: string }) {
  // "https://www.instagram.com/name/" gives "name".
  const handle = new URL(profile).pathname.split("/").filter(Boolean)[0];
  const chat = handle ? `https://ig.me/m/${handle}` : profile;

  return (
    <section
      aria-labelledby="instagram-heading"
      className="field-indigo relative isolate mt-10 pt-2 pb-28 lg:mt-16 lg:pt-8 lg:pb-44"
    >
      <CurveEdge fill="var(--indigo)" />
      <Container className="grid items-center gap-x-10 gap-y-4 lg:grid-cols-12">
        <div className="relative mx-auto -mt-20 aspect-square w-44 lg:order-2 lg:col-span-5 lg:col-start-8 lg:-mt-36 lg:w-full lg:max-w-[26rem]">
          <MoonHalo className="inset-0" />
          <InstagramGlyph className="absolute inset-[35%] size-[30%] fill-midnight" />
        </div>

        <div className="text-center lg:order-1 lg:col-span-6 lg:text-left">
          <h2 id="instagram-heading" className={titleClass}>
            Send me a message
          </h2>
          <p
            className={`mx-auto mt-4 max-w-[30rem] lg:mx-0 lg:mt-6 ${leadClass}`}
          >
            Instagram is the best way to reach me. Send your idea, placement,
            rough size and a few reference photos.
          </p>
          <Button
            href={chat}
            variant="primary"
            text="Message on Instagram"
            className="mt-6 max-sm:w-full lg:mt-8"
          />
          {handle && (
            <p className="mt-4 text-[0.9375rem] text-mist">@{handle}</p>
          )}
        </div>
      </Container>
    </section>
  );
}
