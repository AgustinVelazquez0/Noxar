import {
  ChartLine,
  Disc3,
  FolderKanban,
  Plug,
  Receipt,
  Send,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

const features: Feature[] = [
  {
    icon: FolderKanban,
    title: "Project management",
    desc: "Organize every track, revision, and note in one place. Deadlines, stems, client feedback — all linked to the session.",
  },
  {
    icon: Send,
    title: "Client delivery",
    desc: "Send stems, masters, or previews with one link. Track opens, downloads, and approvals without a single email chain.",
  },
  {
    icon: Receipt,
    title: "Invoicing & payments",
    desc: "Invoice in seconds. Get paid via Stripe. Royalty splits, advances, and licensing fees handled automatically.",
  },
  {
    icon: Disc3,
    title: "Catalog & rights",
    desc: "Every track you've ever made, who owns what percentage, and what it's licensed for. Your entire catalog, searchable.",
  },
  {
    icon: ChartLine,
    title: "Revenue dashboard",
    desc: "MRR, outstanding invoices, royalty income, sync deals. See your music business as a real business.",
  },
  {
    icon: Plug,
    title: "DAW-agnostic",
    desc: "Ableton, FL Studio, Logic, Pro Tools. Noxar doesn't care what you use. It wraps around your setup, not the other way.",
  },
];

export function Features() {
  return (
    <section id="features" className="px-6 py-20 sm:px-10">
      <p className="mb-3.5 text-[11px] uppercase tracking-[0.1em] text-nox">
        Features
      </p>
      <h2 className="text-[32px] font-medium leading-[1.15] tracking-[-0.03em] text-white sm:text-[36px]">
        Built for the way
        <br />
        you actually work.
      </h2>
      <p className="mt-4 mb-12 max-w-[500px] text-[15px] leading-[1.7] text-faint">
        Every feature started as a problem from a real studio session. No fluff,
        no filler.
      </p>

      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="bg-surface px-7 py-8">
            <div className="mb-5 flex size-9 items-center justify-center rounded-lg bg-nox/15 text-nox">
              <feature.icon className="size-[18px]" aria-hidden />
            </div>
            <p className="mb-2 text-[15px] font-medium text-white">
              {feature.title}
            </p>
            <p className="text-[13px] leading-[1.7] text-faint">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
