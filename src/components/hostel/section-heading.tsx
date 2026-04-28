type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  action?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{eyebrow}</p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-900 sm:text-3xl">{title}</h2>
        {description ? (
          <p className="mt-3 text-sm leading-7 text-[color:var(--muted)] sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {action ? (
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {action}
        </span>
      ) : null}
    </div>
  );
}
