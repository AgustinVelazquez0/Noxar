import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { Download } from "lucide-react";
import { db } from "@/lib/db";
import { getDeliveryByToken } from "@/lib/data";
import { deliveryCookieName } from "@/lib/delivery";
import { UnlockForm } from "@/components/delivery/unlock-form";
import { DecisionForm } from "@/components/delivery/decision-form";
import { StatusBadge } from "@/components/status-badge";
import { NoxarLogo } from "@/components/noxar-logo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Delivery",
  robots: { index: false },
};

function isAudio(url: string) {
  return /\.(wav|mp3|aiff?|flac|ogg|m4a)(\?.*)?$/i.test(url);
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-night text-ink">
      <header className="border-b border-line px-6 py-5 sm:px-10">
        <NoxarLogo markSize={24} />
      </header>
      <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-12 sm:px-10">
        {children}
      </main>
      <footer className="border-t border-line px-6 py-5 text-center text-xs text-dim sm:px-10">
        Delivered with Noxar
      </footer>
    </div>
  );
}

export default async function DeliveryPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const link = await getDeliveryByToken(token);
  if (!link) notFound();

  const expired = link.expiresAt && new Date(link.expiresAt) < new Date();
  if (expired) {
    return (
      <Shell>
        <div className="rounded-2xl border border-line bg-surface p-8 text-center">
          <h1 className="text-lg font-medium text-white">Link expired</h1>
          <p className="mt-1.5 text-[13px] text-faint">
            This delivery link is no longer available. Ask for a new one.
          </p>
        </div>
      </Shell>
    );
  }

  if (link.password) {
    const store = await cookies();
    const unlocked = store.get(deliveryCookieName(link.id))?.value === "1";
    if (!unlocked) {
      return (
        <Shell>
          <UnlockForm token={token} />
        </Shell>
      );
    }
  }

  // Record the view (best-effort).
  try {
    await db.deliveryLink.update({
      where: { token },
      data: { viewCount: { increment: 1 }, lastViewedAt: new Date() },
    });
  } catch {
    // ignore view-tracking failures
  }

  const { project } = link;
  const meta = [
    project.bpm ? `${project.bpm} BPM` : null,
    project.musicalKey,
    project.genre,
  ].filter(Boolean);

  const decided = link.status !== "PENDING";

  return (
    <Shell>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-medium tracking-[-0.02em] text-white">
          {project.title}
        </h1>
        <StatusBadge status={link.status} />
      </div>
      {meta.length > 0 && (
        <p className="mt-2 text-[13px] text-faint">{meta.join(" · ")}</p>
      )}

      <section className="mt-8 space-y-3">
        {project.files.length === 0 ? (
          <p className="text-[13px] text-faint">
            No files in this delivery yet.
          </p>
        ) : (
          project.files.map((file) => (
            <div
              key={file.id}
              className="rounded-xl border border-line bg-surface p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="truncate text-sm font-medium text-white">
                  {file.name}
                </p>
                <a
                  href={file.url}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12px] text-faint transition-colors hover:text-white"
                >
                  <Download className="size-3.5" aria-hidden />
                  Download
                </a>
              </div>
              {isAudio(file.url) && (
                <audio controls preload="none" className="mt-3 w-full">
                  <source src={file.url} />
                </audio>
              )}
            </div>
          ))
        )}
      </section>

      <section className="mt-10 rounded-xl border border-line bg-surface p-5">
        {decided ? (
          <div>
            <p className="text-sm font-medium text-white">
              {link.status === "APPROVED"
                ? "You approved this delivery."
                : "You requested a revision."}
            </p>
            {link.clientFeedback && (
              <p className="mt-2 text-[13px] text-faint">
                “{link.clientFeedback}”
              </p>
            )}
          </div>
        ) : (
          <>
            <h2 className="mb-1 text-sm font-medium text-white">
              Review this delivery
            </h2>
            <p className="mb-4 text-[13px] text-faint">
              Approve it, or request a revision with notes.
            </p>
            <DecisionForm token={token} />
          </>
        )}
      </section>
    </Shell>
  );
}
