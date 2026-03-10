import { Email, Order, Alert } from "./types";

export const emails: Email[] = [
  {
    id: "email-1",
    from: "Mike Torres",
    fromEmail: "mtorres@apexmanufacturing.ca",
    subject: "PO #4821 - Monthly Restock Order",
    date: "Mar 10, 2026 9:14 AM",
    hasAttachment: true,
    attachmentName: "PO-4821.pdf",
    read: false,
    body: `Hi team,

Please process the following order for our Scarborough facility. Need this shipped by end of week if possible.

PO# 4821
Ship to: Apex Manufacturing, 45 Industrial Pkwy, Scarborough, ON M1H 1H2

Items:
- 50x Sandvik Coromant CNMG 120408-PM 4325 Cutting Inserts — $12.40 ea
- 20x Kennametal KCMX 060204 Drill Inserts — $18.75 ea  
- 100x 3M 6200 Half-Face Respirator — $24.99 ea
- 30x Norton 66261 Grinding Wheels 4.5" — $8.50 ea
- 12x Dormer A002 HSS Drill Bit Set (1-13mm) — $45.00 ea
- 200x Honeywell S300 Safety Glasses — $4.25 ea

Usual NET30 terms. Thanks Mike

Mike Torres
Procurement Manager
Apex Manufacturing Inc.`,
  },
  {
    id: "email-2",
    from: "Janet Kim",
    fromEmail: "janet@rexdalemachine.com",
    subject: "Quote Request - CNC Tooling for Q2",
    date: "Mar 10, 2026 8:47 AM",
    hasAttachment: false,
    read: false,
    body: `Good morning,

We're planning our Q2 tooling order and need a quote on the following. We run three Mazak CNC machines and a Haas VF-2 so these are our standard consumables.

1. Iscar TNMG 160408-TF IC907 Turning Inserts — qty 80
2. Sandvik R390-11T308M-PM 1130 Milling Inserts — qty 40  
3. Mitsubishi CCMT 09T304 VP15TF — qty 60
4. Walter DCMT 11T308-MV5 WPV20 — qty 30
5. Seco CNMG120412-M5 TP2500 — qty 50
6. Kennametal KC5010 End Mill 1/2" 4FL — qty 15
7. OSG A-Brand 3FL Tap M8x1.25 — qty 24
8. Dormer E500 Countersink 90° 20.5mm — qty 10
9. Castrol Hysol MB50 Coolant 20L — qty 4 pails
10. Mitutoyo 500-196-30 Digital Caliper — qty 6

Please send pricing with lead times when you get a chance. We'd like to place the order by end of this week.

Thanks,
Janet Kim
Shop Foreman — Rexdale Machine Shop
416-555-0192`,
  },
  {
    id: "email-3",
    from: "Dave Faulkner",
    fromEmail: "dave.f@torontotooldie.com",
    subject: "URGENT - Fax Order Confirmation Needed",
    date: "Mar 9, 2026 4:32 PM",
    hasAttachment: true,
    attachmentName: "fax_scan_030926.jpg",
    read: true,
    body: `Hey guys — I faxed this over earlier today but wanted to email a copy too in case it didn't come through. We're running low and need these ASAP, preferably next-day if you can do it.

ORDER — Toronto Tool & Die Inc.
Account #: TT-0847
Contact: Dave Faulkner

QTY  |  ITEM                                    |  PRICE
-----|-------------------------------------------|--------
25   |  Korloy CNMG120408-HM PC9030              |  $11.80
40   |  Taegutec WNMG080408 TT8125               |  $9.60
15   |  YG-1 4G MILL 3FL 3/8" ALTiN EM           |  $32.00
10   |  Nachi SG Oil Hole Drill 8.5mm             |  $67.50
6    |  Blaser Swisslube B-Cool 755 20L           |  $189.00
100  |  Kinetic Blue Nitrile Gloves (L) box       |  $12.50

RUSH DELIVERY REQUESTED
PO# TT-2026-0312

Thanks
Dave`,
  },
  {
    id: "email-4",
    from: "Sarah Chen",
    fromEmail: "schen@precisionparts.ca",
    subject: "Re: Reorder - Standard PPE Package",
    date: "Mar 9, 2026 2:15 PM",
    hasAttachment: false,
    read: true,
    body: `Hi,

Same order as last month please. Our account is PP-1122.

- 500x Ansell HyFlex 11-800 Gloves (M) — $3.85 ea
- 200x 3M 1860 N95 Masks — $1.95 ea
- 50x Uvex Stealth OTG Safety Goggles — $11.50 ea
- 100x 3M E-A-R Classic Earplugs (pairs) — $0.65 ea
- 30x DuPont Tyvek 400 Coveralls (XL) — $7.25 ea

Ship to: Precision Parts Co., 112 Milliken Blvd, Unit 8, Toronto ON M1V 4T4

PO# PP-20260310

Thanks,
Sarah`,
  },
  {
    id: "email-5",
    from: "Roberto Vega",
    fromEmail: "rvega@northernfab.ca",
    subject: "Welding Supplies + Abrasives Order",
    date: "Mar 8, 2026 11:20 AM",
    hasAttachment: true,
    attachmentName: "Northern_Fab_PO_2026-188.pdf",
    read: true,
    body: `Good morning,

Please process the attached PO for our Hamilton shop. Details below for quick reference:

PO# NF-2026-188
Ship to: Northern Fabrication, 88 Barton St E, Hamilton ON L8L 2X7

1. Lincoln Electric Innershield NR-211-MP .035" 10lb spool — qty 20 — $42.00/ea
2. 3M Cubitron II Cut & Grind Wheel 4.5" — qty 100 — $7.80/ea
3. ESAB Sentinel A50 Welding Helmet — qty 3 — $345.00/ea
4. Miller TIG Torch WP-17 25ft — qty 2 — $189.00/ea
5. CK Worldwide Tungsten 2% Thoriated 3/32" 10pk — qty 5 — $28.50/ea
6. Norton Blaze R980P Sanding Belt 2"x72" 36-grit — qty 50 — $4.20/ea

Net 30.

Roberto Vega
Purchasing — Northern Fabrication Ltd.`,
  },
];

