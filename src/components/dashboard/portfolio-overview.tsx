"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import { portfolioData, portfolioChartConfig } from '@/lib/data';

export function PortfolioOverview({ data }: { data: typeof portfolioData }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Portfolio Overview</CardTitle>
        <CardDescription>Your current holdings and performance.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-lg bg-card-foreground/5">
            <p className="text-sm text-muted-foreground">Total Value</p>
            <p className="text-2xl font-bold font-headline">${data.totalValue.toLocaleString('en-US')}</p>
          </div>
          <div className="p-4 rounded-lg bg-card-foreground/5">
            <p className="text-sm text-muted-foreground">Net APY</p>
            <p className="text-2xl font-bold font-headline text-accent">{data.netApy}%</p>
          </div>
        </div>
        <ChartContainer config={portfolioChartConfig} className="w-full h-[200px]">
          <ResponsiveContainer>
            <BarChart data={data.allocation} layout="vertical" margin={{ left: 10, right: 10 }}>
              <XAxis type="number" hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                tickLine={false}
                axisLine={false}
                tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }}
                width={80}
              />
              <Tooltip cursor={{ fill: 'hsl(var(--card))' }} content={<ChartTooltipContent hideLabel />} />
              <Bar dataKey="value" radius={5} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
