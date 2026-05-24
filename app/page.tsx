"use client"

import { useState } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Header } from "@/components/dashboard/header"
import { MetricsCards } from "@/components/dashboard/metrics-cards"
import { ThreatStream } from "@/components/dashboard/threat-stream"
import { AIInsightsPanel } from "@/components/dashboard/ai-insights-panel"
import { AlertVolumeChart } from "@/components/dashboard/alert-volume-chart"
import type { Threat } from "@/lib/types"

const threats: Threat[] = [
  {
    id: "THR-001",
    title: "Potential Ransomware Stage / Impossible Travel",
    user: "marketing_exec_01",
    threatScore: 92,
    severity: "critical",
    sourceIP: "185.143.223.47",
    timestamp: new Date(Date.now() - 1000 * 60 * 3),
    tags: ["MITRE ATT&CK: T1078", "Impossible Travel", "Data Exfiltration"],
    status: "pending",
    timeline: [
      { step: 1, event: "Successful Login (Mumbai, India)", time: "14:23:01 UTC", status: "suspicious" },
      { step: 2, event: "Remote Login 10m later (Moscow, Russia)", time: "14:33:45 UTC", status: "critical" },
      { step: 3, event: "Bulk Data Download Attempt (2.3GB)", time: "14:35:12 UTC", status: "critical" },
      { step: 4, event: "Registry Change Script Blocked", time: "14:36:58 UTC", status: "blocked" },
    ],
    verifications: [
      { check: "HR Holiday Records", result: "Not on Vacation", status: "fail" },
      { check: "VirusTotal IP Reputation", result: "14/70 Malicious Flags", status: "fail" },
      { check: "User Device Fingerprint", result: "Unknown Device", status: "fail" },
      { check: "MFA Status", result: "Bypassed via Session Token", status: "fail" },
    ],
  },
  {
    id: "THR-002",
    title: "Brute Force Authentication Attempt",
    user: "admin_svc_account",
    threatScore: 76,
    severity: "high",
    sourceIP: "91.234.56.78",
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    tags: ["MITRE ATT&CK: T1110", "Credential Stuffing"],
    status: "investigating",
    timeline: [
      { step: 1, event: "47 Failed Login Attempts", time: "14:08:00 UTC", status: "suspicious" },
      { step: 2, event: "IP Throttled by Firewall", time: "14:12:30 UTC", status: "blocked" },
      { step: 3, event: "New IP Same Pattern Detected", time: "14:18:15 UTC", status: "critical" },
    ],
    verifications: [
      { check: "IP Geolocation", result: "Known VPN Exit Node", status: "fail" },
      { check: "Password Spray Pattern", result: "Detected", status: "fail" },
      { check: "Target Account Status", result: "Service Account - High Privilege", status: "warning" },
    ],
  },
  {
    id: "THR-003",
    title: "Unusual API Access Pattern",
    user: "dev_team_03",
    threatScore: 45,
    severity: "medium",
    sourceIP: "10.0.1.156",
    timestamp: new Date(Date.now() - 1000 * 60 * 42),
    tags: ["API Anomaly", "Internal"],
    status: "monitoring",
    timeline: [
      { step: 1, event: "API Rate Limit Exceeded", time: "13:45:00 UTC", status: "suspicious" },
      { step: 2, event: "Accessing Unusual Endpoints", time: "13:48:22 UTC", status: "suspicious" },
    ],
    verifications: [
      { check: "User Department", result: "Engineering - Authorized", status: "pass" },
      { check: "Time of Access", result: "Within Work Hours", status: "pass" },
      { check: "Data Sensitivity", result: "Low Risk Endpoints", status: "pass" },
    ],
  },
]

export default function DashboardPage() {
  const [selectedThreat, setSelectedThreat] = useState<Threat>(threats[0])

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <MetricsCards />
          <div className="mt-6 grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <ThreatStream 
                threats={threats} 
                selectedThreat={selectedThreat}
                onSelectThreat={setSelectedThreat}
              />
              <div className="mt-6">
                <AlertVolumeChart />
              </div>
            </div>
            <div className="lg:col-span-3">
              <AIInsightsPanel threat={selectedThreat} />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
