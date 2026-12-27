/**
 * Numbered section header: a mono amber eyebrow ("01 / Projects") above the
 * section's h2. Shared so the numbering style stays consistent.
 */
export function SectionHeading({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <p className="font-mono text-sm text-amber-400">
        {index} / {label}
      </p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight">{children}</h2>
    </>
  );
}
