"use client";

import { useState, useEffect, useRef } from "react";
import {
  X,
  Sparkles,
  CheckCircle2,
  XCircle,
  ExternalLink,
  ArrowRightLeft,
  TrendingUp,
  Shield,
  Truck,
  DollarSign,
  BarChart3,
} from "lucide-react";
import type { OrderLineItem } from "@/lib/types";

interface SupplierOption {
  name: string;
  stockQty: number | "Out of Stock";
  unitPrice: number;
  leadTime: string;
  leadTimeDays: number;
  fillRate: number;
  onTimeDelivery: number;
  moq: number;
  shippingCost: number;
  isPreferred: boolean;
  source: string;
  sourceDetail: string;
  lastChecked: string;
}

interface SupplierAnalysisModalProps {
  item: OrderLineItem;
  onClose: () => void;
  onConfirmReroute: () => void;
}

const supplierData: Record<string, SupplierOption[]> = {
  "KM-KCMX060204": [
    {
      name: "Kennametal",
      stockQty: "Out of Stock",
      unitPrice: 18.75,
      leadTime: "8-10 business days (backorder)",
      leadTimeDays: 10,
      fillRate: 82,
      onTimeDelivery: 89,
      moq: 10,
      shippingCost: 0,
      isPreferred: true,
      source: "Kennametal Partner API",
      sourceDetail: "Real-time inventory feed via EDI 846 transaction",
      lastChecked: "Mar 10, 2026 9:47 AM",
    },
    {
      name: "MSC Direct",
      stockQty: 200,
      unitPrice: 19.2,
      leadTime: "2 business days",
      leadTimeDays: 2,
      fillRate: 96,
      onTimeDelivery: 94,
      moq: 1,
      shippingCost: 12.5,
      isPreferred: false,
      source: "MSC Industrial API",
      sourceDetail: "mscdirect.com/api/v2/inventory — SKU 06204-KC",
      lastChecked: "Mar 10, 2026 9:47 AM",
    },
    {
      name: "Grainger Canada",
      stockQty: 45,
      unitPrice: 20.1,
      leadTime: "3-4 business days",
      leadTimeDays: 4,
      fillRate: 91,
      onTimeDelivery: 88,
      moq: 5,
      shippingCost: 15.0,
      isPreferred: false,
      source: "Grainger Catalog API",
      sourceDetail: "grainger.ca/api/product/availability — Item #5RR41",
      lastChecked: "Mar 10, 2026 9:47 AM",
    },
  ],
};

const fallbackSuppliers: SupplierOption[] = [
  {
    name: "Primary Supplier",
    stockQty: "Out of Stock",
    unitPrice: 0,
    leadTime: "Unknown",
    leadTimeDays: 14,
    fillRate: 80,
    onTimeDelivery: 85,
    moq: 10,
    shippingCost: 0,
    isPreferred: true,
    source: "Supplier EDI Feed",
    sourceDetail: "EDI 846 inventory transaction",
    lastChecked: "Mar 10, 2026 9:47 AM",
  },
  {
    name: "MSC Direct",
    stockQty: 200,
    unitPrice: 0,
    leadTime: "2-3 business days",
    leadTimeDays: 3,
    fillRate: 96,
    onTimeDelivery: 94,
    moq: 1,
    shippingCost: 12.5,
    isPreferred: false,
    source: "MSC Industrial API",
    sourceDetail: "mscdirect.com/api/v2/inventory",
    lastChecked: "Mar 10, 2026 9:47 AM",
  },
];

