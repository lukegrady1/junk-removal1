import { cn } from "@/lib/cn";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  bg?: "cream" | "white" | "green" | "dark" | "surface";
  id?: string;
}

const bgColors: Record<string, string> = {
  cream: "bg-cream",
  white: "bg-white",
  green: "bg-green",
  dark: "bg-dark text-cream",
  surface: "bg-surface",
};

export function Section({
  children,
  className,
  bg = "cream",
  id,
}: SectionProps) {
  return (
    <section id={id} className={cn("py-16 md:py-24", bgColors[bg], className)}>
      {children}
    </section>
  );
}
