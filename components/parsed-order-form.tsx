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
      <div className="animate-fade-in bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center">
        <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
        <h3 className="font-semibold text-emerald-800 text-lg">
          Order Submitted to ERP
        </h3>
        <p className="text-emerald-600 text-sm mt-1">
          {order.poNumber} for {order.customer} — {order.lineItems.length} line
          items, ${order.subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </p>
        <p className="text-emerald-500 text-xs mt-3">
          Supplier stock verification will begin automatically
        </p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Parsed ERP Entry</h3>
        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
          AI Extracted
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <label className="text-[11px] uppercase tracking-wider text-muted font-medium">
            Customer
          </label>
          <p className="text-sm font-medium text-foreground mt-0.5">
            {order.customer}
          </p>
        </div>
        <div>
          <label className="text-[11px] uppercase tracking-wider text-muted font-medium">
            PO Number
          </label>
          <p className="text-sm font-medium text-foreground mt-0.5">
            {order.poNumber}
          </p>
        </div>
        <div>
          <label className="text-[11px] uppercase tracking-wider text-muted font-medium">
            Ship To
          </label>
          <p className="text-sm text-foreground mt-0.5">{order.shipTo}</p>
        </div>
        <div>
          <label className="text-[11px] uppercase tracking-wider text-muted font-medium">
            Date
          </label>
          <p className="text-sm text-foreground mt-0.5">{order.date}</p>
        </div>
      </div>

      <div className="border border-border rounded-lg overflow-hidden mb-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="px-3 py-2 text-[11px] uppercase tracking-wider text-muted font-medium">
                SKU
              </th>
              <th className="px-3 py-2 text-[11px] uppercase tracking-wider text-muted font-medium">
                Description
              </th>
              <th className="px-3 py-2 text-[11px] uppercase tracking-wider text-muted font-medium text-right">
                Qty
              </th>
              <th className="px-3 py-2 text-[11px] uppercase tracking-wider text-muted font-medium text-right">
                Unit Price
              </th>
              <th className="px-3 py-2 text-[11px] uppercase tracking-wider text-muted font-medium text-right">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {order.lineItems.map((item, i) => (
              <tr
                key={i}
                className="border-t border-border hover:bg-gray-50/50"
              >
                <td className="px-3 py-2 font-mono text-xs text-muted">
                  {item.sku}
                </td>
                <td className="px-3 py-2 text-foreground">{item.description}</td>
                <td className="px-3 py-2 text-right text-foreground">
                  {item.qty}
                </td>
                <td className="px-3 py-2 text-right text-foreground">
                  ${item.unitPrice.toFixed(2)}
                </td>
                <td className="px-3 py-2 text-right font-medium text-foreground">
                  ${item.total.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-border bg-gray-50">
              <td colSpan={4} className="px-3 py-2 text-right font-medium text-foreground">
                Subtotal
              </td>
              <td className="px-3 py-2 text-right font-bold text-foreground">
                ${order.subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {order.notes && (
        <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-xs font-medium text-amber-700">Notes</p>
          <p className="text-sm text-amber-800 mt-0.5">{order.notes}</p>
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={submitting}
        className="w-full py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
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
