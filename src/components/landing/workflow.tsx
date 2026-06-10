const steps = [
  {
    num: "01 — Create",
    title: "Open a project",
    desc: "Name it, set the deadline, link your files. 30 seconds.",
  },
  {
    num: "02 — Produce",
    title: "Work in your DAW",
    desc: "Noxar stays in the background. Log revisions and notes as you go.",
  },
  {
    num: "03 — Deliver",
    title: "Send the link",
    desc: "One-click delivery with preview, download, and approval tracking.",
  },
  {
    num: "04 — Close",
    title: "Get paid",
    desc: "Invoice auto-generated from the project. Paid directly to your account.",
  },
];

export function Workflow() {
  return (
    <section
      id="workflow"
      className="border-y border-line bg-surface px-6 py-20 sm:px-10"
    >
      <p className="mb-3.5 text-[11px] uppercase tracking-[0.1em] text-nox">
        Workflow
      </p>
      <h2 className="text-[32px] font-medium leading-[1.15] tracking-[-0.03em] text-white sm:text-[36px]">
        From session to invoice
        <br />
        in four steps.
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
        {steps.map((step) => (
          <div key={step.num} className="lg:px-6 lg:first:pl-0 lg:last:pr-0">
            <p className="mb-3 text-[11px] font-medium tracking-[0.08em] text-nox">
              {step.num}
            </p>
            <p className="mb-2 text-sm font-medium text-white">{step.title}</p>
            <p className="text-xs leading-[1.6] text-faint">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
