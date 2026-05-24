"use client"

import { Sidebar } from "@/components/dashboard/sidebar"
import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { 
  Cloud,
  Server,
  Database,
  Lock,
  Mail,
  MessageSquare,
  CheckCircle,
  XCircle,
  Settings,
  RefreshCw,
  Plus
} from "lucide-react"

const integrations = [
  {
    id: "aws",
    name: "AWS CloudTrail",
    description: "Monitor AWS API calls and resource changes",
    icon: Cloud,
    status: "connected",
    lastSync: "2 minutes ago",
    eventsToday: "12,450"
  },
  {
    id: "azure",
    name: "Azure Sentinel",
    description: "Ingest security events from Azure environment",
    icon: Cloud,
    status: "connected",
    lastSync: "5 minutes ago",
    eventsToday: "8,230"
  },
  {
    id: "okta",
    name: "Okta",
    description: "Identity and access management events",
    icon: Lock,
    status: "connected",
    lastSync: "1 minute ago",
    eventsToday: "3,120"
  },
  {
    id: "crowdstrike",
    name: "CrowdStrike",
    description: "Endpoint detection and response data",
    icon: Server,
    status: "connected",
    lastSync: "30 seconds ago",
    eventsToday: "45,890"
  },
  {
    id: "splunk",
    name: "Splunk",
    description: "SIEM data ingestion and correlation",
    icon: Database,
    status: "disconnected",
    lastSync: "Never",
    eventsToday: "0"
  },
  {
    id: "slack",
    name: "Slack",
    description: "Alert notifications and incident response",
    icon: MessageSquare,
    status: "connected",
    lastSync: "Active",
    eventsToday: "156 alerts"
  },
  {
    id: "pagerduty",
    name: "PagerDuty",
    description: "Incident escalation and on-call management",
    icon: Mail,
    status: "connected",
    lastSync: "Active",
    eventsToday: "23 incidents"
  },
]

export default function IntegrationsPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Integrations</h2>
              <p className="text-muted-foreground">Connect your security tools and data sources</p>
            </div>
            <Button className="gap-2">
              <Plus className="size-4" />
              Add Integration
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-6">
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Connected Sources</p>
                <p className="text-3xl font-bold text-card-foreground mt-1">6</p>
                <p className="text-xs text-success mt-1">All healthy</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Events Ingested Today</p>
                <p className="text-3xl font-bold text-card-foreground mt-1">69,866</p>
                <p className="text-xs text-muted-foreground mt-1">+12% from yesterday</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">Data Retention</p>
                <p className="text-3xl font-bold text-card-foreground mt-1">90 days</p>
                <p className="text-xs text-muted-foreground mt-1">2.4 TB stored</p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Data Sources</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {integrations.map((integration) => (
                <Card key={integration.id} className="bg-card border-border">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex size-12 items-center justify-center rounded-lg bg-muted">
                          <integration.icon className="size-6 text-muted-foreground" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-card-foreground">{integration.name}</h4>
                            <Badge 
                              variant="outline" 
                              className={integration.status === "connected" 
                                ? "border-success text-success" 
                                : "border-destructive text-destructive"
                              }
                            >
                              {integration.status === "connected" ? (
                                <><CheckCircle className="size-3 mr-1" /> Connected</>
                              ) : (
                                <><XCircle className="size-3 mr-1" /> Disconnected</>
                              )}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {integration.description}
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span>Last sync: {integration.lastSync}</span>
                            <span>Today: {integration.eventsToday}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch checked={integration.status === "connected"} />
                        <Button variant="ghost" size="icon" className="size-8">
                          <Settings className="size-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="size-8">
                          <RefreshCw className="size-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
