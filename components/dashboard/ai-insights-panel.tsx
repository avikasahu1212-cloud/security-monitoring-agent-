"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { 
  Brain, 
  Shield, 
  MonitorOff, 
  UserX, 
  XCircle,
  CheckCircle,
  AlertTriangle,
  Clock,
  MapPin,
  ArrowRight,
} from "lucide-react"
import type { Threat, TimelineEvent, Verification } from "@/lib/types"

function formatTimestamp(date: Date): string {
  return date.toLocaleTimeString("en-US", { 
    hour: "2-digit", 
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short"
  })
}

interface AIInsightsPanelProps {
  threat: Threat
}

function getTimelineStatusStyles(status: TimelineEvent["status"]) {
  switch (status) {
    case "critical":
      return { bg: "bg-destructive", text: "text-destructive", line: "bg-destructive/30" }
    case "suspicious":
      return { bg: "bg-warning", text: "text-warning", line: "bg-warning/30" }
    case "blocked":
      return { bg: "bg-primary", text: "text-primary", line: "bg-primary/30" }
    default:
      return { bg: "bg-success", text: "text-success", line: "bg-success/30" }
  }
}

function getVerificationIcon(status: Verification["status"]) {
  switch (status) {
    case "pass":
      return <CheckCircle className="size-4 text-success" />
    case "fail":
      return <XCircle className="size-4 text-destructive" />
    default:
      return <AlertTriangle className="size-4 text-warning" />
  }
}

export function AIInsightsPanel({ threat }: AIInsightsPanelProps) {
  const [formattedTime, setFormattedTime] = useState<string>("")
  
  useEffect(() => {
    setFormattedTime(formatTimestamp(threat.timestamp))
  }, [threat.timestamp])

  return (
    <Card className="bg-card border-border h-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <Brain className="size-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold text-card-foreground">
                AI Analyst Insights
              </CardTitle>
              <p className="text-sm text-muted-foreground">Automated threat analysis & recommendations</p>
            </div>
          </div>
          <Badge 
            variant="outline" 
            className={cn(
              "text-xs uppercase font-semibold",
              threat.status === "pending" && "bg-destructive/10 text-destructive border-destructive/30",
              threat.status === "investigating" && "bg-warning/10 text-warning border-warning/30",
              threat.status === "monitoring" && "bg-primary/10 text-primary border-primary/30",
              threat.status === "resolved" && "bg-success/10 text-success border-success/30"
            )}
          >
            {threat.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Threat Summary */}
        <div className="rounded-lg bg-secondary/50 p-4">
          <h3 className="font-semibold text-card-foreground">{threat.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            {threat.severity === "critical" 
              ? `High-confidence threat detected for user ${threat.user}. Multiple indicators suggest coordinated attack activity with potential data exfiltration attempt. Immediate action recommended.`
              : threat.severity === "high"
              ? `Elevated risk activity detected for ${threat.user}. Pattern analysis indicates possible credential compromise attempt. Investigation recommended.`
              : `Anomalous behavior detected for ${threat.user}. AI analysis suggests this may be legitimate but warrants monitoring.`
            }
          </p>
          <div className="mt-3 flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5">
              <MapPin className="size-4 text-muted-foreground" />
              <span className="text-muted-foreground">Source: {threat.sourceIP}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="size-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                {formattedTime || "--:--:-- ---"}
              </span>
            </div>
          </div>
        </div>

        {/* Attack Timeline */}
        <div>
          <h4 className="flex items-center gap-2 text-sm font-semibold text-card-foreground mb-4">
            <Clock className="size-4" />
            Attack Timeline
          </h4>
          <div className="space-y-0">
            {threat.timeline.map((event, index) => {
              const styles = getTimelineStatusStyles(event.status)
              const isLast = index === threat.timeline.length - 1

              return (
                <div key={event.step} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={cn("size-8 rounded-full flex items-center justify-center text-xs font-bold text-white", styles.bg)}>
                      {event.step}
                    </div>
                    {!isLast && (
                      <div className={cn("w-0.5 flex-1 my-1", styles.line)} />
                    )}
                  </div>
                  <div className={cn("flex-1 pb-4", isLast && "pb-0")}>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-card-foreground text-sm">{event.event}</p>
                      <ArrowRight className="size-3 text-muted-foreground" />
                      <Badge variant="outline" className={cn("text-xs capitalize", 
                        event.status === "critical" && "bg-destructive/10 text-destructive border-destructive/30",
                        event.status === "suspicious" && "bg-warning/10 text-warning border-warning/30",
                        event.status === "blocked" && "bg-primary/10 text-primary border-primary/30",
                        event.status === "safe" && "bg-success/10 text-success border-success/30"
                      )}>
                        {event.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 font-mono">{event.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <Separator />

        {/* False Positive Verification */}
        <div>
          <h4 className="flex items-center gap-2 text-sm font-semibold text-card-foreground mb-4">
            <Shield className="size-4" />
            False Positive Verification
          </h4>
          <div className="space-y-2">
            {threat.verifications.map((verification) => (
              <div 
                key={verification.check}
                className={cn(
                  "flex items-center justify-between rounded-lg border p-3",
                  verification.status === "pass" && "bg-success/5 border-success/20",
                  verification.status === "fail" && "bg-destructive/5 border-destructive/20",
                  verification.status === "warning" && "bg-warning/5 border-warning/20"
                )}
              >
                <div className="flex items-center gap-3">
                  {getVerificationIcon(verification.status)}
                  <span className="text-sm text-card-foreground">{verification.check}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">{verification.result}</span>
                  <Badge 
                    variant="outline" 
                    className={cn(
                      "text-xs uppercase font-semibold",
                      verification.status === "pass" && "bg-success/10 text-success border-success/30",
                      verification.status === "fail" && "bg-destructive/10 text-destructive border-destructive/30",
                      verification.status === "warning" && "bg-warning/10 text-warning border-warning/30"
                    )}
                  >
                    {verification.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Action Buttons */}
        <div>
          <h4 className="text-sm font-semibold text-card-foreground mb-4">Recommended Actions</h4>
          <div className="flex flex-wrap gap-3">
            <Button className="bg-destructive hover:bg-destructive/90 text-destructive-foreground">
              <MonitorOff className="mr-2 size-4" />
              Isolate Host Device
            </Button>
            <Button variant="outline" className="border-warning text-warning hover:bg-warning/10">
              <UserX className="mr-2 size-4" />
              Revoke User Session
            </Button>
            <Button variant="outline" className="border-muted-foreground text-muted-foreground hover:bg-secondary">
              <XCircle className="mr-2 size-4" />
              Dismiss as False Positive
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
