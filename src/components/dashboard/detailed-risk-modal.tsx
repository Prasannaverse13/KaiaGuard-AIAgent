'use client';

import React, { useEffect, useState, useTransition } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { assessProtocolDetails } from '@/app/actions';
import type { Protocol } from "@/lib/data";
import { Skeleton } from '../ui/skeleton';
import { Badge } from '../ui/badge';
import { Bot, ShieldCheck, Banknote, Users, TrendingUp } from 'lucide-react';
import { Separator } from '../ui/separator';

type Assessment = {
  smartContractSecurity: string;
  financialStability: string;
  reputationAndSentiment: string;
  overallAssessment: string;
}

export function DetailedRiskModal({
  protocol,
  isOpen,
  onClose,
}: {
  protocol: Protocol | null;
  isOpen: boolean;
  onClose: () => void;
}) {
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (protocol && isOpen) {
      setAssessment(null);
      startTransition(async () => {
        const result = await assessProtocolDetails(protocol.id);
        if ('error' in result) {
          console.error(result.error);
          // In a real app, you'd show a toast here.
          setAssessment(null); 
        } else {
          setAssessment(result);
        }
      });
    }
  }, [protocol, isOpen]);

  const getRiskScoreColor = (score: number) => {
    if (score <= 3) return 'bg-green-500/20 text-green-400 border-green-500/30';
    if (score <= 7) return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    return 'bg-red-500/20 text-red-500 border-red-500/30';
  };

  const renderLoadingSkeleton = () => (
    <div className="space-y-6 pt-4">
      <div className="space-y-2">
        <Skeleton className="h-5 w-1/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-5 w-1/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
      </div>
      <div className="spacey-2">
        <Skeleton className="h-5 w-1/4" />
        <Skeleton className="h-4 w-4/5" />
      </div>
      <Separator />
       <div className="space-y-2">
        <Skeleton className="h-5 w-1/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        {protocol ? (
          <>
            <DialogHeader>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-muted">{protocol.logo}</div>
                <div>
                  <DialogTitle className="text-2xl font-headline">{protocol.name}</DialogTitle>
                  <DialogDescription>AI-Powered Detailed Risk Breakdown</DialogDescription>
                </div>
                 <Badge variant="outline" className={`ml-auto text-lg ${getRiskScoreColor(protocol.riskScore)}`}>
                    {protocol.riskScore.toFixed(1)}
                    <span className="text-xs ml-1 text-muted-foreground">/10</span>
                 </Badge>
              </div>
            </DialogHeader>
            <div className="py-4 max-h-[60vh] overflow-y-auto pr-4">
              {isPending || !assessment ? renderLoadingSkeleton() : (
                 <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <ShieldCheck className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-semibold text-lg font-headline">Smart Contract Security</h3>
                            <p className="text-sm text-muted-foreground">{assessment.smartContractSecurity}</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                        <Banknote className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-semibold text-lg font-headline">Financial Stability</h3>
                            <p className="text-sm text-muted-foreground">{assessment.financialStability}</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                        <Users className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-semibold text-lg font-headline">Reputation & Sentiment</h3>
                            <p className="text-sm text-muted-foreground">{assessment.reputationAndSentiment}</p>
                        </div>
                    </div>
                    <Separator />
                     <div className="flex items-start gap-4 p-4 bg-card-foreground/5 rounded-lg">
                        <Bot className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-semibold text-lg font-headline">Agent's Overall Assessment</h3>
                            <p className="text-sm text-muted-foreground">{assessment.overallAssessment}</p>
                        </div>
                    </div>
                 </div>
              )}
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
