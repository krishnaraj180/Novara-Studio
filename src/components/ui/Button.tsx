import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  href?: string;
};
export function Button({
  children,
  variant = "primary",
  size = "md",
  icon,
  className,
  href,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 border font-body text-sm font-bold tracking-[-.01em] transition-colors",
    {
      "bg-accent text-ink border-accent hover:bg-transparent hover:text-primary":
        variant === "primary",
      "bg-surface text-ink border-surface hover:bg-accent":
        variant === "secondary",
      "border-line text-primary hover:border-accent hover:text-accent":
        variant === "outline",
      "border-transparent text-primary hover:text-accent": variant === "ghost",
      "px-3 py-2 text-xs": size === "sm",
      "px-5 py-3": size === "md",
      "px-6 py-4": size === "lg",
    },
    className,
  );
  return href ? (
    <Link href={href} className={classes}>
      {children}
      {icon}
    </Link>
  ) : (
    <button className={classes} {...props}>
      {children}
      {icon}
    </button>
  );
}
