export function SectionHeader({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 id={id} className="text-xs font-semibold uppercase tracking-widest text-muted">
        {title}
      </h2>
      {children}
    </div>
  );
}
