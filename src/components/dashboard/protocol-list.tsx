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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Protocol } from '@/lib/data';
import { DetailedRiskModal } from './detailed-risk-modal';

export function ProtocolList({ protocols }: { protocols: Protocol[] }) {
  const [selectedProtocol, setSelectedProtocol] = useState<Protocol | null>(null);

  const getRiskScoreColor = (score: number) => {
    if (score <= 3) return 'text-green-400';
    if (score <= 7) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getSentimentScoreColor = (score: number) => {
    if (score >= 0.7) return 'text-green-400';
    if (score >= 0.4) return 'text-yellow-400';
    return 'text-red-400';
  };


  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Yield Opportunities</CardTitle>
          <CardDescription>
            AI-assessed protocols on the Kaia network. Click a protocol for a detailed risk analysis.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Protocol</TableHead>
                <TableHead className="text-right">APY</TableHead>
                <TableHead className="text-right">TVL ($M)</TableHead>
                <TableHead className="text-center">Risk Score</TableHead>
                <TableHead className="text-center">Sentiment</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {protocols.map((protocol) => (
                <TableRow key={protocol.id} onClick={() => setSelectedProtocol(protocol)} className="cursor-pointer">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-md bg-muted">
                        {protocol.logo}
                      </div>
                      <span className="font-medium">{protocol.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium text-accent">
                    {protocol.apy}%
                  </TableCell>
                  <TableCell className="text-right">{protocol.tvl}</TableCell>
                  <TableCell className="text-center">
                    <Badge
                      variant="outline"
                       className={`font-bold border-0 text-base ${getRiskScoreColor(protocol.riskScore)}`}
                    >
                      {protocol.riskScore.toFixed(1)}/10
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                     <Badge
                      variant="outline"
                      className={`font-bold border-0 text-base ${getSentimentScoreColor(protocol.currentSentimentScore)}`}
                    >
                      {protocol.currentSentimentScore.toFixed(1)}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      {selectedProtocol && (
          <DetailedRiskModal
            protocol={selectedProtocol}
            isOpen={!!selectedProtocol}
            onClose={() => setSelectedProtocol(null)}
          />
      )}
    </>
  );
}
