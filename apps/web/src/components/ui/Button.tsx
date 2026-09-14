type ButtonProps = {
  text: string;
  type?: "button" | "submit" | "reset";
  className?: string;
  onClick?: () => void;
};

export default function Button({
  text,
  type,
  className,
  onClick,
}: ButtonProps) {
  return (
    <button
      type={type || "button"}
      className={`border border-solid px-6 py-2.5 font-mono text-[14px] uppercase ${className || ""}`}
      onClick={onClick}
    >
      {" "}
      {text}{" "}
    </button>
  );
}
