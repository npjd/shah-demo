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
    <div className="p-6 max-w-[1200px]">
      {/* Header */}
      <div className="mb-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted mb-1">
          Overview
        </p>
        <h1 className="text-xl font-bold text-foreground">Dashboard</h1>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-3 mb-6 stagger-children">
        <StatCard
          title="Orders Today"
          value={dashboardStats.ordersToday}
          icon={<ClipboardList className="w-4 h-4" />}
          trend={{ value: "12% vs last week", positive: true }}
        />
        <StatCard
          title="Flagged Alerts"
          value={dashboardStats.flaggedAlerts}
          icon={<AlertTriangle className="w-4 h-4" />}
          subtitle="Requires attention"
        />
        <StatCard
          title="Accounts at Risk"
          value={dashboardStats.accountsAtRisk}
          icon={<ShieldAlert className="w-4 h-4" />}
          subtitle="Stockout < 7 days"
        />
        <StatCard
          title="Avg. Processing"
          value={dashboardStats.avgProcessingTime}
          icon={<Zap className="w-4 h-4" />}
          subtitle={`vs. ${dashboardStats.manualProcessingTime} manual`}
          trend={{ value: "97% faster", positive: true }}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-5 gap-3">
        {/* Order Volume Chart */}
        <div className="col-span-3 bg-card-bg rounded-lg border border-border p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
                Order Volume
              </p>
              <p className="text-[13px] font-semibold text-foreground mt-0.5">This Week</p>
            </div>
            <TrendingUp className="w-4 h-4 text-muted" />
          </div>
          <div className="flex items-end gap-2.5 h-40">
            {dashboardStats.ordersThisWeek.map((d) => {
              const height = (d.count / maxCount) * 130;
              const isMax = d.count === maxCount;
              return (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5">
                  <span className={`text-[11px] font-bold tabular-nums ${isMax ? "text-accent" : "text-foreground"}`}>
                    {d.count}
                  </span>
                  <div
                    className={`w-full rounded-sm transition-all duration-500 ${
                      isMax ? "bg-accent" : "bg-foreground/15"
                    }`}
                    style={{ height: `${height}px` }}
                  />
                  <span className="text-[10px] font-medium text-muted uppercase">{d.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Accounts */}
        <div className="col-span-2 bg-card-bg rounded-lg border border-border p-5">
          <div className="mb-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
              Top Accounts
            </p>
            <p className="text-[13px] font-semibold text-foreground mt-0.5">By Spend</p>
          </div>
          <div className="space-y-3">
            {dashboardStats.topAccounts.map((acct, i) => (
              <div key={acct.name} className="flex items-center gap-3">
                <span className="text-[11px] font-bold text-muted/50 tabular-nums w-3">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-foreground truncate">
                    {acct.name}
                  </p>
                  <p className="text-[10px] text-muted tabular-nums">
                    {acct.orders} orders
                  </p>
                </div>
                <span className="text-[13px] font-bold text-foreground tabular-nums">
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
