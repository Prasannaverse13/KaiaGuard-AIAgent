'use client'
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Label } from '@/components/ui/label';

const riskLevels = [
  { value: 0, label: "Capital Preservation" },
  { value: 1, label: "Balanced" },
  { value: 2, label: "High Reward" },
];

export function RiskToleranceSettings() {
  const [riskLevel, setRiskLevel] = useState(1);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Risk Tolerance</CardTitle>
        <CardDescription>Set your preferred investment strategy.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 pt-2">
          <Slider
            defaultValue={[riskLevel]}
            max={2}
            step={1}
            onValueChange={(value) => setRiskLevel(value[0])}
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            {riskLevels.map(level => (
              <span key={level.value}>
                {level.label}
              </span>
            ))}
          </div>
          <p className="text-sm text-center pt-2">Current Strategy: <span className="font-bold font-headline text-primary">{riskLevels[riskLevel].label}</span></p>
        </div>
      </CardContent>
    </Card>
  );
}
