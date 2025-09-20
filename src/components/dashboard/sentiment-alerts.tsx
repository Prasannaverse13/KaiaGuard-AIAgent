'use client'

import React, { useState, useTransition } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bell, Siren, CheckCircle2 } from 'lucide-react';
import { checkForSentimentAlerts } from '@/app/actions';
import type { Protocol } from "@/lib/data"
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from '@/components/ui/separator';

type Alert = {
  protocolName: string;
  message: string;
  timestamp: Date;
  triggered: boolean;
}

export function SentimentAlerts({ protocols }: { protocols: Protocol[] }) {
  const [selectedProtocol, setSelectedProtocol] = useState<string>(protocols[0].id);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleCheck = () => {
    if (!selectedProtocol) return;
    startTransition(async () => {
      const result = await checkForSentimentAlerts(selectedProtocol);
      const protocolName = protocols.find(p => p.id === selectedProtocol)?.name || 'Unknown';

      if ('error' in result) {
        toast({
          variant: "destructive",
          title: "Check Failed",
          description: result.error,
        });
      } else {
        const newAlert: Alert = {
          protocolName,
          message: result.alertMessage || "No significant negative sentiment shift detected.",
          timestamp: new Date(),
          triggered: result.alertTriggered,
        };
        setAlerts(prev => [newAlert, ...prev]);
        
        if (result.alertTriggered) {
          toast({
            variant: "destructive",
            title: `🚨 Alert for ${protocolName}`,
            description: result.alertMessage,
          });
        } else {
            toast({
              title: `✅ All Clear for ${protocolName}`,
              description: "No significant negative sentiment shift detected.",
            });
        }
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sentiment Early Warning</CardTitle>
        <CardDescription>Monitor social sentiment for risks.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
           <Select value={selectedProtocol} onValueChange={setSelectedProtocol}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a protocol" />
            </SelectTrigger>
            <SelectContent>
              {protocols.map((p) => (
                <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={handleCheck} disabled={isPending}>
            <Bell className="mr-2 h-4 w-4" />
            Check
          </Button>
        </div>
        <Separator />
        <ScrollArea className="h-[150px] w-full pr-4">
          {alerts.length === 0 ? (
            <div className="flex items-center justify-center h-full text-center">
              <p className="text-sm text-muted-foreground">No checks performed yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {alerts.map((alert, index) => (
                <div key={index} className="flex items-start gap-3">
                  {alert.triggered ? <Siren className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" /> : <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />}
                  <div>
                    <p className={`text-sm font-medium ${alert.triggered ? 'text-destructive' : ''}`}>{alert.protocolName}</p>
                    <p className="text-xs text-muted-foreground">{alert.message}</p>
                    <p className="text-xs text-muted-foreground/70">{alert.timestamp.toLocaleTimeString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
