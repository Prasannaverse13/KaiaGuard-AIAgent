'use client';

import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import type { Protocol } from '@/lib/data';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';

export function SentimentAnalysis({ protocols }: { protocols: Protocol[] }) {
  const [selectedProtocolId, setSelectedProtocolId] = useState(protocols[0].id);

  const selectedProtocol = protocols.find((p) => p.id === selectedProtocolId)!;
  
  const getSentimentScoreColor = (score: number) => {
    if (score >= 0.7) return 'text-green-400';
    if (score >= 0.4) return 'text-yellow-400';
    return 'text-red-400';
  };

  const chartConfig = {
    sentiment: {
      label: 'Sentiment',
      color: `hsl(var(--${getSentimentScoreColor(selectedProtocol.currentSentimentScore).replace('text-', '').replace('-400','')}))`,
    },
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Sentiment Analysis</CardTitle>
        <CardDescription>
          Real-time social sentiment trends and keywords.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select value={selectedProtocolId} onValueChange={setSelectedProtocolId}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a protocol" />
          </SelectTrigger>
          <SelectContent>
            {protocols.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="space-y-4">
           <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Current Score</span>
            <span className={`text-2xl font-bold font-headline ${getSentimentScoreColor(selectedProtocol.currentSentimentScore)}`}>
              {selectedProtocol.currentSentimentScore.toFixed(2)}
            </span>
          </div>
          
          <div className="h-[100px]">
             <ChartContainer config={chartConfig} className="w-full h-full">
              <AreaChart data={selectedProtocol.sentimentTrend} margin={{ top: 5, right: 10, left: -30, bottom: 0 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="time" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <YAxis domain={[0, 1]} tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Area dataKey="value" type="natural" fill="var(--color-sentiment)" fillOpacity={0.4} stroke="var(--color-sentiment)" />
              </AreaChart>
            </ChartContainer>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-2">Flagged Keywords</h4>
            <div className="flex flex-wrap gap-2">
              {selectedProtocol.flaggedKeywords.map((kw, i) => (
                <Badge key={i} variant="secondary" className="font-normal">
                  {kw.keyword} <span className="ml-1.5 text-muted-foreground font-mono text-xs">{kw.count}</span>
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
