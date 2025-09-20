'use client'

import React, { useState, useTransition } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Bot } from 'lucide-react';
import { getRiskSummary } from '@/app/actions';
import type { Protocol } from "@/lib/data";
import { useToast } from '@/hooks/use-toast';

export function RiskAssessment({ protocols }: { protocols: Protocol[] }) {
  const [selectedProtocol, setSelectedProtocol] = useState<string>(protocols[0].id);
  const [riskSummary, setRiskSummary] = useState<string>('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleAnalysis = () => {
    if (!selectedProtocol) return;
    setRiskSummary('');
    startTransition(async () => {
      const result = await getRiskSummary(selectedProtocol);
      if ('error' in result) {
        toast({
          variant: "destructive",
          title: "Analysis Failed",
          description: result.error,
        });
        setRiskSummary('');
      } else {
        setRiskSummary(result.riskSummary);
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Risk Assessment</CardTitle>
        <CardDescription>Analyze protocol risk with AI.</CardDescription>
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
          <Button onClick={handleAnalysis} disabled={isPending}>
            Analyze
          </Button>
        </div>
        <div className="p-4 border rounded-lg min-h-[150px] bg-background">
          {isPending ? (
            <div className="space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ) : riskSummary ? (
            <ScrollArea className="h-[150px] w-full">
              <div className="flex items-start gap-3">
                <Bot className="w-5 h-5 flex-shrink-0 text-primary mt-1" />
                <p className="text-sm">{riskSummary}</p>
              </div>
            </ScrollArea>
          ) : (
            <div className="flex items-center justify-center h-full text-center p-4">
              <p className="text-sm text-muted-foreground">Select a protocol and click Analyze for an AI-generated risk summary.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
