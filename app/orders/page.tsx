"use client";

import { useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  ArrowRightLeft,
  Loader2,
  ChevronDown,
  ChevronRight,
  Truck,
  Clock,
  Package,
} from "lucide-react";
import { orders as initialOrders } from "@/lib/mock-data";
import type { Order, OrderLineItem } from "@/lib/types";
import SupplierAnalysisModal from "@/components/supplier-analysis-modal";

function StatusBadge({ status }: { status: Order["status"] }) {
  const config = {
    pending_review: {
      label: "Pending Review",
      classes: "bg-warning-light text-warning border-amber-200",
    },
    approved: {
      label: "Approved",
      classes: "bg-accent-light text-accent border-amber-200",
    },
    supplier_check: {
      label: "Supplier Check",
      classes: "bg-violet-50 text-violet-700 border-violet-200",
    },
    submitted: {
      label: "Submitted",
      classes: "bg-success-light text-success border-emerald-200",
    },
  };
  const c = config[status];
  return (
    <span
      className={`text-[10px] font-bold uppercase tracking-[0.05em] px-2 py-0.5 rounded border ${c.classes}`}
    >
      {c.label}
    </span>
  );
}

function SupplierStatusIcon({ item }: { item: OrderLineItem }) {
  if (item.rerouted) {
    return (
      <div className="flex items-center gap-1.5 text-success">
        <CheckCircle2 className="w-3.5 h-3.5" />
        <span className="text-[11px] font-semibold">
          Rerouted → {item.alternateSupplier}
        </span>
      </div>
    );
  }

  switch (item.supplierStatus) {
    case "in_stock":
      return (
        <div className="flex items-center gap-1.5 text-success">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span className="text-[11px] font-medium">In Stock</span>
        </div>
      );
    case "low_stock":
      return (
        <div className="flex items-center gap-1.5 text-amber-600">
          <Clock className="w-3.5 h-3.5" />
          <span className="text-[11px] font-medium">Low Stock</span>
        </div>
      );
    case "out_of_stock":
      return (
        <div className="flex items-center gap-1.5 text-danger">
          <AlertCircle className="w-3.5 h-3.5" />
          <span className="text-[11px] font-bold">Out of Stock</span>
        </div>
      );
  }
}

