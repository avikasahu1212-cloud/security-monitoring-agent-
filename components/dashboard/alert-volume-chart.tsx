"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Area, 
  AreaChart, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { hour: "00:00", total: 580, filtered: 545 },
  { hour: "02:00", total: 420, filtered: 398 },
  { hour: "04:00", total: 310, filtered: 295 },
  { hour: "06:00", total: 450, filtered: 421 },
  { hour: "08:00", total: 890, filtered: 842 },
  { hour: "10:00", total: 1250, filtered: 1178 },
  { hour: "12:00", total: 1480, filtered: 1395 },
  { hour: "14:00", total: 1320, filtered: 1245 },
  { hour: "16:00", total: 980, filtered: 923 },
  { hour: "18:00", total: 720, filtered: 678 },
  { hour: "20:00", total: 650, filtered: 612 },
  { hour: "22:00", total: 540, filtered: 508 },
]

const chartConfig = {
  total: {
    label: "Total Alerts",
    color: "var(--chart-4)",
  },
  filtered: {
    label: "AI Filtered",
    color: "var(--chart-2)",
  },
}

export function AlertVolumeChart() {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-card-foreground">
          Alert Volume vs AI Filtered
        </CardTitle>
        <p className="text-sm text-muted-foreground">Last 24 hours - showing noise reduction effectiveness</p>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="totalGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--chart-4)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--chart-4)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="filteredGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis 
                dataKey="hour" 
                stroke="var(--muted-foreground)" 
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="var(--muted-foreground)" 
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip 
                content={<ChartTooltipContent />}
                cursor={{ stroke: "var(--border)", strokeWidth: 1 }}
              />
              <Legend 
                verticalAlign="top" 
                height={36}
                formatter={(value) => (
                  <span className="text-xs text-muted-foreground">
                    {value === "total" ? "Total Alerts" : "AI Filtered (Safe)"}
                  </span>
                )}
              />
              <Area
                type="monotone"
                dataKey="total"
                stroke="var(--chart-4)"
                strokeWidth={2}
                fill="url(#totalGradient)"
                name="total"
              />
              <Area
                type="monotone"
                dataKey="filtered"
                stroke="var(--chart-2)"
                strokeWidth={2}
                fill="url(#filteredGradient)"
                name="filtered"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
        <div className="mt-4 flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="size-3 rounded-full bg-chart-4" />
            <span className="text-muted-foreground">Total Alerts: 9,590</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="size-3 rounded-full bg-chart-2" />
            <span className="text-muted-foreground">AI Filtered: 9,040 (94.3%)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
