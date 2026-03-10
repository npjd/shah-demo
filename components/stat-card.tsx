import { type ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  trend?: { value: string; positive: boolean };
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
}: StatCardProps) {
  return (
    <div className="bg-card-bg rounded-lg border border-border p-4 hover:border-accent/30 transition-colors group">
      <div className="flex items-start justify-between mb-3">
        <p className="text-muted text-[10px] font-semibold uppercase tracking-[0.1em]">
          {title}
        </p>
        <div className="w-8 h-8 rounded bg-surface flex items-center justify-center text-muted group-hover:text-accent group-hover:bg-accent-light transition-colors">
          {icon}
        </div>
      </div>
      <p className="text-3xl font-bold text-foreground tabular-nums tracking-tight">{value}</p>
      <div className="mt-1.5 flex items-center gap-2">
        {subtitle && (
          <p className="text-muted text-[11px]">{subtitle}</p>
        )}
        {trend && (
          <p
            className={`text-[11px] font-semibold ${
              trend.positive ? "text-success" : "text-danger"
            }`}
          >
            {trend.positive ? "+" : ""}{trend.value}
          </p>
        )}
      </div>
    </div>
  );
}
