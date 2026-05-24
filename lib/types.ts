export interface TimelineEvent {
  step: number
  event: string
  time: string
  status: "suspicious" | "critical" | "blocked" | "safe"
}

export interface Verification {
  check: string
  result: string
  status: "pass" | "fail" | "warning"
}

export interface Threat {
  id: string
  title: string
  user: string
  threatScore: number
  severity: "critical" | "high" | "medium" | "low"
  sourceIP: string
  timestamp: Date
  tags: string[]
  status: "pending" | "investigating" | "monitoring" | "resolved"
  timeline: TimelineEvent[]
  verifications: Verification[]
}
