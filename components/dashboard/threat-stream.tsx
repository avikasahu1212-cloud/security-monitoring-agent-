"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { AlertTriangle, Clock, Globe, User } from "lucide-react"
import type { Threat } from "@/lib/types"

interface ThreatStreamProps {
  threats: Threat[]
  selectedThreat: Threat
  onSelectThreat: (threat: Threat) => void
}

function getSeverityStyles(severity: Threat["severity"]) {
  switch (severity) {
    case "critical":
      return {
        badge: "bg-destructive/20 text-destructive border-destructive/30",
        border: "border-destructive/50",
        glow: "shadow-destructive/20",
      }
    case "high":
      return {
        badge: "bg-warning/20 text-warning border-warning/30",
        border: "border-warning/50",
        glow: "shadow-warning/20",
      }
    case "medium":
      return {
        badge: "bg-primary/20 text-primary border-primary/30",
        border: "border-primary/50",
        glow: "shadow-primary/20",
      }
    default:
      return {
        badge: "bg-success/20 text-success border-success/30",
        border: "border-success/50",
        glow: "shadow-success/20",
      }
  }
}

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
    const interval = setInterval(update, 10000) // Update every 10 seconds
    return () => clearInterval(interval)
  }, [date])
  
  return <>{timeAgo || "..."}</>
}

export function ThreatStream({ threats, selectedThreat, onSelectThreat }: ThreatStreamProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-card-foreground">
            Prioritized Threat Stream
          </CardTitle>
          <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/30">
            {threats.filter(t => t.severity === "critical").length} Critical
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">Real-time AI-prioritized security events</p>
      </CardHeader>
      <CardContent className="space-y-3">
        {threats.map((threat) => {
          const styles = getSeverityStyles(threat.severity)
          const isSelected = selectedThreat.id === threat.id
          const isCritical = threat.severity === "critical"

          return (
            <button
              key={threat.id}
              onClick={() => onSelectThreat(threat)}
              className={cn(
                "w-full rounded-lg border p-4 text-left transition-all",
                styles.border,
                isSelected && "ring-2 ring-primary bg-accent",
                isCritical && "animate-pulse-critical",
                !isSelected && "hover:bg-accent/50"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge className={cn("text-xs font-semibold uppercase", styles.badge)}>
                      {threat.severity}
                    </Badge>
                    <span className="text-xs font-mono text-muted-foreground">{threat.id}</span>
                  </div>
                  <h3 className="mt-2 font-semibold text-card-foreground line-clamp-2">
                    {threat.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <User className="size-3" />
                      {threat.user}
                    </span>
                    <span className="flex items-center gap-1">
                      <Globe className="size-3" />
                      {threat.sourceIP}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" />
                      <TimeAgo date={threat.timestamp} />
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-1.5">
                    <AlertTriangle className={cn("size-4", threat.severity === "critical" ? "text-destructive" : "text-warning")} />
                    <span className={cn(
                      "text-lg font-bold",
                      threat.threatScore >= 80 ? "text-destructive" : 
                      threat.threatScore >= 60 ? "text-warning" : "text-primary"
                    )}>
                      {threat.threatScore}
                    </span>
                    <span className="text-xs text-muted-foreground">/100</span>
                  </div>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {threat.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs bg-secondary/50">
                    {tag}
                  </Badge>
                ))}
              </div>
            </button>
          )
        })}
      </CardContent>
    </Card>
  )
}
