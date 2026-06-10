import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type Plan = {
  name: string;
  price: string;
  desc: string;
  features: string[];
  featured?: boolean;
  badge?: string;
};

const plans: Plan[] = [
  {
    name: "Solo",
    price: "$9",
    desc: "For independent producers just getting serious about their business.",
    features: [
      "Up to 5 active projects",
      "Client delivery links",
      "Basic invoicing",
      "Catalog (50 tracks)",
    ],
  },
  {
    name: "Studio",
    price: "$19",
    badge: "Most popular",
    featured: true,
    desc: "For full-time producers managing multiple clients and revenue streams.",
    features: [
      "Unlimited projects",
      "Advanced delivery + approvals",
      "Full invoicing + Stripe",
      "Rights & catalog management",
      "Revenue dashboard",
    ],
  },
  {
    name: "Label",
    price: "$49",
    desc: "For studios, collectives, and labels managing multiple artists.",
    features: [
      "Everything in Studio",
      "Up to 5 team members",
      "Royalty splits & splits mgmt",
      "Priority support",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="px-6 py-20 sm:px-10">
      <p className="mb-3.5 text-[11px] uppercase tracking-[0.1em] text-nox">
        Pricing
      </p>
      <h2 className="text-[32px] font-medium leading-[1.15] tracking-[-0.03em] text-white sm:text-[36px]">
        Straightforward pricing.
      </h2>
      <p className="mt-4 mb-12 max-w-[500px] text-[15px] leading-[1.7] text-faint">
        No per-seat nonsense. Pay for what you use.
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={cn(
              "rounded-xl border border-line bg-surface p-6",
              plan.featured && "border-nox bg-nox-pale",
            )}
          >
            {plan.badge && (
              <span className="mb-4 inline-block rounded-full bg-nox px-2.5 py-0.5 text-[11px] font-medium text-white">
                {plan.badge}
              </span>
            )}
            <p className="text-[13px] text-faint">{plan.name}</p>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-[36px] font-medium leading-none tracking-[-0.03em] text-white">
                {plan.price}
              </span>
              <span className="text-[13px] text-faint">/mo</span>
            </div>
            <p className="mt-3.5 mb-5 text-[13px] leading-[1.6] text-faint">
              {plan.desc}
            </p>
            <ul className="mb-6">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 border-b border-line py-1.5 text-[13px] text-faint last:border-b-0"
                >
                  <Check className="mt-0.5 size-3.5 shrink-0 text-nox" aria-hidden />
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              href="#waitlist"
              className={cn(
                "block w-full rounded-lg py-2.5 text-center text-[13px] font-medium text-white transition-opacity hover:opacity-85",
                plan.featured ? "bg-nox" : "bg-line",
              )}
            >
              Join waitlist
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
