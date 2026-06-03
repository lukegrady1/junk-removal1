import { cn } from "@/lib/cn";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        "bg-cream border-comic rounded-[var(--radius-comic)] shadow-comic-sm p-6 md:p-8",
        hover &&
          "transition-all duration-150 hover:shadow-comic-hover hover:translate-x-[2px] hover:translate-y-[2px]",
        className
      )}
    >
      {children}
    </div>
  );
}
