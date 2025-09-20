import { PortfolioOverview } from '@/components/dashboard/portfolio-overview';
import { ProtocolList } from '@/components/dashboard/protocol-list';
import { SentimentAnalysis } from '@/components/dashboard/sentiment-analysis';
import { RiskToleranceSettings } from '@/components/dashboard/risk-tolerance-settings';
import { protocols } from '@/lib/data';
import { AutomatedStrategyCard } from '@/components/dashboard/automated-strategy-card';
import { PredictiveRiskAlerts } from '@/components/dashboard/predictive-risk-alerts';

export default function DashboardPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <PortfolioOverview />
        <AutomatedStrategyCard />
        <ProtocolList protocols={protocols} />
      </div>
      <div className="lg:col-span-1 space-y-6">
        <RiskToleranceSettings />
        <PredictiveRiskAlerts />
        <SentimentAnalysis protocols={protocols} />
      </div>
    </div>
  );
}
