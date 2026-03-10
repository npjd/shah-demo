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
    icon: "api",
    detail: "EDI 846 real-time inventory feed. Last sync: 9:47 AM today.",
  },
  {
    name: "MSC Industrial Direct API",
    type: "Supplier Inventory",
    icon: "api",
    detail: "REST API v2 — product availability endpoint. Response time: 340ms.",
  },
  {
    name: "Grainger Canada Catalog API",
    type: "Supplier Inventory",
    icon: "api",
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
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-[900px] max-h-[90vh] overflow-hidden flex flex-col animate-fade-in">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">
                AI Supplier Analysis
              </h2>
              <p className="text-xs text-muted">
                {item.description} — Qty {item.qty}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-muted" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* AI Reasoning Stream */}
          <div className="px-6 py-4 border-b border-border">
            <h3 className="text-xs font-medium uppercase tracking-wider text-muted mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              AI Reasoning
            </h3>
            <div
              ref={reasoningRef}
              className="bg-slate-50 rounded-lg border border-slate-200 p-4 max-h-48 overflow-y-auto font-mono text-[13px] leading-relaxed space-y-1.5"
            >
              {reasoningSteps.slice(0, visibleSteps).map((step, i) => {
                const isLatest = i === visibleSteps - 1 && visibleSteps < reasoningSteps.length;
                const isRecommendation = step.startsWith("Recommendation:");
                return (
                  <div
                    key={i}
                    className={`animate-fade-in flex gap-2 ${
                      isRecommendation
                        ? "text-emerald-700 font-medium"
                        : isLatest
                        ? "text-foreground"
                        : "text-muted"
                    }`}
                  >
                    <span className="text-muted/50 select-none shrink-0 w-4 text-right">
                      {i + 1}.
                    </span>
                    <span>{step}</span>
                  </div>
                );
              })}
              {visibleSteps < reasoningSteps.length && (
                <div className="flex items-center gap-2 text-blue-500">
                  <span className="w-4" />
                  <span className="inline-block w-1.5 h-4 bg-blue-500 animate-pulse rounded-sm" />
                </div>
              )}
            </div>
          </div>

          {/* Supplier Comparison Chart */}
          {visibleSteps >= 5 && (
            <div className="px-6 py-4 border-b border-border animate-fade-in">
              <h3 className="text-xs font-medium uppercase tracking-wider text-muted mb-3 flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5" />
                Supplier Comparison
              </h3>
              <div className="border border-border rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-4 py-2.5 text-left text-[11px] uppercase tracking-wider text-muted font-medium">
                        Supplier
                      </th>
                      <th className="px-4 py-2.5 text-center text-[11px] uppercase tracking-wider text-muted font-medium">
                        <div className="flex items-center justify-center gap-1">
                          <DollarSign className="w-3 h-3" /> Unit Price
                        </div>
                      </th>
                      <th className="px-4 py-2.5 text-center text-[11px] uppercase tracking-wider text-muted font-medium">
                        <div className="flex items-center justify-center gap-1">
                          <Truck className="w-3 h-3" /> Lead Time
                        </div>
                      </th>
                      <th className="px-4 py-2.5 text-center text-[11px] uppercase tracking-wider text-muted font-medium">
                        Stock
                      </th>
                      <th className="px-4 py-2.5 text-center text-[11px] uppercase tracking-wider text-muted font-medium">
                        <div className="flex items-center justify-center gap-1">
                          <TrendingUp className="w-3 h-3" /> Fill Rate
                        </div>
                      </th>
                      <th className="px-4 py-2.5 text-center text-[11px] uppercase tracking-wider text-muted font-medium">
                        <div className="flex items-center justify-center gap-1">
                          <Shield className="w-3 h-3" /> On-Time
                        </div>
                      </th>
                      <th className="px-4 py-2.5 text-center text-[11px] uppercase tracking-wider text-muted font-medium">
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
                            isRec ? "bg-emerald-50/60" : ""
                          }`}
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-foreground">
                                {s.name}
                              </span>
                              {s.isPreferred && (
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-gray-200 text-muted font-medium">
                                  Current
                                </span>
                              )}
                              {isRec && (
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-200 text-emerald-800 font-medium">
                                  Recommended
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span
                              className={`font-medium ${
                                inStock && s.unitPrice === bestPrice
                                  ? "text-emerald-600"
                                  : !inStock
                                  ? "text-muted line-through"
                                  : "text-foreground"
                              }`}
                            >
                              ${s.unitPrice.toFixed(2)}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span
                              className={`text-xs ${
                                inStock && s.leadTimeDays === bestLead
                                  ? "text-emerald-600 font-medium"
                                  : !inStock
                                  ? "text-red-500"
                                  : "text-foreground"
                              }`}
                            >
                              {s.leadTime}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {inStock ? (
                              <div className="flex items-center justify-center gap-1 text-emerald-600">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span className="text-xs font-medium">
                                  {s.stockQty} units
                                </span>
                              </div>
                            ) : (
                              <div className="flex items-center justify-center gap-1 text-red-500">
                                <XCircle className="w-3.5 h-3.5" />
                                <span className="text-xs font-medium">
                                  Out of Stock
                                </span>
                              </div>
                            )}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <div className="w-14 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${
                                    s.fillRate === bestFill
                                      ? "bg-emerald-500"
                                      : s.fillRate >= 90
                                      ? "bg-blue-500"
                                      : "bg-amber-500"
                                  }`}
                                  style={{ width: `${s.fillRate}%` }}
                                />
                              </div>
                              <span className="text-xs text-muted">
                                {s.fillRate}%
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <div className="w-14 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${
                                    s.onTimeDelivery >= 93
                                      ? "bg-emerald-500"
                                      : s.onTimeDelivery >= 88
                                      ? "bg-blue-500"
                                      : "bg-amber-500"
                                  }`}
                                  style={{ width: `${s.onTimeDelivery}%` }}
                                />
                              </div>
                              <span className="text-xs text-muted">
                                {s.onTimeDelivery}%
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {totalCost ? (
                              <span
                                className={`font-semibold ${
                                  isRec ? "text-emerald-700" : "text-foreground"
                                }`}
                              >
                                ${totalCost.toFixed(2)}
                              </span>
                            ) : (
                              <span className="text-xs text-muted">N/A</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Cost delta callout */}
              <div className="mt-3 flex items-center gap-3 px-4 py-2.5 bg-blue-50 border border-blue-100 rounded-lg">
                <DollarSign className="w-4 h-4 text-blue-600 shrink-0" />
                <p className="text-xs text-blue-800">
                  <strong>Cost impact:</strong> Rerouting to {recommended.name}{" "}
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
            <div className="px-6 py-4 animate-fade-in">
              <h3 className="text-xs font-medium uppercase tracking-wider text-muted mb-3 flex items-center gap-1.5">
                <ExternalLink className="w-3.5 h-3.5" />
                Sources
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {sourcesUsed.map((src) => (
                  <div
                    key={src.name}
                    className="flex items-start gap-3 px-3 py-2.5 bg-gray-50 rounded-lg border border-gray-100"
                  >
                    <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 mt-0.5 bg-violet-100 text-violet-600">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-foreground">
                          {src.name}
                        </p>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-gray-200 text-muted font-medium">
                          {src.type}
                        </span>
                      </div>
                      <p className="text-xs text-muted mt-0.5 font-mono">
                        {src.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer with action */}
        <div className="px-6 py-4 border-t border-border bg-gray-50 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-muted hover:text-foreground transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirmReroute();
              onClose();
            }}
            disabled={!analysisComplete}
            className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium text-sm transition-colors flex items-center gap-2"
          >
            <ArrowRightLeft className="w-4 h-4" />
            Confirm Reroute to {recommended.name}
          </button>
        </div>
      </div>
    </div>
  );
}
