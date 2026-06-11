import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/auth";
import { NoxarLogo } from "@/components/noxar-logo";
import { DashboardNav } from "@/components/dashboard/nav";
import { signOutAction } from "@/app/actions/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const { name, email, image } = session.user;
  const initials = (name ?? email ?? "?").slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-night text-ink">
      <header className="flex items-center justify-between border-b border-line px-6 py-4 sm:px-8">
        <div className="flex items-center gap-6">
          <Link href="/dashboard">
            <NoxarLogo markSize={24} />
          </Link>
          <DashboardNav />
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image}
                alt=""
                className="size-7 rounded-full"
                referrerPolicy="no-referrer"
              />
            ) : (
              <span className="flex size-7 items-center justify-center rounded-full bg-nox/20 text-[11px] font-medium text-nox">
                {initials}
              </span>
            )}
            <span className="hidden text-[13px] text-faint sm:inline">
              {name ?? email}
            </span>
          </div>
          <form action={signOutAction}>
            <button
              type="submit"
              className="rounded-md border border-line px-3 py-1.5 text-[13px] text-faint transition-colors hover:border-neutral-600 hover:text-white"
            >
              Sign out
            </button>
          </form>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-6 py-10 sm:px-8">
        {children}
      </main>
    </div>
  );
}
