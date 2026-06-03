import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "white" | "ghost";

interface ButtonProps {
  variant?: ButtonVariant;
  href?: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-green text-dark border-comic shadow-comic-sm hover:shadow-comic-hover hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]",
  secondary:
    "bg-cream text-dark border-comic shadow-comic-sm hover:shadow-comic-hover hover:translate-x-[2px] hover:translate-y-[2px]",
  white:
    "bg-white text-dark border-comic shadow-comic-sm hover:shadow-comic-hover hover:translate-x-[2px] hover:translate-y-[2px]",
  ghost:
    "bg-transparent text-dark border-2 border-dark hover:bg-dark hover:text-cream",
};

export function Button({
  variant = "primary",
  href,
  className,
  children,
  onClick,
  type = "button",
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 px-7 py-3 rounded-[var(--radius-comic)] font-body font-bold text-base transition-all duration-150 cursor-pointer",
    variants[variant],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
