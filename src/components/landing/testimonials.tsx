const testimonials = [
  {
    quote:
      "I was running my entire studio on a Google Sheet. Noxar replaced it in a weekend. Haven't looked back.",
    initials: "JM",
    name: "Jaime M.",
    role: "Hip-hop producer, Miami",
  },
  {
    quote:
      "The client delivery links alone saved me hours every month. No more sending Dropbox links through WhatsApp.",
    initials: "SK",
    name: "Sara K.",
    role: "Sync composer, Berlin",
  },
  {
    quote:
      "Finally a tool that understands that producing music and running a business are the same job.",
    initials: "LP",
    name: "Lucas P.",
    role: "Electronic producer, Buenos Aires",
  },
];

export function Testimonials() {
  return (
    <section className="px-6 pb-20 sm:px-10">
      <p className="mb-3.5 text-[11px] uppercase tracking-[0.1em] text-nox">
        Early users
      </p>
      <h2 className="text-[32px] font-medium leading-[1.15] tracking-[-0.03em] text-white sm:text-[36px]">
        What beta producers say.
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="rounded-xl border border-line bg-surface p-6"
          >
            <blockquote className="mb-4 text-sm italic leading-[1.7] text-neutral-300">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-full bg-nox/20 text-[11px] font-medium text-nox">
                {t.initials}
              </div>
              <div>
                <p className="text-[13px] font-medium text-white">{t.name}</p>
                <p className="text-[11px] text-faint">{t.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
