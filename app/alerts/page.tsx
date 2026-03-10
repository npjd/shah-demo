"use client";

import { useState } from "react";
import {
  AlertOctagon,
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { alerts as initialAlerts } from "@/lib/mock-data";
import type { Alert, AlertSeverity } from "@/lib/types";

function SeverityIcon({ severity }: { severity: AlertSeverity }) {
  switch (severity) {
    case "critical":
      return <AlertOctagon className="w-5 h-5 text-red-500" />;
    case "warning":
      return <AlertTriangle className="w-5 h-5 text-amber-500" />;
    case "info":
      return <AlertTriangle className="w-5 h-5 text-blue-500" />;
  }
}

function severityBorder(severity: AlertSeverity) {
  switch (severity) {
    case "critical":
      return "border-l-red-500";
    case "warning":
      return "border-l-amber-500";
    case "info":
      return "border-l-blue-500";
  }
}

function severityBg(severity: AlertSeverity) {
  switch (severity) {
    case "critical":
      return "bg-red-50/50";
    case "warning":
      return "bg-amber-50/30";
    case "info":
      return "bg-white";
  }
}

// --- Chart data per alert ---

const consumptionByEmployee = [
  { id: "012", name: "R. Patel", value: 5 },
  { id: "018", name: "K. Liu", value: 7 },
  { id: "023", name: "D. Singh", value: 4 },
  { id: "031", name: "M. Brown", value: 6 },
  { id: "039", name: "T. Nowak", value: 8 },
  { id: "047", name: "J. Mercer", value: 34 },
];

const monthlyConsumption = [
  { month: "Oct", inserts: 120, coolant: 6 },
  { month: "Nov", inserts: 115, coolant: 5 },
  { month: "Dec", inserts: 95, coolant: 4 },
  { month: "Jan", inserts: 110, coolant: 5 },
  { month: "Feb", inserts: 125, coolant: 6 },
  { month: "Mar", inserts: 175, coolant: 9 },
];

const stockDepletion = [
  { day: "Today", stock: 20, label: "20 units" },
  { day: "Day 2", stock: 17, label: "" },
  { day: "Day 3", stock: 13, label: "" },
  { day: "Day 4", stock: 10, label: "" },
  { day: "Day 5", stock: 6, label: "" },
  { day: "Day 6", stock: 2, label: "~0 units" },
  { day: "Day 7", stock: 0, label: "" },
  { day: "Day 8", stock: 0, label: "Supplier ETA" },
];

function Alert1Chart() {
  const maxVal = Math.max(...consumptionByEmployee.map((e) => e.value));
  return (
    <div>
      <h4 className="text-xs font-medium text-muted uppercase tracking-wider mb-3">
        Weekly Cutting Insert Pulls — By Employee
      </h4>
      <div className="space-y-2">
        {consumptionByEmployee.map((emp) => {
          const isAnomaly = emp.id === "047";
          return (
            <div key={emp.id} className="flex items-center gap-3">
              <span className="text-xs text-muted w-20 shrink-0 font-mono">
                #{emp.id}
              </span>
              <span className="text-xs text-foreground w-20 shrink-0 truncate">
                {emp.name}
              </span>
              <div className="flex-1 h-6 bg-gray-100 rounded overflow-hidden relative">
                <div
                  className={`h-full rounded transition-all duration-700 ${
                    isAnomaly ? "bg-red-500" : "bg-blue-400"
                  }`}
                  style={{ width: `${(emp.value / maxVal) * 100}%` }}
                />
              </div>
              <span
                className={`text-xs font-semibold w-8 text-right ${
                  isAnomaly ? "text-red-600" : "text-foreground"
                }`}
              >
                {emp.value}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex items-center gap-4 text-[11px] text-muted">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-blue-400" />
          Normal range (4-8/week)
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-red-500" />
          Anomaly (467% above avg)
        </div>
      </div>
    </div>
  );
}

function Alert2Chart() {
  const maxInserts = Math.max(...monthlyConsumption.map((m) => m.inserts));
  return (
    <div>
      <h4 className="text-xs font-medium text-muted uppercase tracking-wider mb-3">
        Monthly Consumption — CNC Inserts & Coolant
      </h4>
      <div className="flex items-end gap-2 h-40">
        {monthlyConsumption.map((m) => {
          const isCurrent = m.month === "Mar";
          return (
            <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
              <span className={`text-[11px] font-semibold ${isCurrent ? "text-amber-600" : "text-foreground"}`}>
                {m.inserts}
              </span>
              <div className="w-full flex flex-col gap-0.5">
                <div
                  className={`w-full rounded-t transition-all duration-500 ${
                    isCurrent ? "bg-amber-500" : "bg-blue-400"
                  }`}
                  style={{ height: `${(m.inserts / maxInserts) * 110}px` }}
                />
                <div
                  className={`w-full rounded-b transition-all duration-500 ${
                    isCurrent ? "bg-amber-300" : "bg-blue-200"
                  }`}
                  style={{ height: `${(m.coolant / 10) * 20}px` }}
                />
              </div>
              <span className={`text-[11px] ${isCurrent ? "font-semibold text-amber-600" : "text-muted"}`}>
                {m.month}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex items-center gap-4 text-[11px] text-muted">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-blue-400" />
          Inserts (historical)
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-amber-500" />
          Inserts (current — +40%)
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-blue-200" />
          Coolant (pails)
        </div>
      </div>
    </div>
  );
}

function Alert3Chart() {
  const maxStock = 20;
  const points = stockDepletion.map((d, i) => ({
    x: (i / (stockDepletion.length - 1)) * 100,
    y: 100 - (d.stock / maxStock) * 100,
  }));
  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");
  const areaD = `${pathD} L 100 100 L 0 100 Z`;

  return (
    <div>
      <h4 className="text-xs font-medium text-muted uppercase tracking-wider mb-3">
        Projected Stock Depletion — Kennametal KCMX 060204
      </h4>
      <div className="relative">
        <svg viewBox="0 0 100 100" className="w-full h-44" preserveAspectRatio="none">
          <defs>
            <linearGradient id="depletionGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={areaD} fill="url(#depletionGrad)" />
          <path d={pathD} fill="none" stroke="#ef4444" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          {points.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="1.5" fill="#ef4444" vectorEffect="non-scaling-stroke" />
          ))}
          {/* Supplier ETA marker */}
          <line x1={87.5} y1={0} x2={87.5} y2={100} stroke="#3b82f6" strokeWidth="1" strokeDasharray="3,3" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="flex justify-between mt-1">
          {stockDepletion.map((d) => (
            <span key={d.day} className="text-[10px] text-muted">
              {d.day}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-4 text-[11px] text-muted">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-red-500" />
          Projected stock level
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-6 h-0 border-t-2 border-dashed border-blue-500" />
          Supplier restock ETA (Day 8)
        </div>
      </div>
    </div>
  );
}

const chartMap: Record<string, () => React.ReactNode> = {
  "alert-1": Alert1Chart,
  "alert-2": Alert2Chart,
  "alert-3": Alert3Chart,
};

export default function AlertsPage() {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleAcknowledge = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a))
    );
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Alerts</h1>
        <p className="text-muted text-sm mt-1">
          AI-detected anomalies and risk flags
        </p>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => {
          const isExpanded = expandedId === alert.id;
          const ChartComponent = chartMap[alert.id];

          return (
            <div
              key={alert.id}
              className={`bg-card-bg border border-border rounded-xl overflow-hidden border-l-4 ${severityBorder(
                alert.severity
              )} ${severityBg(alert.severity)} transition-all`}
            >
              <button
                onClick={() => setExpandedId(isExpanded ? null : alert.id)}
                className="w-full text-left px-5 py-4"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 shrink-0">
                    <SeverityIcon severity={alert.severity} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-sm text-foreground">
                        {alert.title}
                      </h3>
                      {!alert.acknowledged && (
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse-dot" />
                      )}
                    </div>
                    <p className="text-xs text-muted mt-0.5">
                      {alert.account} &middot; {alert.timestamp}
                    </p>
                    <p className="text-sm text-foreground/80 mt-2 leading-relaxed">
                      {alert.description}
                    </p>
                  </div>
                  <div className="shrink-0 flex items-center gap-3">
                    {!alert.acknowledged && (
                      <button
                        onClick={(e) => handleAcknowledge(alert.id, e)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border hover:bg-gray-50 text-xs font-medium text-muted hover:text-foreground transition-colors"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Acknowledge
                      </button>
                    )}
                    {alert.acknowledged && (
                      <span className="text-[11px] text-muted flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        Acknowledged
                      </span>
                    )}
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-muted" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-muted" />
                    )}
                  </div>
                </div>
              </button>

              {isExpanded && ChartComponent && (
                <div className="px-5 pb-5 pt-1 border-t border-border animate-fade-in">
                  <div className="bg-white rounded-lg border border-border p-5">
                    <ChartComponent />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
