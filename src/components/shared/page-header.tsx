import { Reveal } from "@/components/shared/reveal";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <Reveal>
      <div className="flex flex-wrap items-end justify-between gap-4 pb-7">
        <div>
          {eyebrow && (
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-lin-bright">
              {eyebrow}
            </p>
          )}
          <h1 className="text-[26px] font-semibold tracking-[-0.02em] text-ink">{title}</h1>
          {subtitle && <p className="mt-1.5 max-w-xl text-[14px] text-ink-3">{subtitle}</p>}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    </Reveal>
  );
}

export function SectionLabel({
  icon,
  children,
  action,
}: {
  icon?: React.ReactNode;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-3.5 flex items-center justify-between">
      <div className="flex items-center gap-2">
        {icon && <span className="text-ink-3">{icon}</span>}
        <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-3">
          {children}
        </h2>
      </div>
      {action}
    </div>
  );
}
