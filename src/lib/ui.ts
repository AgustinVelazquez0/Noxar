// Shared Tailwind class strings so app forms/cards stay consistent with the
// Noxar brand without repeating long className lists everywhere.

export const fieldLabel = "mb-1.5 block text-[13px] font-medium text-faint";

export const fieldInput =
  "w-full rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-dim focus:border-nox";

export const fieldTextarea = `${fieldInput} min-h-24 resize-y`;

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-nox px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-nox-dim disabled:opacity-60";

export const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm text-faint transition-colors hover:border-neutral-600 hover:text-white";

export const btnDanger =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-red-500/30 px-3 py-2 text-[13px] text-red-400 transition-colors hover:bg-red-500/10 disabled:opacity-60";

export const card = "rounded-xl border border-line bg-surface p-5";
