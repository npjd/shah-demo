"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  ClipboardList,
  AlertTriangle,
  Package,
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
    <aside className="fixed left-0 top-0 h-screen w-60 bg-sidebar-bg flex flex-col z-50">
      <div className="px-5 py-6 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-sidebar-active flex items-center justify-center">
            <Package className="w-4.5 h-4.5 text-white" />
          </div>
          <div>
            <h1 className="text-white font-semibold text-sm tracking-tight">
              DGI Intelligence
            </h1>
            <p className="text-sidebar-fg/50 text-[11px]">Inventory Platform</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150 group ${
                isActive
                  ? "bg-sidebar-active text-white font-medium"
                  : "text-sidebar-fg/70 hover:text-white hover:bg-sidebar-hover"
              }`}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span
                  className={`text-[11px] font-medium px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-sidebar-active/20 text-sidebar-active"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-sidebar-active/20 flex items-center justify-center text-sidebar-active text-xs font-semibold">
            DG
          </div>
          <div className="text-xs">
            <p className="text-white font-medium">DGI Supply</p>
            <p className="text-sidebar-fg/50">Admin Portal</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
