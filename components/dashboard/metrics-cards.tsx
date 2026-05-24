import { Card, CardContent } from "@/components/ui/card"
import { Activity, Shield, AlertTriangle, Zap } from "lucide-react"

const metrics = [
  {
    title: "Total Alerts Processed",
    value: "14,230",
    subtitle: "Today",
    icon: Activity,
    trend: "+12% from yesterday",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "False Positives Filtered",
    value: "94.2%",
    subtitle: "Noise Reduction",
    icon: Shield,
    trend: "13,407 alerts auto-dismissed",
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    title: "Critical Threats",
    value: "3",
    subtitle: "Pending Actions",
    icon: AlertTriangle,
    trend: "Requires immediate attention",
    color: "text-destructive",
    bgColor: "bg-destructive/10",
  },
  {
    title: "Avg. Triage Time",
    value: "1.4s",
    subtitle: "vs 45min human avg",
    icon: Zap,
    trend: "1,928x faster than manual",
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
]

export function MetricsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.title} className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                <p className="mt-2 text-3xl font-bold text-card-foreground">{metric.value}</p>
                <p className="text-sm text-muted-foreground">{metric.subtitle}</p>
              </div>
              <div className={`rounded-lg p-2.5 ${metric.bgColor}`}>
                <metric.icon className={`size-5 ${metric.color}`} />
              </div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">{metric.trend}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
