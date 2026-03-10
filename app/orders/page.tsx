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
      classes: "bg-amber-100 text-amber-700",
    },
    approved: {
      label: "Approved",
      classes: "bg-blue-100 text-blue-700",
    },
    supplier_check: {
      label: "Supplier Verification",
      classes: "bg-purple-100 text-purple-700",
    },
    submitted: {
      label: "Submitted",
      classes: "bg-emerald-100 text-emerald-700",
    },
  };
  const c = config[status];
  return (
    <span
      className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${c.classes}`}
    >
      {c.label}
    </span>
  );
}

function SupplierStatusIcon({ item }: { item: OrderLineItem }) {
  if (item.rerouted) {
    return (
      <div className="flex items-center gap-1.5 text-emerald-600">
        <CheckCircle2 className="w-4 h-4" />
        <span className="text-xs font-medium">
          Rerouted to {item.alternateSupplier}
        </span>
      </div>
    );
  }

  switch (item.supplierStatus) {
    case "in_stock":
      return (
        <div className="flex items-center gap-1.5 text-emerald-600">
          <CheckCircle2 className="w-4 h-4" />
          <span className="text-xs">In Stock</span>
        </div>
      );
    case "low_stock":
      return (
        <div className="flex items-center gap-1.5 text-amber-600">
          <Clock className="w-4 h-4" />
          <span className="text-xs">Low Stock</span>
        </div>
      );
    case "out_of_stock":
      return (
        <div className="flex items-center gap-1.5 text-red-600">
          <AlertCircle className="w-4 h-4" />
          <span className="text-xs font-medium">Out of Stock</span>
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
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Orders</h1>
        <p className="text-muted text-sm mt-1">
          Approved orders with supplier stock verification
        </p>
      </div>

      <div className="space-y-3">
        {orders.map((order) => {
          const isExpanded = expandedId === order.id;
          const isChecking = checkingStock[order.id];
          const isChecked = stockChecked[order.id];

          return (
            <div
              key={order.id}
              className="bg-card-bg border border-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setExpandedId(isExpanded ? null : order.id)}
                className="w-full px-5 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors text-left"
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-muted shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-muted shrink-0" />
                )}
                <Package className="w-5 h-5 text-muted shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-foreground">
                      {order.poNumber}
                    </span>
                    <StatusBadge status={order.status} />
                  </div>
                  <p className="text-xs text-muted mt-0.5">{order.customer}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-semibold text-foreground">
                    ${order.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-[11px] text-muted">{order.date}</p>
                </div>
              </button>

              {isExpanded && (
                <div className="border-t border-border animate-fade-in">
                  {!isChecked && !isChecking && (
                    <div className="px-5 py-3 bg-blue-50 border-b border-blue-100 flex items-center justify-between">
                      <p className="text-sm text-blue-700">
                        Ready to verify supplier stock for {order.lineItems.length} items
                      </p>
                      <button
                        onClick={() => handleCheckStock(order.id)}
                        className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-colors flex items-center gap-1.5"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        Check Supplier Stock
                      </button>
                    </div>
                  )}

                  {isChecking && (
                    <div className="px-5 py-3 bg-purple-50 border-b border-purple-100 flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-purple-600" />
                      <span className="text-sm text-purple-700 font-medium">
                        Checking supplier inventory across{" "}
                        {order.lineItems.length} items...
                      </span>
                    </div>
                  )}

                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 text-left">
                        <th className="px-5 py-2 text-[11px] uppercase tracking-wider text-muted font-medium">
                          Item
                        </th>
                        <th className="px-5 py-2 text-[11px] uppercase tracking-wider text-muted font-medium text-right">
                          Qty
                        </th>
                        <th className="px-5 py-2 text-[11px] uppercase tracking-wider text-muted font-medium">
                          Supplier
                        </th>
                        <th className="px-5 py-2 text-[11px] uppercase tracking-wider text-muted font-medium">
                          Stock Status
                        </th>
                        <th className="px-5 py-2 text-[11px] uppercase tracking-wider text-muted font-medium text-right">
                          Total
                        </th>
                        <th className="px-5 py-2 text-[11px] uppercase tracking-wider text-muted font-medium" />
                      </tr>
                    </thead>
                    <tbody>
                      {order.lineItems.map((item, idx) => (
                        <tr
                          key={idx}
                          className={`border-t border-border ${
                            item.supplierStatus === "out_of_stock" &&
                            !item.rerouted
                              ? "bg-red-50/50"
                              : ""
                          }`}
                        >
                          <td className="px-5 py-3">
                            <p className="text-foreground font-medium">
                              {item.description}
                            </p>
                            <p className="text-[11px] font-mono text-muted mt-0.5">
                              {item.sku}
                            </p>
                          </td>
                          <td className="px-5 py-3 text-right text-foreground">
                            {item.qty}
                          </td>
                          <td className="px-5 py-3 text-foreground text-xs">
                            {item.rerouted
                              ? item.alternateSupplier
                              : item.primarySupplier}
                          </td>
                          <td className="px-5 py-3">
                            {isChecked || isChecking ? (
                              isChecking ? (
                                <div className="w-20 h-4 rounded animate-shimmer" />
                              ) : (
                                <SupplierStatusIcon item={item} />
                              )
                            ) : (
                              <span className="text-xs text-muted">—</span>
                            )}
                          </td>
                          <td className="px-5 py-3 text-right font-medium text-foreground">
                            ${item.total.toFixed(2)}
                          </td>
                          <td className="px-5 py-3">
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
                                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-colors"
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

                  {isChecked &&
                    order.lineItems.some(
                      (i) => i.supplierStatus === "out_of_stock" && !i.rerouted
                    ) && (
                      <div className="px-5 py-3 bg-red-50 border-t border-red-100">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-red-800">
                              Supplier Stock Issue Detected
                            </p>
                            <p className="text-xs text-red-600 mt-0.5">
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