export default function OrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [expandedId, setExpandedId] = useState<string | null>("order-1");
  const [checkingStock, setCheckingStock] = useState<Record<string, boolean>>({});
  const [stockChecked, setStockChecked] = useState<Record<string, boolean>>({
    "order-1": true,
  });
  const [analysisTarget, setAnalysisTarget] = useState<{
    orderId: string;
    itemIdx: number;
    item: OrderLineItem;
  } | null>(null);

  const handleCheckStock = (orderId: string) => {
    setCheckingStock((prev) => ({ ...prev, [orderId]: true }));
    setTimeout(() => {
      setCheckingStock((prev) => ({ ...prev, [orderId]: false }));
      setStockChecked((prev) => ({ ...prev, [orderId]: true }));
    }, 2000);
  };

  const handleReroute = (orderId: string, lineItemIdx: number) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const newItems = [...o.lineItems];
        newItems[lineItemIdx] = { ...newItems[lineItemIdx], rerouted: true };
        return { ...o, lineItems: newItems };
      })
    );
  };

  return (
    <div className="p-6 max-w-[1200px]">
      <div className="mb-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted mb-1">
          Fulfillment
        </p>
        <h1 className="text-xl font-bold text-foreground">Orders</h1>
      </div>

      <div className="space-y-2.5">
        {orders.map((order) => {
          const isExpanded = expandedId === order.id;
          const isChecking = checkingStock[order.id];
          const isChecked = stockChecked[order.id];

          return (
            <div
              key={order.id}
              className="bg-card-bg border border-border rounded-lg overflow-hidden"
            >
              {/* Order Header */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : order.id)}
                className="w-full px-4 py-3.5 flex items-center gap-3 hover:bg-surface/40 transition-colors text-left"
              >
                {isExpanded ? (
                  <ChevronDown className="w-3.5 h-3.5 text-muted shrink-0" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-muted shrink-0" />
                )}
                <Package className="w-4 h-4 text-muted shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[13px] text-foreground font-mono">
                      {order.poNumber}
                    </span>
                    <StatusBadge status={order.status} />
                  </div>
                  <p className="text-[11px] text-muted mt-0.5">{order.customer}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[13px] font-bold text-foreground tabular-nums">
                    ${order.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-[10px] text-muted tabular-nums">{order.date}</p>
                </div>
              </button>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="border-t border-border animate-fade-in">
                  {/* Stock Check CTA */}
                  {!isChecked && !isChecking && (
                    <div className="px-4 py-2.5 bg-accent-light/50 border-b border-amber-200/60 flex items-center justify-between">
                      <p className="text-[12px] text-accent font-medium">
                        Ready to verify supplier stock for {order.lineItems.length} items
                      </p>
                      <button
                        onClick={() => handleCheckStock(order.id)}
                        className="px-3 py-1.5 rounded bg-accent hover:bg-accent-hover text-white text-[11px] font-bold transition-colors flex items-center gap-1.5"
                      >
                        <Truck className="w-3 h-3" />
                        Check Supplier Stock
                      </button>
                    </div>
                  )}

                  {/* Loading State */}
                  {isChecking && (
                    <div className="px-4 py-2.5 bg-violet-50 border-b border-violet-100 flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-violet-600" />
                      <span className="text-[12px] text-violet-700 font-semibold">
                        Checking supplier inventory across{" "}
                        {order.lineItems.length} items...
                      </span>
                    </div>
                  )}

                  {/* Line Items Table */}
                  <table className="w-full text-[13px]">
                    <thead>
                      <tr className="bg-surface text-left">
                        <th className="px-4 py-2 text-[10px] uppercase tracking-[0.1em] text-muted font-semibold">
                          Item
                        </th>
                        <th className="px-4 py-2 text-[10px] uppercase tracking-[0.1em] text-muted font-semibold text-right">
                          Qty
                        </th>
                        <th className="px-4 py-2 text-[10px] uppercase tracking-[0.1em] text-muted font-semibold">
                          Supplier
                        </th>
                        <th className="px-4 py-2 text-[10px] uppercase tracking-[0.1em] text-muted font-semibold">
                          Stock Status
                        </th>
                        <th className="px-4 py-2 text-[10px] uppercase tracking-[0.1em] text-muted font-semibold text-right">
                          Total
                        </th>
                        <th className="px-4 py-2 text-[10px] uppercase tracking-[0.1em] text-muted font-semibold" />
                      </tr>
                    </thead>
                    <tbody>
                      {order.lineItems.map((item, idx) => (
                        <tr
                          key={idx}
                          className={`border-t border-border ${
                            item.supplierStatus === "out_of_stock" &&
                            !item.rerouted
                              ? "bg-danger-light/40"
                              : ""
                          }`}
                        >
                          <td className="px-4 py-2.5">
                            <p className="text-foreground font-medium text-[13px]">
                              {item.description}
                            </p>
                            <p className="text-[10px] font-mono text-muted mt-0.5">
                              {item.sku}
                            </p>
                          </td>
                          <td className="px-4 py-2.5 text-right text-foreground tabular-nums font-medium">
                            {item.qty}
                          </td>
                          <td className="px-4 py-2.5 text-foreground text-[12px]">
                            {item.rerouted
                              ? item.alternateSupplier
                              : item.primarySupplier}
                          </td>
                          <td className="px-4 py-2.5">
                            {isChecked || isChecking ? (
                              isChecking ? (
                                <div className="w-20 h-4 rounded animate-shimmer" />
                              ) : (
                                <SupplierStatusIcon item={item} />
                              )
                            ) : (
                              <span className="text-[11px] text-muted">—</span>
                            )}
                          </td>
                          <td className="px-4 py-2.5 text-right font-semibold text-foreground tabular-nums">
                            ${item.total.toFixed(2)}
                          </td>
                          <td className="px-4 py-2.5">
                            {isChecked &&
                              item.supplierStatus === "out_of_stock" &&
                              !item.rerouted && (
                                <button
                                  onClick={() =>
                                    setAnalysisTarget({
                                      orderId: order.id,
                                      itemIdx: idx,
                                      item,
                                    })
                                  }
                                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-accent hover:bg-accent-hover text-white text-[11px] font-bold transition-colors"
                                >
                                  <ArrowRightLeft className="w-3 h-3" />
                                  Analyze & Reroute
                                </button>
                              )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Stock Issue Alert */}
                  {isChecked &&
                    order.lineItems.some(
                      (i) => i.supplierStatus === "out_of_stock" && !i.rerouted
                    ) && (
                      <div className="px-4 py-2.5 bg-danger-light border-t border-red-200">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-danger mt-0.5 shrink-0" />
                          <div>
                            <p className="text-[12px] font-bold text-red-900">
                              Supplier Stock Issue Detected
                            </p>
                            <p className="text-[11px] text-red-700 mt-0.5">
                              {
                                order.lineItems.find(
                                  (i) => i.supplierStatus === "out_of_stock"
                                )?.description
                              }{" "}
                              — 0 units at{" "}
                              {
                                order.lineItems.find(
                                  (i) => i.supplierStatus === "out_of_stock"
                                )?.primarySupplier
                              }
                              .{" "}
                              {
                                order.lineItems.find(
                                  (i) => i.supplierStatus === "out_of_stock"
                                )?.alternateSupplier
                              }{" "}
                              has stock available (
                              {
                                order.lineItems.find(
                                  (i) => i.supplierStatus === "out_of_stock"
                                )?.alternateLeadTime
                              }
                              ).
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {analysisTarget && (
        <SupplierAnalysisModal
          item={analysisTarget.item}
          onClose={() => setAnalysisTarget(null)}
          onConfirmReroute={() =>
            handleReroute(analysisTarget.orderId, analysisTarget.itemIdx)
          }
        />
      )}
    </div>
  );
}
