import Link from "next/link";

const links = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Contact", href: "#" },
];

export function SiteFooter() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-6 py-10 sm:px-10">
      <span className="text-base font-medium tracking-[-0.02em] text-white">
        noxar
      </span>
      <div className="flex gap-5">
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="text-xs text-dim transition-colors hover:text-faint"
          >
            {link.label}
          </Link>
        ))}
      </div>
      <span className="text-xs text-dim">
        © {new Date().getFullYear()} Noxar. All rights reserved.
      </span>
    </footer>
  );
}
