type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

/** Max width 1280px with the 16 / 24 / 40px gutters from DESIGN.md. */
export default function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 ${className || ""}`}
    >
      {children}
    </div>
  );
}
