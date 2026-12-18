import { getServices } from "@/sanity/content";

const peso = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

/** Services and starting prices as a typeset list with dotted leaders, like a menu card. */
export default async function PriceList({ className }: { className?: string }) {
  const services = await getServices();

  return (
    <ul className={`fade-in border-t border-ink/10 ${className || ""}`}>
      {services.map((service) => (
        <li key={service._id} className="border-b border-ink/10 py-7">
          <div className="flex items-baseline gap-4">
            <h3 className="font-display text-xl sm:text-2xl">{service.name}</h3>
            <span
              aria-hidden="true"
              className="min-w-4 flex-1 border-b-2 border-dotted border-cyan/30"
            />
            <p className="shrink-0 font-display text-xl text-moon sm:text-2xl">
              {service.startingPrice === null
                ? "By quote"
                : `from ${peso.format(service.startingPrice)}`}
            </p>
          </div>
          <p className="mt-3 max-w-136 leading-relaxed text-mist">
            {service.description}
          </p>
        </li>
      ))}
    </ul>
  );
}
