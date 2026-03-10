"use client";

import { useState } from "react";
import { CheckCircle, Loader2 } from "lucide-react";
import type { ParsedOrder } from "@/lib/types";

interface ParsedOrderFormProps {
  order: ParsedOrder;
}

export default function ParsedOrderForm({ order }: ParsedOrderFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="animate-fade-in bg-success-light border border-emerald-200 rounded-lg p-5 text-center">
        <CheckCircle className="w-8 h-8 text-success mx-auto mb-2" />
        <h3 className="font-bold text-success text-base">
          Order Submitted to ERP
        </h3>
        <p className="text-emerald-700 text-[13px] mt-1">
          {order.poNumber} for {order.customer} — {order.lineItems.length} line
          items, ${order.subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </p>
        <p className="text-emerald-600/70 text-[11px] mt-2">
          Supplier stock verification will begin automatically
        </p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-foreground text-[13px]">Parsed ERP Entry</h3>
        <span className="text-[10px] font-bold uppercase tracking-[0.08em] px-2 py-0.5 rounded bg-accent-light text-accent border border-accent/20">
          AI Extracted
        </span>
      </div>

      {/* Order Metadata */}
      <div className="grid grid-cols-2 gap-2.5 mb-3">
        <div className="bg-surface rounded p-2.5">
          <label className="text-[10px] uppercase tracking-[0.1em] text-muted font-semibold">
            Customer
          </label>
          <p className="text-[13px] font-semibold text-foreground mt-0.5">
            {order.customer}
          </p>
        </div>
        <div className="bg-surface rounded p-2.5">
          <label className="text-[10px] uppercase tracking-[0.1em] text-muted font-semibold">
            PO Number
          </label>
          <p className="text-[13px] font-semibold text-foreground mt-0.5 font-mono">
            {order.poNumber}
          </p>
        </div>
        <div className="bg-surface rounded p-2.5">
          <label className="text-[10px] uppercase tracking-[0.1em] text-muted font-semibold">
            Ship To
          </label>
          <p className="text-[12px] text-foreground mt-0.5">{order.shipTo}</p>
        </div>
        <div className="bg-surface rounded p-2.5">
          <label className="text-[10px] uppercase tracking-[0.1em] text-muted font-semibold">
            Date
          </label>
          <p className="text-[13px] text-foreground mt-0.5 tabular-nums">{order.date}</p>
        </div>
      </div>

      {/* Line Items Table */}
      <div className="border border-border rounded-lg overflow-hidden mb-3">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="bg-surface text-left">
              <th className="px-3 py-2 text-[10px] uppercase tracking-[0.1em] text-muted font-semibold">
                SKU
              </th>
              <th className="px-3 py-2 text-[10px] uppercase tracking-[0.1em] text-muted font-semibold">
                Description
              </th>
              <th className="px-3 py-2 text-[10px] uppercase tracking-[0.1em] text-muted font-semibold text-right">
                Qty
              </th>
              <th className="px-3 py-2 text-[10px] uppercase tracking-[0.1em] text-muted font-semibold text-right">
                Unit Price
              </th>
              <th className="px-3 py-2 text-[10px] uppercase tracking-[0.1em] text-muted font-semibold text-right">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {order.lineItems.map((item, i) => (
              <tr
                key={i}
                className="border-t border-border hover:bg-surface/40"
              >
                <td className="px-3 py-2 font-mono text-[11px] text-muted">
                  {item.sku}
                </td>
                <td className="px-3 py-2 text-foreground">{item.description}</td>
                <td className="px-3 py-2 text-right text-foreground tabular-nums font-medium">
                  {item.qty}
                </td>
                <td className="px-3 py-2 text-right text-foreground tabular-nums">
                  ${item.unitPrice.toFixed(2)}
                </td>
                <td className="px-3 py-2 text-right font-semibold text-foreground tabular-nums">
                  ${item.total.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-border bg-surface">
              <td colSpan={4} className="px-3 py-2.5 text-right font-semibold text-foreground text-[12px] uppercase tracking-wide">
                Subtotal
              </td>
              <td className="px-3 py-2.5 text-right font-bold text-foreground tabular-nums">
                ${order.subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {order.notes && (
        <div className="mb-3 p-2.5 bg-warning-light border border-amber-200 rounded-lg">
          <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-warning">Notes</p>
          <p className="text-[12px] text-amber-900 mt-0.5">{order.notes}</p>
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={submitting}
        className="w-full py-2.5 px-4 rounded-lg bg-success hover:bg-emerald-800 text-white font-semibold text-[13px] transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <CheckCircle className="w-4 h-4" />
            Approve & Submit to ERP
          </>
        )}
      </button>
    </div>
  );
}
