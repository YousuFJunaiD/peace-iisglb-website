import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ButtonLink({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
}) {
  const styles = {
    primary:
      "bg-emeraldDeep text-white hover:bg-emeraldInk border-emeraldDeep shadow-soft",
    secondary:
      "bg-white text-emeraldInk hover:bg-emeraldSoft border-emeraldSoft",
    light: "bg-cream text-emeraldInk hover:bg-white border-white/70"
  };

  return (
    <Link
      href={href}
      className={`focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-md border px-5 text-sm font-semibold transition ${styles[variant]}`}
    >
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}