const reasoningSteps = [
  "Querying primary supplier inventory status...",
  "Primary supplier Kennametal reports 0 units — backorder ETA 8-10 business days.",
  "Scanning 3 alternate suppliers for SKU KM-KCMX060204...",
  "MSC Direct: 200 units in stock at $19.20/unit — 2 business day lead time.",
  "Grainger Canada: 45 units at $20.10/unit — 3-4 business day lead time.",
  "Analyzing total cost of ownership including shipping...",
  "MSC Direct total: ($19.20 × 20) + $12.50 shipping = $396.50 vs. Kennametal: $375.00 + 10 day wait.",
  "Customer Apex Manufacturing has a 6-day stockout window — only MSC Direct meets the timeline.",
  "Historical data: MSC Direct has 96% fill rate and 94% on-time delivery over past 12 months.",
  "Recommendation: Reroute to MSC Direct. $21.50 premium eliminates stockout risk and guarantees fulfillment within SLA.",
];

const sourcesUsed = [
  {
    name: "Kennametal Partner Portal API",
    type: "Supplier Inventory",
    detail: "EDI 846 real-time inventory feed. Last sync: 9:47 AM today.",
  },
  {
    name: "MSC Industrial Direct API",
    type: "Supplier Inventory",
    detail: "REST API v2 — product availability endpoint. Response time: 340ms.",
  },
  {
    name: "Grainger Canada Catalog API",
    type: "Supplier Inventory",
    detail: "Product availability API. Response time: 520ms.",
  },
];

