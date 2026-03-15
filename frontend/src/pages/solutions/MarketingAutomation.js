import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { Mail, Target, BarChart, Users, Zap, MessageSquare } from 'lucide-react';

const features = [
  { icon: Mail, title: 'Email Campaigns', description: 'AI-optimized email marketing with personalization.' },
  { icon: Target, title: 'Lead Scoring', description: 'Predictive scoring based on behavior and intent.' },
  { icon: BarChart, title: 'Campaign Analytics', description: 'Real-time performance and attribution tracking.' },
  { icon: Users, title: 'Audience Segments', description: 'Dynamic segmentation based on AI insights.' },
  { icon: Zap, title: 'Marketing Workflows', description: 'Complex automation triggered by customer actions.' },
  { icon: MessageSquare, title: 'SMS Marketing', description: 'Text campaigns with high engagement rates.' }
];

export default function MarketingAutomation() {
  return (
    <PageLayout
      badge="Solution"
      title="Marketing Automation"
      subtitle="Drive growth with AI-powered marketing campaigns and automation."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="marketing-automation-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Marketing Features</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>
      </div>
    </PageLayout>
  );
}
