import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export function Breadcrumbs({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm text-white/80">
      <Link href="/" className="focus-ring rounded-sm hover:text-white" aria-label="Home">
        <Home className="h-4 w-4" />
      </Link>
      <ChevronRight className="h-4 w-4" aria-hidden="true" />
      <span className="text-white">{current}</span>
    </nav>
  );
}
