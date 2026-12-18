import { PortableText } from "next-sanity";

type RichTextProps = {
  value: { _type: string }[];
  className?: string;
};

export default function RichText({ value, className }: RichTextProps) {
  return (
    <div
      className={`space-y-5 text-lg leading-[1.6] text-mist text-pretty [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_li+li]:mt-2 ${className || ""}`}
    >
      <PortableText
        value={value}
        components={{
          marks: {
            link: ({ value, children }) => (
              <a className="text-link" href={value?.href}>
                {children}
              </a>
            ),
          },
        }}
      />
    </div>
  );
}
