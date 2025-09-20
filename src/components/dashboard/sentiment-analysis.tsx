'use client';

import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Protocol } from '@/lib/data';
import { TrendingUp, TrendingDown, AlertTriangle, Info } from 'lucide-react';

// This component will now simulate a live feed of alerts from the AI agent.
export function SentimentAnalysis({ protocols }: { protocols: Protocol[] }) {
  
  // Helper to generate a sentiment event for the feed
  const generateSentimentEvent = (protocol: Protocol) => {
    let Icon = Info;
    let color = 'text-muted-foreground';
    let message = 'Neutral sentiment detected.';

    if (protocol.currentSentimentScore >= 0.7) {
      Icon = TrendingUp;
      color = 'text-green-400';
      message = 'Positive sentiment trend identified.';
    } else if (protocol.currentSentimentScore < 0.4) {
      Icon = AlertTriangle;
      color = 'text-red-400';
      message = 'Negative sentiment alert; high risk chatter.';
    } else if (protocol.currentSentimentScore < 0.6) {
      Icon = TrendingDown;
      color = 'text-yellow-400';
      message = 'Slightly negative sentiment shift observed.';
    }

    const latestKeyword = protocol.flaggedKeywords.length > 0 
      ? protocol.flaggedKeywords.reduce((a, b) => a.count > b.count ? a : b)
      : null;

    if (latestKeyword) {
        message += ` Key topic: "${latestKeyword.keyword}".`
    }

    return {
      protocol,
      Icon,
      color,
      message,
      timestamp: `${Math.floor(Math.random() * 50) + 1}m ago` // Simulated time
    };
  };

  const sentimentFeed = protocols.map(generateSentimentEvent).sort(() => Math.random() - 0.5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Agent's Live Feed</CardTitle>
        <CardDescription>
          Live insights and alerts from the KaiaGuard AI agent.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
            {sentimentFeed.map((event, index) => (
                <div key={index} className="flex items-start gap-4">
                    <div className={`mt-1 ${event.color}`}>
                        <event.Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium">{event.protocol.name}</p>
                            <p className="text-xs text-muted-foreground">{event.timestamp}</p>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            {event.message}
                        </p>
                    </div>
                </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
