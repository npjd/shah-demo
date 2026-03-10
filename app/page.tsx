"use client";

import {
  ClipboardList,
  AlertTriangle,
  ShieldAlert,
  Zap,
  TrendingUp,
} from "lucide-react";
import StatCard from "@/components/stat-card";
import { dashboardStats } from "@/lib/mock-data";

export default function DashboardPage() {
  const maxCount = Math.max(...dashboardStats.ordersThisWeek.map((d) => d.count));

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted text-sm mt-1">
          Overview of your inventory operations
        </p>
      </div>

      <div className="grid grid-cols-4 gap-5 mb-8">
        <StatCard
          title="Orders Today"
          value={dashboardStats.ordersToday}
          icon={<ClipboardList className="w-5 h-5" />}
          trend={{ value: "12% vs last week", positive: true }}
        />
        <StatCard
          title="Flagged Alerts"
          value={dashboardStats.flaggedAlerts}
          icon={<AlertTriangle className="w-5 h-5" />}
          subtitle="Requires attention"
        />
        <StatCard
          title="Accounts at Risk"
          value={dashboardStats.accountsAtRisk}
          icon={<ShieldAlert className="w-5 h-5" />}
          subtitle="Projected stockout < 7 days"
        />
        <StatCard
          title="Avg. Processing"
          value={dashboardStats.avgProcessingTime}
          icon={<Zap className="w-5 h-5" />}
          subtitle={`vs. ${dashboardStats.manualProcessingTime} manual`}
          trend={{ value: "97% faster", positive: true }}
        />
      </div>

      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 bg-card-bg rounded-xl border border-border p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-foreground text-sm">
              Order Volume — This Week
            </h2>
            <TrendingUp className="w-4 h-4 text-muted" />
          </div>
          <div className="flex items-end gap-3 h-44">
            {dashboardStats.ordersThisWeek.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs font-medium text-foreground">
                  {d.count}
                </span>
                <div
                  className="w-full rounded-t-md bg-blue-500 transition-all duration-500"
                  style={{ height: `${(d.count / maxCount) * 140}px` }}
                />
                <span className="text-[11px] text-muted">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card-bg rounded-xl border border-border p-5">
          <h2 className="font-semibold text-foreground text-sm mb-4">
            Top Accounts
          </h2>
          <div className="space-y-3.5">
            {dashboardStats.topAccounts.map((acct, i) => (
              <div key={acct.name} className="flex items-center gap-3">
                <span className="text-xs font-bold text-muted w-4">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {acct.name}
                  </p>
                  <p className="text-[11px] text-muted">
                    {acct.orders} orders
                  </p>
                </div>
                <span className="text-sm font-semibold text-foreground">
                  ${acct.spend.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
