"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  ClipboardList,
  AlertTriangle,
  Package,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/inbox", label: "Inbox", icon: Inbox, badge: 2 },
  { href: "/orders", label: "Orders", icon: ClipboardList },
  { href: "/alerts", label: "Alerts", icon: AlertTriangle, badge: 3 },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-56 bg-sidebar-bg flex flex-col z-50">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded bg-sidebar-active flex items-center justify-center">
            <Package className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold text-[13px] tracking-tight leading-none">
              DGI Intelligence
            </h1>
            <p className="text-sidebar-fg/40 text-[10px] font-medium uppercase tracking-[0.1em] mt-1">
              Inventory Ops
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2.5 py-3 space-y-0.5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-sidebar-fg/30 px-2.5 mb-2">
          Operations
        </p>
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 px-2.5 py-2 rounded text-[13px] transition-all duration-100 group ${
                isActive
                  ? "bg-sidebar-active/15 text-sidebar-active font-semibold"
                  : "text-sidebar-fg/60 hover:text-sidebar-fg hover:bg-sidebar-hover"
              }`}
            >
              <Icon className={`w-[16px] h-[16px] shrink-0 ${isActive ? "text-sidebar-active" : ""}`} />
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span
                  className={`text-[10px] font-bold min-w-[18px] h-[18px] flex items-center justify-center rounded ${
                    isActive
                      ? "bg-sidebar-active/25 text-sidebar-active"
                      : "bg-white/[0.08] text-sidebar-fg/50"
                  }`}
                >
                  {item.badge}
                </span>
              )}
              {isActive && (
                <ChevronRight className="w-3 h-3 text-sidebar-active/60" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-3 border-t border-white/[0.08]">
        <div className="flex items-center gap-2.5 px-1">
          <div className="w-7 h-7 rounded bg-sidebar-active/20 flex items-center justify-center text-sidebar-active text-[10px] font-bold">
            DG
          </div>
          <div className="min-w-0">
            <p className="text-sidebar-fg text-[12px] font-semibold truncate">DGI Supply</p>
            <p className="text-sidebar-fg/35 text-[10px]">Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
