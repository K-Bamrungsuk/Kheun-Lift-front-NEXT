export const queueGrid =
  "grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-6";

export function AdminPageHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
      <h1 className="mt-1 text-3xl">{title}</h1>
    </div>
  );
}
