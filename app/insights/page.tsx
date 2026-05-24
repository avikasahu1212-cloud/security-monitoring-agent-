"use client"

import { Sidebar } from "@/components/dashboard/sidebar"
import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Brain, 
  TrendingUp, 
  TrendingDown,
  Target,
  Shield,
  Zap,
  AlertTriangle,
  CheckCircle
} from "lucide-react"

const insights = [
  {
    id: 1,
    title: "Credential Stuffing Campaign Detected",
    description: "AI has identified a coordinated credential stuffing attack originating from multiple Tor exit nodes targeting administrative accounts.",
    confidence: 96,
    category: "Attack Pattern",
    severity: "critical",
    recommendations: [
      "Enable MFA for all admin accounts immediately",
      "Implement rate limiting on login endpoints",
      "Block identified Tor exit node IPs"
    ]
  },
  {
    id: 2,
    title: "Insider Threat Risk Elevated",
    description: "Behavioral analysis shows unusual data access patterns from 3 employee accounts during non-business hours, suggesting potential data exfiltration.",
    confidence: 78,
    category: "Behavioral",
    severity: "high",
    recommendations: [
      "Review access logs for flagged accounts",
      "Implement DLP policies for sensitive data",
      "Schedule interviews with security team"
    ]
  },
  {
    id: 3,
    title: "False Positive Optimization",
    description: "AI model has identified 23 recurring false positive patterns that can be safely auto-dismissed, improving analyst efficiency by 15%.",
    confidence: 94,
    category: "Optimization",
    severity: "low",
    recommendations: [
      "Review and approve suggested filter rules",
      "Update SIEM correlation rules",
      "Monitor for 48 hours before full deployment"
    ]
  },
]

const stats = [
  { label: "Threats Analyzed Today", value: "14,230", change: "+12%", trend: "up" },
  { label: "AI Accuracy Rate", value: "97.8%", change: "+0.3%", trend: "up" },
  { label: "Avg Response Time", value: "1.4s", change: "-23%", trend: "down" },
  { label: "False Positives Filtered", value: "94.2%", change: "+2.1%", trend: "up" },
]

const severityConfig = {
  critical: "bg-destructive text-destructive-foreground",
  high: "bg-warning text-warning-foreground",
  medium: "bg-accent text-accent-foreground",
  low: "bg-success text-success-foreground",
}

export default function InsightsPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground">AI Insights</h2>
            <p className="text-muted-foreground">Machine learning powered threat intelligence and recommendations</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
            {stats.map((stat) => (
              <Card key={stat.label} className="bg-card border-border">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <span className={`flex items-center gap-1 text-xs font-medium ${
                      stat.trend === "up" ? "text-success" : "text-destructive"
                    }`}>
                      {stat.trend === "up" ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-card-foreground mt-1">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Brain className="size-5 text-primary" />
                AI-Generated Insights
              </h3>
              {insights.map((insight) => (
                <Card key={insight.id} className="bg-card border-border">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-base font-semibold text-card-foreground">
                          {insight.title}
                        </CardTitle>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline" className="text-xs">
                            {insight.category}
                          </Badge>
                          <Badge className={severityConfig[insight.severity as keyof typeof severityConfig]}>
                            {insight.severity}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Confidence</p>
                        <p className="text-lg font-bold text-primary">{insight.confidence}%</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{insight.description}</p>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-2">Recommended Actions:</p>
                      <ul className="space-y-1.5">
                        {insight.recommendations.map((rec, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-card-foreground">
                            <CheckCircle className="size-4 text-success mt-0.5 shrink-0" />
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Target className="size-5 text-primary" />
                Model Performance
              </h3>
              <Card className="bg-card border-border">
                <CardContent className="p-4 space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Threat Detection</span>
                      <span className="text-card-foreground font-medium">97.8%</span>
                    </div>
                    <Progress value={97.8} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">False Positive Rate</span>
                      <span className="text-card-foreground font-medium">2.4%</span>
                    </div>
                    <Progress value={2.4} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Classification Accuracy</span>
                      <span className="text-card-foreground font-medium">94.6%</span>
                    </div>
                    <Progress value={94.6} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Anomaly Detection</span>
                      <span className="text-card-foreground font-medium">89.2%</span>
                    </div>
                    <Progress value={89.2} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Training Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="size-2 rounded-full bg-success animate-pulse" />
                    <span className="text-sm text-card-foreground">Model actively learning</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Zap className="size-4 text-warning" />
                    <span className="text-sm text-muted-foreground">Last retrained: 4 hours ago</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield className="size-4 text-primary" />
                    <span className="text-sm text-muted-foreground">1.2M events processed today</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
