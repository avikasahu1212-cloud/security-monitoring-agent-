"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { 
  AlertTriangle, 
  Clock, 
  Globe, 
  User,
  Search,
  Filter,
  Download,
  CheckCircle,
  XCircle,
  Eye
} from "lucide-react"

interface ThreatLog {
  id: string
  title: string
  severity: "critical" | "high" | "medium" | "low"
  source: string
  user: string
  timestamp: Date
  status: "active" | "resolved" | "investigating" | "false_positive"
  score: number
}

const threatLogs: ThreatLog[] = [
  {
    id: "THR-001",
    title: "Credential Stuffing Attack Detected",
    severity: "critical",
    source: "185.220.101.34",
    user: "admin@company.com",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    status: "active",
    score: 98
  },
  {
    id: "THR-002",
    title: "Suspicious Data Exfiltration Attempt",
    severity: "high",
    source: "10.0.0.45",
    user: "jsmith@company.com",
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    status: "investigating",
    score: 87
  },
  {
    id: "THR-003",
    title: "Brute Force Login Attempts",
    severity: "high",
    source: "203.0.113.42",
    user: "marketing@company.com",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    status: "resolved",
    score: 82
  },
  {
    id: "THR-004",
    title: "Anomalous API Request Pattern",
    severity: "medium",
    source: "192.168.1.100",
    user: "api-service",
    timestamp: new Date(Date.now() - 1000 * 60 * 45),
    status: "false_positive",
    score: 65
  },
  {
    id: "THR-005",
    title: "Privilege Escalation Attempt",
    severity: "critical",
    source: "10.0.0.22",
    user: "contractor@company.com",
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    status: "active",
    score: 95
  },
  {
    id: "THR-006",
    title: "Unusual File Access Pattern",
    severity: "medium",
    source: "10.0.0.88",
    user: "hr@company.com",
    timestamp: new Date(Date.now() - 1000 * 60 * 90),
    status: "investigating",
    score: 58
  },
  {
    id: "THR-007",
    title: "Port Scanning Activity",
    severity: "low",
    source: "198.51.100.15",
    user: "external",
    timestamp: new Date(Date.now() - 1000 * 60 * 120),
    status: "resolved",
    score: 42
  },
]

function formatTimeAgo(date: Date, now: number): string {
  const seconds = Math.floor((now - date.getTime()) / 1000)
  if (seconds < 60) return `${seconds}s ago`
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  return `${hours}h ago`
}

function TimeAgo({ date }: { date: Date }) {
  const [timeAgo, setTimeAgo] = useState<string>("")
  
  useEffect(() => {
    const update = () => setTimeAgo(formatTimeAgo(date, Date.now()))
    update()
    const interval = setInterval(update, 10000)
    return () => clearInterval(interval)
  }, [date])
  
  return <>{timeAgo || "..."}</>
}

const severityConfig = {
  critical: { color: "bg-destructive text-destructive-foreground", label: "Critical" },
  high: { color: "bg-warning text-warning-foreground", label: "High" },
  medium: { color: "bg-accent text-accent-foreground", label: "Medium" },
  low: { color: "bg-muted text-muted-foreground", label: "Low" },
}

const statusConfig = {
  active: { color: "text-destructive", icon: AlertTriangle, label: "Active" },
  investigating: { color: "text-warning", icon: Eye, label: "Investigating" },
  resolved: { color: "text-success", icon: CheckCircle, label: "Resolved" },
  false_positive: { color: "text-muted-foreground", icon: XCircle, label: "False Positive" },
}

export default function ThreatsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterSeverity, setFilterSeverity] = useState<string | null>(null)

  const filteredLogs = threatLogs.filter(log => {
    const matchesSearch = log.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.user.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSeverity = !filterSeverity || log.severity === filterSeverity
    return matchesSearch && matchesSeverity
  })

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground">Threat Log</h2>
            <p className="text-muted-foreground">Complete history of detected security threats</p>
          </div>

          <Card className="bg-card border-border">
            <CardHeader className="border-b border-border">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle className="text-lg font-semibold text-card-foreground">
                  All Threats ({filteredLogs.length})
                </CardTitle>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search threats..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 w-64 bg-input border-border"
                    />
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Filter className="size-4" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="size-4" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">ID</th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Threat</th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Severity</th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Score</th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Source</th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">User</th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Time</th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredLogs.map((log) => {
                      const StatusIcon = statusConfig[log.status].icon
                      return (
                        <tr key={log.id} className="hover:bg-muted/20 transition-colors">
                          <td className="px-4 py-4 whitespace-nowrap">
                            <span className="font-mono text-sm text-muted-foreground">{log.id}</span>
                          </td>
                          <td className="px-4 py-4">
                            <span className="font-medium text-card-foreground">{log.title}</span>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <Badge className={cn("text-xs", severityConfig[log.severity].color)}>
                              {severityConfig[log.severity].label}
                            </Badge>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <span className={cn(
                              "font-semibold",
                              log.score >= 90 ? "text-destructive" : 
                              log.score >= 70 ? "text-warning" : "text-muted-foreground"
                            )}>
                              {log.score}
                            </span>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                              <Globe className="size-3.5" />
                              {log.source}
                            </span>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                              <User className="size-3.5" />
                              {log.user}
                            </span>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                              <Clock className="size-3.5" />
                              <TimeAgo date={log.timestamp} />
                            </span>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <span className={cn("flex items-center gap-1.5 text-sm font-medium", statusConfig[log.status].color)}>
                              <StatusIcon className="size-3.5" />
                              {statusConfig[log.status].label}
                            </span>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <Button variant="ghost" size="sm">
                              View Details
                            </Button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
