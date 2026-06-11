import type { Metadata } from "next";
import { auth } from "@/auth";
import { FolderKanban, Receipt, Send } from "lucide-react";

export const metadata: Metadata = {
  title: "Dashboard",
};

const quickStats = [
  { icon: FolderKanban, label: "Active projects", value: "0" },
  { icon: Send, label: "Pending delivery", value: "0" },
  { icon: Receipt, label: "Unpaid invoices", value: "0" },
];

export default async function DashboardPage() {
  const session = await auth();
  const firstName = session?.user?.name?.split(" ")[0];

  return (
    <div>
      <h1 className="text-2xl font-medium tracking-[-0.02em] text-white">
        {firstName ? `Welcome back, ${firstName}.` : "Welcome to Noxar."}
      </h1>
      <p className="mt-2 text-sm text-faint">
        This is your studio command center. Projects, delivery, and invoicing
        land here next.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
        {quickStats.map((stat) => (
          <div key={stat.label} className="bg-surface p-5">
            <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-nox/15 text-nox">
              <stat.icon className="size-[18px]" aria-hidden />
            </div>
            <p className="text-2xl font-medium text-white">{stat.value}</p>
            <p className="mt-1 text-[13px] text-faint">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-dashed border-line p-10 text-center">
        <p className="text-sm font-medium text-white">No projects yet</p>
        <p className="mx-auto mt-1.5 max-w-sm text-[13px] text-faint">
          The Project Hub is the next milestone. Soon you&apos;ll create a
          project, link your files, and deliver to clients from here.
        </p>
      </div>
    </div>
  );
}
