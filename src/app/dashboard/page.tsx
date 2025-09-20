import { PortfolioOverview } from '@/components/dashboard/portfolio-overview';
import { ProtocolList } from '@/components/dashboard/protocol-list';
import { RiskAssessment } from '@/components/dashboard/risk-assessment';
import { RiskToleranceSettings } from '@/components/dashboard/risk-tolerance-settings';
import { SentimentAlerts } from '@/components/dashboard/sentiment-alerts';
import { protocols, portfolioData } from '@/lib/data';

export default function DashboardPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <PortfolioOverview data={portfolioData} />
        <ProtocolList protocols={protocols} />
      </div>
      <div className="lg:col-span-1 space-y-6">
        <RiskToleranceSettings />
        <RiskAssessment protocols={protocols} />
        <SentimentAlerts protocols={protocols} />
      </div>
    </div>
  );
}
