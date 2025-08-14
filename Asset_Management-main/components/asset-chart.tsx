"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer } from "recharts"

const chartData = [
  { category: "Computers", physical: 245, digital: 12 },
  { category: "Software", physical: 0, digital: 156 },
  { category: "Furniture", physical: 189, digital: 0 },
  { category: "Vehicles", physical: 23, digital: 0 },
  { category: "Licenses", physical: 0, digital: 89 },
  { category: "Equipment", physical: 167, digital: 8 },
]

export function AssetChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Assets by Category</CardTitle>
        <CardDescription>Distribution of physical and digital assets</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            physical: {
              label: "Physical",
              color: "hsl(var(--chart-1))",
            },
            digital: {
              label: "Digital",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="category" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="physical" fill="var(--color-physical)" />
              <Bar dataKey="digital" fill="var(--color-digital)" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