export const orders: Order[] = [
  {
    id: "order-1",
    customer: "Apex Manufacturing",
    poNumber: "PO-4821",
    date: "Mar 10, 2026",
    status: "supplier_check",
    total: 4509.5,
    lineItems: [
      {
        sku: "SV-CNMG120408-PM4325",
        description: "Sandvik Coromant CNMG 120408-PM 4325 Cutting Inserts",
        qty: 50,
        unitPrice: 12.4,
        total: 620.0,
        supplierStatus: "in_stock",
        primarySupplier: "Sandvik Coromant",
      },
      {
        sku: "KM-KCMX060204",
        description: "Kennametal KCMX 060204 Drill Inserts",
        qty: 20,
        unitPrice: 18.75,
        total: 375.0,
        supplierStatus: "out_of_stock",
        primarySupplier: "Kennametal",
        alternateSupplier: "MSC Direct",
        alternateLeadTime: "+2 business days",
      },
      {
        sku: "3M-6200",
        description: "3M 6200 Half-Face Respirator",
        qty: 100,
        unitPrice: 24.99,
        total: 2499.0,
        supplierStatus: "in_stock",
        primarySupplier: "3M Canada",
      },
      {
        sku: "NR-66261",
        description: "Norton 66261 Grinding Wheels 4.5\"",
        qty: 30,
        unitPrice: 8.5,
        total: 255.0,
        supplierStatus: "in_stock",
        primarySupplier: "Norton Abrasives",
      },
      {
        sku: "DM-A002",
        description: "Dormer A002 HSS Drill Bit Set (1-13mm)",
        qty: 12,
        unitPrice: 45.0,
        total: 540.0,
        supplierStatus: "low_stock",
        primarySupplier: "Dormer Pramet",
      },
      {
        sku: "HW-S300",
        description: "Honeywell S300 Safety Glasses",
        qty: 200,
        unitPrice: 4.25,
        total: 850.0,
        supplierStatus: "in_stock",
        primarySupplier: "Honeywell Safety",
      },
    ],
  },
  {
    id: "order-2",
    customer: "Precision Parts Co.",
    poNumber: "PP-20260310",
    date: "Mar 9, 2026",
    status: "approved",
    total: 3747.5,
    lineItems: [
      {
        sku: "AN-11800-M",
        description: "Ansell HyFlex 11-800 Gloves (M)",
        qty: 500,
        unitPrice: 3.85,
        total: 1925.0,
        supplierStatus: "in_stock",
        primarySupplier: "Ansell",
      },
      {
        sku: "3M-1860",
        description: "3M 1860 N95 Masks",
        qty: 200,
        unitPrice: 1.95,
        total: 390.0,
        supplierStatus: "in_stock",
        primarySupplier: "3M Canada",
      },
      {
        sku: "UV-S3960C",
        description: "Uvex Stealth OTG Safety Goggles",
        qty: 50,
        unitPrice: 11.5,
        total: 575.0,
        supplierStatus: "in_stock",
        primarySupplier: "Uvex Safety",
      },
      {
        sku: "3M-EAR-CL",
        description: "3M E-A-R Classic Earplugs (pairs)",
        qty: 100,
        unitPrice: 0.65,
        total: 65.0,
        supplierStatus: "in_stock",
        primarySupplier: "3M Canada",
      },
      {
        sku: "DP-TY400-XL",
        description: "DuPont Tyvek 400 Coveralls (XL)",
        qty: 30,
        unitPrice: 7.25,
        total: 217.5,
        supplierStatus: "in_stock",
        primarySupplier: "DuPont Safety",
      },
    ],
  },
  {
    id: "order-3",
    customer: "Northern Fabrication",
    poNumber: "NF-2026-188",
    date: "Mar 8, 2026",
    status: "submitted",
    total: 3273.5,
    lineItems: [
      {
        sku: "LE-NR211MP",
        description: "Lincoln Electric Innershield NR-211-MP .035\" 10lb",
        qty: 20,
        unitPrice: 42.0,
        total: 840.0,
        supplierStatus: "in_stock",
        primarySupplier: "Lincoln Electric",
      },
      {
        sku: "3M-CUT-GRIND",
        description: "3M Cubitron II Cut & Grind Wheel 4.5\"",
        qty: 100,
        unitPrice: 7.8,
        total: 780.0,
        supplierStatus: "in_stock",
        primarySupplier: "3M Canada",
      },
      {
        sku: "ESAB-A50",
        description: "ESAB Sentinel A50 Welding Helmet",
        qty: 3,
        unitPrice: 345.0,
        total: 1035.0,
        supplierStatus: "in_stock",
        primarySupplier: "ESAB",
      },
      {
        sku: "ML-WP17",
        description: "Miller TIG Torch WP-17 25ft",
        qty: 2,
        unitPrice: 189.0,
        total: 378.0,
        supplierStatus: "in_stock",
        primarySupplier: "Miller Electric",
      },
      {
        sku: "CK-TUNG-332",
        description: "CK Worldwide Tungsten 2% Thoriated 3/32\" 10pk",
        qty: 5,
        unitPrice: 28.5,
        total: 142.5,
        supplierStatus: "in_stock",
        primarySupplier: "CK Worldwide",
      },
      {
        sku: "NR-BLAZE-R980P",
        description: "Norton Blaze R980P Sanding Belt 2\"x72\" 36-grit",
        qty: 50,
        unitPrice: 4.2,
        total: 210.0,
        supplierStatus: "in_stock",
        primarySupplier: "Norton Abrasives",
      },
    ],
  },
];