export default function SupplierAnalysisModal({
  item,
  onClose,
  onConfirmReroute,
}: SupplierAnalysisModalProps) {
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const reasoningRef = useRef<HTMLDivElement>(null);
  const suppliers = supplierData[item.sku] || fallbackSuppliers;
  const recommended = suppliers.find((s) => s.name === "MSC Direct") || suppliers[1];

  useEffect(() => {
    if (visibleSteps < reasoningSteps.length) {
      const delay = visibleSteps === 0 ? 400 : 600 + Math.random() * 500;
      const timer = setTimeout(() => {
        setVisibleSteps((v) => v + 1);
        reasoningRef.current?.scrollTo({
          top: reasoningRef.current.scrollHeight,
          behavior: "smooth",
        });
      }, delay);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setAnalysisComplete(true), 500);
      return () => clearTimeout(timer);
    }
  }, [visibleSteps]);

  const bestPrice = Math.min(
    ...suppliers.map((s) => (typeof s.stockQty === "number" ? s.unitPrice : Infinity))
  );
  const bestLead = Math.min(
    ...suppliers.map((s) => (typeof s.stockQty === "number" ? s.leadTimeDays : Infinity))
  );
  const bestFill = Math.max(...suppliers.map((s) => s.fillRate));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative bg-card-bg rounded-xl shadow-2xl w-[880px] max-h-[88vh] overflow-hidden flex flex-col animate-fade-in border border-border">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-border bg-surface/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-accent/10 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-accent" />
            </div>
            <div>
              <h2 className="font-bold text-foreground text-[14px]">
                AI Supplier Analysis
              </h2>
              <p className="text-[11px] text-muted">
                {item.description} — Qty {item.qty}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded hover:bg-surface flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-muted" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* AI Reasoning Stream */}
          <div className="px-5 py-4 border-b border-border">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted mb-2.5 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              AI Reasoning
            </h3>
            <div
              ref={reasoningRef}
              className="bg-foreground/[0.03] rounded-lg border border-border p-3.5 max-h-44 overflow-y-auto font-mono text-[12px] leading-relaxed space-y-1"
            >
              {reasoningSteps.slice(0, visibleSteps).map((step, i) => {
                const isLatest = i === visibleSteps - 1 && visibleSteps < reasoningSteps.length;
                const isRecommendation = step.startsWith("Recommendation:");
                return (
                  <div
                    key={i}
                    className={`animate-fade-in flex gap-2 ${
                      isRecommendation
                        ? "text-success font-semibold"
                        : isLatest
                        ? "text-foreground"
                        : "text-muted"
                    }`}
                  >
                    <span className="text-muted/40 select-none shrink-0 w-4 text-right tabular-nums">
                      {i + 1}.
                    </span>
                    <span>{step}</span>
                  </div>
                );
              })}
              {visibleSteps < reasoningSteps.length && (
                <div className="flex items-center gap-2 text-accent">
                  <span className="w-4" />
                  <span className="inline-block w-1.5 h-4 bg-accent animate-pulse rounded-sm" />
                </div>
              )}
            </div>
          </div>

          {/* Supplier Comparison Table */}
          {visibleSteps >= 5 && (
            <div className="px-5 py-4 border-b border-border animate-fade-in">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted mb-2.5 flex items-center gap-1.5">
                <BarChart3 className="w-3 h-3" />
                Supplier Comparison
              </h3>
              <div className="border border-border rounded-lg overflow-hidden">
                <table className="w-full text-[12px]">
                  <thead>
                    <tr className="bg-surface">
                      <th className="px-3 py-2 text-left text-[10px] uppercase tracking-[0.1em] text-muted font-semibold">
                        Supplier
                      </th>
                      <th className="px-3 py-2 text-center text-[10px] uppercase tracking-[0.1em] text-muted font-semibold">
                        <div className="flex items-center justify-center gap-1">
                          <DollarSign className="w-3 h-3" /> Price
                        </div>
                      </th>
                      <th className="px-3 py-2 text-center text-[10px] uppercase tracking-[0.1em] text-muted font-semibold">
                        <div className="flex items-center justify-center gap-1">
                          <Truck className="w-3 h-3" /> Lead Time
                        </div>
                      </th>
                      <th className="px-3 py-2 text-center text-[10px] uppercase tracking-[0.1em] text-muted font-semibold">
                        Stock
                      </th>
                      <th className="px-3 py-2 text-center text-[10px] uppercase tracking-[0.1em] text-muted font-semibold">
                        <div className="flex items-center justify-center gap-1">
                          <TrendingUp className="w-3 h-3" /> Fill Rate
                        </div>
                      </th>
                      <th className="px-3 py-2 text-center text-[10px] uppercase tracking-[0.1em] text-muted font-semibold">
                        <div className="flex items-center justify-center gap-1">
                          <Shield className="w-3 h-3" /> On-Time
                        </div>
                      </th>
                      <th className="px-3 py-2 text-center text-[10px] uppercase tracking-[0.1em] text-muted font-semibold">
                        Total Cost
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {suppliers.map((s) => {
                      const isRec = s.name === recommended.name;
                      const totalCost =
                        typeof s.stockQty === "number"
                          ? s.unitPrice * item.qty + s.shippingCost
                          : null;
                      const inStock = typeof s.stockQty === "number";
                      return (
                        <tr
                          key={s.name}
                          className={`border-t border-border ${
                            isRec ? "bg-success-light/40" : ""
                          }`}
                        >
                          <td className="px-3 py-2.5">
                            <div className="flex items-center gap-1.5">
                              <span className="font-semibold text-foreground">
                                {s.name}
                              </span>
                              {s.isPreferred && (
                                <span className="text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-surface text-muted border border-border">
                                  Current
                                </span>
                              )}
                              {isRec && (
                                <span className="text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-success-light text-success border border-emerald-200">
                                  Recommended
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-3 py-2.5 text-center">
                            <span
                              className={`font-semibold tabular-nums ${
                                inStock && s.unitPrice === bestPrice
                                  ? "text-success"
                                  : !inStock
                                  ? "text-muted line-through"
                                  : "text-foreground"
                              }`}
                            >
                              ${s.unitPrice.toFixed(2)}
                            </span>
                          </td>
                          <td className="px-3 py-2.5 text-center">
                            <span
                              className={`text-[11px] ${
                                inStock && s.leadTimeDays === bestLead
                                  ? "text-success font-semibold"
                                  : !inStock
                                  ? "text-danger"
                                  : "text-foreground"
                              }`}
                            >
                              {s.leadTime}
                            </span>
                          </td>
                          <td className="px-3 py-2.5 text-center">
                            {inStock ? (
                              <div className="flex items-center justify-center gap-1 text-success">
                                <CheckCircle2 className="w-3 h-3" />
                                <span className="text-[11px] font-semibold tabular-nums">
                                  {s.stockQty}
                                </span>
                              </div>
                            ) : (
                              <div className="flex items-center justify-center gap-1 text-danger">
                                <XCircle className="w-3 h-3" />
                                <span className="text-[11px] font-bold">
                                  None
                                </span>
                              </div>
                            )}
                          </td>
                          <td className="px-3 py-2.5 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <div className="w-12 h-1.5 bg-border rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${
                                    s.fillRate === bestFill
                                      ? "bg-success"
                                      : s.fillRate >= 90
                                      ? "bg-accent"
                                      : "bg-muted"
                                  }`}
                                  style={{ width: `${s.fillRate}%` }}
                                />
                              </div>
                              <span className="text-[11px] text-muted tabular-nums">
                                {s.fillRate}%
                              </span>
                            </div>
                          </td>
                          <td className="px-3 py-2.5 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <div className="w-12 h-1.5 bg-border rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${
                                    s.onTimeDelivery >= 93
                                      ? "bg-success"
                                      : s.onTimeDelivery >= 88
                                      ? "bg-accent"
                                      : "bg-muted"
                                  }`}
                                  style={{ width: `${s.onTimeDelivery}%` }}
                                />
                              </div>
                              <span className="text-[11px] text-muted tabular-nums">
                                {s.onTimeDelivery}%
                              </span>
                            </div>
                          </td>
                          <td className="px-3 py-2.5 text-center">
                            {totalCost ? (
                              <span
                                className={`font-bold tabular-nums ${
                                  isRec ? "text-success" : "text-foreground"
                                }`}
                              >
                                ${totalCost.toFixed(2)}
                              </span>
                            ) : (
                              <span className="text-[11px] text-muted">N/A</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Cost Impact Callout */}
              <div className="mt-2.5 flex items-center gap-2.5 px-3.5 py-2.5 bg-accent-light/50 border border-accent/20 rounded-lg">
                <DollarSign className="w-4 h-4 text-accent shrink-0" />
                <p className="text-[11px] text-foreground">
                  <strong className="text-accent">Cost impact:</strong> Rerouting to {recommended.name}{" "}
                  adds ${((recommended.unitPrice - item.unitPrice) * item.qty + recommended.shippingCost).toFixed(2)}{" "}
                  to this order but eliminates the risk of a production line
                  stockout at Apex Manufacturing, which historically costs
                  $2,400+ per day in downtime.
                </p>
              </div>
            </div>
          )}

          {/* Sources */}
          {analysisComplete && (
            <div className="px-5 py-4 animate-fade-in">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted mb-2.5 flex items-center gap-1.5">
                <ExternalLink className="w-3 h-3" />
                Sources
              </h3>
              <div className="space-y-1.5">
                {sourcesUsed.map((src) => (
                  <div
                    key={src.name}
                    className="flex items-start gap-2.5 px-3 py-2 bg-surface/60 rounded border border-border"
                  >
                    <div className="w-6 h-6 rounded flex items-center justify-center shrink-0 mt-0.5 bg-violet-100 text-violet-600">
                      <ExternalLink className="w-3 h-3" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-[12px] font-semibold text-foreground">
                          {src.name}
                        </p>
                        <span className="text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-surface text-muted border border-border">
                          {src.type}
                        </span>
                      </div>
                      <p className="text-[11px] text-muted mt-0.5 font-mono">
                        {src.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3.5 border-t border-border bg-surface/50 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-3 py-2 text-[12px] text-muted hover:text-foreground font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirmReroute();
              onClose();
            }}
            disabled={!analysisComplete}
            className="px-4 py-2 rounded bg-success hover:bg-emerald-800 disabled:bg-border disabled:text-muted disabled:cursor-not-allowed text-white font-bold text-[12px] transition-colors flex items-center gap-2"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            Confirm Reroute to {recommended.name}
          </button>
        </div>
      </div>
    </div>
  );
}
