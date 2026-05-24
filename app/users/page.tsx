"use client"

import { Sidebar } from "@/components/dashboard/sidebar"
import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { 
  Search,
  Plus,
  MoreVertical,
  Shield,
  ShieldCheck,
  ShieldAlert,
  Users,
  UserCheck,
  UserX
} from "lucide-react"

const users = [
  {
    id: 1,
    name: "Sarah Chen",
    email: "sarah.chen@company.com",
    role: "Security Admin",
    department: "Security Operations",
    status: "active",
    lastActive: "2 minutes ago",
    permissions: ["full_access", "admin"],
    riskScore: 12
  },
  {
    id: 2,
    name: "Marcus Johnson",
    email: "marcus.j@company.com",
    role: "SOC Analyst",
    department: "Security Operations",
    status: "active",
    lastActive: "5 minutes ago",
    permissions: ["view", "investigate"],
    riskScore: 8
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    email: "emily.r@company.com",
    role: "Security Engineer",
    department: "Engineering",
    status: "active",
    lastActive: "1 hour ago",
    permissions: ["view", "configure"],
    riskScore: 15
  },
  {
    id: 4,
    name: "David Kim",
    email: "david.kim@company.com",
    role: "Threat Hunter",
    department: "Security Operations",
    status: "away",
    lastActive: "3 hours ago",
    permissions: ["view", "investigate", "hunt"],
    riskScore: 22
  },
  {
    id: 5,
    name: "Lisa Thompson",
    email: "lisa.t@company.com",
    role: "Compliance Officer",
    department: "Compliance",
    status: "active",
    lastActive: "30 minutes ago",
    permissions: ["view", "audit"],
    riskScore: 5
  },
  {
    id: 6,
    name: "James Wilson",
    email: "james.w@company.com",
    role: "IT Administrator",
    department: "IT",
    status: "inactive",
    lastActive: "2 days ago",
    permissions: ["view"],
    riskScore: 45
  },
]

const statusConfig = {
  active: { color: "text-success", bg: "bg-success", label: "Active" },
  away: { color: "text-warning", bg: "bg-warning", label: "Away" },
  inactive: { color: "text-muted-foreground", bg: "bg-muted-foreground", label: "Inactive" },
}

export default function UsersPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">User Management</h2>
              <p className="text-muted-foreground">Manage team access and permissions</p>
            </div>
            <Button className="gap-2">
              <Plus className="size-4" />
              Add User
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                    <Users className="size-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Users</p>
                    <p className="text-2xl font-bold text-card-foreground">{users.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-success/10">
                    <UserCheck className="size-5 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Active Now</p>
                    <p className="text-2xl font-bold text-card-foreground">
                      {users.filter(u => u.status === "active").length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-warning/10">
                    <ShieldAlert className="size-5 text-warning" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">High Risk</p>
                    <p className="text-2xl font-bold text-card-foreground">
                      {users.filter(u => u.riskScore > 30).length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-destructive/10">
                    <UserX className="size-5 text-destructive" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Inactive</p>
                    <p className="text-2xl font-bold text-card-foreground">
                      {users.filter(u => u.status === "inactive").length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-card border-border">
            <CardHeader className="border-b border-border">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold text-card-foreground">
                  Team Members
                </CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search users..."
                    className="pl-9 w-64 bg-input border-border"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {users.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-4 hover:bg-muted/20 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <Avatar className="size-10">
                          <AvatarFallback className="bg-muted text-muted-foreground">
                            {user.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className={cn(
                          "absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-card",
                          statusConfig[user.status as keyof typeof statusConfig].bg
                        )} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-card-foreground">{user.name}</p>
                          {user.permissions.includes("admin") && (
                            <ShieldCheck className="size-4 text-primary" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-8">
                      <div className="text-right">
                        <p className="text-sm font-medium text-card-foreground">{user.role}</p>
                        <p className="text-xs text-muted-foreground">{user.department}</p>
                      </div>
                      <div className="w-24">
                        <p className="text-xs text-muted-foreground mb-1">Risk Score</p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                            <div 
                              className={cn(
                                "h-full rounded-full",
                                user.riskScore < 20 ? "bg-success" :
                                user.riskScore < 40 ? "bg-warning" : "bg-destructive"
                              )}
                              style={{ width: `${user.riskScore}%` }}
                            />
                          </div>
                          <span className={cn(
                            "text-xs font-medium",
                            user.riskScore < 20 ? "text-success" :
                            user.riskScore < 40 ? "text-warning" : "text-destructive"
                          )}>
                            {user.riskScore}
                          </span>
                        </div>
                      </div>
                      <div className="text-right w-28">
                        <p className="text-xs text-muted-foreground">Last active</p>
                        <p className="text-sm text-card-foreground">{user.lastActive}</p>
                      </div>
                      <Button variant="ghost" size="icon" className="size-8">
                        <MoreVertical className="size-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
