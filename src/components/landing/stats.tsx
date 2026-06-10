const stats = [
  { num: "4", accent: "+", label: "DAWs supported", accentFirst: false },
  { num: "6h", accent: "~", label: "Saved per week", accentFirst: true },
  { num: "1", accent: "", label: "Place for everything", accentFirst: false },
  { num: "0", accent: "", label: "Spreadsheets needed", accentFirst: false },
];

export function Stats() {
  return (
    <section className="grid grid-cols-2 gap-px border-y border-line bg-line sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-night px-6 py-7 text-center">
          <div className="text-[28px] font-medium leading-none tracking-[-0.03em] text-white">
            {stat.accentFirst && <span className="text-nox">{stat.accent}</span>}
            {stat.num}
            {!stat.accentFirst && stat.accent && (
              <span className="text-nox">{stat.accent}</span>
            )}
          </div>
          <div className="mt-1.5 text-xs text-faint">{stat.label}</div>
        </div>
      ))}
    </section>
  );
}