export const alerts: Alert[] = [
  {
    id: "alert-1",
    severity: "critical",
    title: "Unusual Consumption Detected",
    description:
      "Employee ID 047 (J. Mercer) at Apex Manufacturing pulled 34 cutting inserts this week vs. a 6-unit average across similar roles. This is a 467% deviation from the norm. Possible misuse, incorrect job attribution, or tooling defect causing premature wear.",
    account: "Apex Manufacturing",
    timestamp: "Mar 10, 2026 8:02 AM",
    acknowledged: false,
  },
  {
    id: "alert-2",
    severity: "warning",
    title: "Consumption Spike — Seasonal Pattern",
    description:
      "Rexdale Machine Shop consumption up 40% vs. 90-day average across CNC inserts and coolant. Historical data suggests this aligns with their Q2 production ramp. Recommend adjusting reorder points: CNMG inserts min 80 → 120, coolant min 2 → 4 pails.",
    account: "Rexdale Machine Shop",
    timestamp: "Mar 10, 2026 7:30 AM",
    acknowledged: false,
  },
  {
    id: "alert-3",
    severity: "warning",
    title: "Stockout Risk — 6 Days",
    description:
      "Apex Manufacturing will deplete Kennametal KCMX 060204 Drill Inserts within 6 days at current burn rate. Primary supplier shows 0 stock with 8-day lead time. Automatic reorder will not arrive in time — manual intervention required.",
    account: "Apex Manufacturing",
    timestamp: "Mar 10, 2026 7:15 AM",
    acknowledged: false,
  },
];

export const dashboardStats = {
  ordersToday: 47,
  flaggedAlerts: 3,
  accountsAtRisk: 2,
  avgProcessingTime: "12s",
  manualProcessingTime: "8 min",
  ordersThisWeek: [
    { day: "Mon", count: 38 },
    { day: "Tue", count: 42 },
    { day: "Wed", count: 35 },
    { day: "Thu", count: 51 },
    { day: "Fri", count: 44 },
    { day: "Sat", count: 12 },
    { day: "Sun", count: 5 },
  ],
  topAccounts: [
    { name: "Apex Manufacturing", orders: 12, spend: 18420 },
    { name: "Rexdale Machine Shop", orders: 8, spend: 14200 },
    { name: "Northern Fabrication", orders: 7, spend: 9850 },
    { name: "Toronto Tool & Die", orders: 6, spend: 7430 },
    { name: "Precision Parts Co.", orders: 5, spend: 5200 },
  ],
};
