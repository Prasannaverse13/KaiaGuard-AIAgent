"use client";

import React, { useState, useTransition } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Bot, Zap, Coins, ArrowRightLeft } from 'lucide-react';
import { Separator } from '../ui/separator';
import { assessProtocolDetails } from '@/app/actions';
import { Skeleton } from '../ui/skeleton';

export function AutomatedStrategyCard() {
  const [isAgentActive, setIsAgentActive] = useState(false);
  const [agentAction, setAgentAction] = useState("The agent is currently paused. Activate it to begin autonomous management.");
  const [isPending, startTransition] = useTransition();

  const handleAgentToggle = (isActive: boolean) => {
    setIsAgentActive(isActive);

    if (isActive) {
      setAgentAction("Agent is activating... Assessing market conditions...");
      startTransition(async () => {
        // In a real app, the agent would run its full workflow.
        // Here, we simulate it by assessing one of the protocols.
        const assessmentResult = await assessProtocolDetails('aqua-protocol');
        if ('error' in assessmentResult) {
          setAgentAction(`Error assessing protocol: ${assessmentResult.error}`);
        } else {
          // This is where the agent's "decision" is communicated.
          const summary = `Agent assessment complete for Aqua Protocol. ${assessmentResult.overallAssessment} No rebalance needed at this time.`;
          setAgentAction(summary);
        }
      });
    } else {
      setAgentAction("The agent is currently paused. Activate it to begin autonomous management.");
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
             <Bot className="h-6 w-6 text-primary" />
             <CardTitle>Automated Strategy</CardTitle>
          </div>
          <div className="flex items-center space-x-2">
            <Switch 
              id="agent-active" 
              checked={isAgentActive} 
              onCheckedChange={handleAgentToggle} 
            />
            <Label htmlFor="agent-active" className={isAgentActive ? 'text-primary font-semibold' : ''}>
              {isAgentActive ? "Active" : "Paused"}
            </Label>
          </div>
        </div>
        <CardDescription>
          Delegate funds to the KaiaGuard AI agent to autonomously manage and optimize your yield.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-4">
                 <Label htmlFor="delegate-amount" className="font-semibold">Amount to Delegate (USDT)</Label>
                <div className="flex gap-2">
                    <Input id="delegate-amount" placeholder="e.g., 1000" type="number" disabled={isAgentActive} />
                    <Button disabled={isAgentActive}>Delegate Funds</Button>
                </div>
                 <p className="text-xs text-muted-foreground">The agent will only manage the funds you delegate.</p>
            </div>
             <div className="space-y-4 rounded-lg bg-card-foreground/5 p-4">
                <h4 className="font-semibold">Performance Metrics</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                        <Coins className="h-4 w-4 text-green-400" />
                        <div>
                            <p className="text-muted-foreground">Yield Gained</p>
                            <p className="font-bold">+12.45 USDT</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <ArrowRightLeft className="h-4 w-4 text-muted-foreground" />
                        <div>
                            <p className="text-muted-foreground">Rebalances</p>
                            <p className="font-bold">3</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <Separator className="my-6" />

        <div className="flex items-start gap-4">
            <Zap className="h-5 w-5 text-yellow-400 flex-shrink-0 mt-1" />
            <div>
                <h4 className="font-semibold">Agent's Current Action</h4>
                {isPending ? (
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    {agentAction}
                  </p>
                )}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
