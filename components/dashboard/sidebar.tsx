"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  FileText,
  Brain,
  Settings,
  Users,
  Shield,
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Threat Log", href: "/threats", icon: FileText },
  { name: "AI Insights", href: "/insights", icon: Brain },
  { name: "Integrations", href: "/integrations", icon: Settings },
  { name: "User Management", href: "/users", icon: Users },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex w-64 flex-col border-r border-border bg-sidebar">
      <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary">
          <Shield className="size-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-sidebar-foreground">SentinelAI</h1>
          <p className="text-xs text-muted-foreground">Security Monitor</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-foreground"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
              )}
            >
              <item.icon className="size-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>
      <div className="border-t border-sidebar-border p-4">
        <div className="rounded-lg bg-sidebar-accent p-4">
          <p className="text-xs font-medium text-muted-foreground">System Status</p>
          <div className="mt-2 flex items-center gap-2">
            <div className="size-2 rounded-full bg-success animate-glow" />
            <span className="text-sm font-medium text-sidebar-foreground">All Systems Operational</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">Last sync: 2 seconds ago</p>
        </div>
      </div>
    </aside>
  )
}
