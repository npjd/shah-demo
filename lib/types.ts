export interface Email {
  id: string;
  from: string;
  fromEmail: string;
  subject: string;
  date: string;
  body: string;
  hasAttachment: boolean;
  attachmentName?: string;
  read: boolean;
}

export interface ParsedLineItem {
  sku: string;
  description: string;
  qty: number;
  unitPrice: number;
  total: number;
}

export interface ParsedOrder {
  customer: string;
  poNumber: string;
  date: string;
  shipTo: string;
  lineItems: ParsedLineItem[];
  subtotal: number;
  notes: string;
}

export type SupplierStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface OrderLineItem extends ParsedLineItem {
  supplierStatus: SupplierStatus;
  primarySupplier: string;
  alternateSupplier?: string;
  alternateLeadTime?: string;
  rerouted?: boolean;
}

export interface Order {
  id: string;
  customer: string;
  poNumber: string;
  date: string;
  status: "pending_review" | "approved" | "supplier_check" | "submitted";
  lineItems: OrderLineItem[];
  total: number;
}

export type AlertSeverity = "critical" | "warning" | "info";

export interface Alert {
  id: string;
  severity: AlertSeverity;
  title: string;
  description: string;
  account: string;
  timestamp: string;
  acknowledged: boolean;
}
