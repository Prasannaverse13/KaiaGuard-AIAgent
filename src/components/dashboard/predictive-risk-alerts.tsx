"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, ShieldAlert, Waves } from "lucide-react";

const alerts = [
  {
    Icon: ShieldAlert,
    color: "text-red-400",
    title: "Potential Flash Loan Attack Vector",
    protocol: "Bolt Finance",
    timestamp: "2m ago",
    description: "Agent detected anomalous collateral movements consistent with attack preparation."
  },
  {
    Icon: Waves,
    color: "text-yellow-400",
    title: "Liquidity Risk Forecast",
    protocol: "Terra Yield",
    timestamp: "15m ago",
    description: "Predictive model forecasts a potential liquidity drain based on recent whale withdrawals."
  },
  {
    Icon: AlertTriangle,
    color: "text-yellow-400",
    title: "Anomalous Whale Activity",
    protocol: "Stable Pool",
    timestamp: "45m ago",
    description: "A series of large, rapid swaps detected. Monitoring for market impact."
  }
];

export function PredictiveRiskAlerts() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <AlertTriangle className="h-6 w-6 text-red-400" />
          <CardTitle>Predictive Risk & Anomaly Alerts</CardTitle>
        </div>
        <CardDescription>
          Forward-looking threats and anomalies identified by the AI agent.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alerts.map((alert, index) => (
            <div key={index} className="flex items-start gap-4">
              <alert.Icon className={`h-5 w-5 flex-shrink-0 mt-1 ${alert.color}`} />
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">{alert.title}</p>
                  <p className="text-xs text-muted-foreground">{alert.timestamp}</p>
                </div>
                 <p className="text-sm font-medium text-muted-foreground">{alert.protocol}</p>
                <p className="text-sm text-muted-foreground">
                  {alert.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
