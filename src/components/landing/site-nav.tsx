import Link from "next/link";
import { NoxarLogo } from "@/components/noxar-logo";

const links = [
  { label: "Product", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#" },
  { label: "Blog", href: "#" },
];

export function SiteNav() {
  return (
    <nav className="flex items-center justify-between border-b border-line px-6 py-5 sm:px-10">
      <NoxarLogo />
      <div className="flex items-center gap-7">
        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[13px] text-faint transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Link
          href="/login"
          className="text-[13px] text-faint transition-colors hover:text-white"
        >
          Log in
        </Link>
        <Link
          href="#waitlist"
          className="rounded-md bg-nox px-[18px] py-2 text-[13px] font-medium text-white transition-colors hover:bg-nox-dim"
        >
          Join waitlist
        </Link>
      </div>
    </nav>
  );
}
