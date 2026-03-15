import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { TrendingUp, Target, Mail, BarChart, Users, Zap } from 'lucide-react';

const features = [
  { icon: Target, title: 'Lead Generation', description: 'AI-powered prospecting and lead capture across channels.' },
  { icon: Mail, title: 'Email Marketing', description: 'Automated campaigns with AI-optimized content and timing.' },
  { icon: TrendingUp, title: 'Conversion Optimization', description: 'A/B testing and AI recommendations to boost conversions.' },
  { icon: Users, title: 'Audience Segmentation', description: 'Dynamic segments based on behavior and AI predictions.' },
  { icon: BarChart, title: 'Attribution Analytics', description: 'Multi-touch attribution and ROI tracking.' },
  { icon: Zap, title: 'Marketing Automation', description: 'Complex workflows triggered by customer actions.' }
];

export default function GrowthCloud() {
  return (
    <PageLayout
      badge="Growth Cloud"
      badgeColor="green"
      title="Marketing & Growth Automation"
      subtitle="AI-powered marketing automation, lead generation, and customer engagement at scale."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="growth-cloud-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Growth Engine Features</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>

        <section className="py-16 rounded-3xl bg-emerald-500/5 border border-emerald-500/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '3x', label: 'Lead Conversion' },
              { value: '45%', label: 'Lower CAC' },
              { value: '10M+', label: 'Campaigns Sent' },
              { value: '89%', label: 'Email Deliverability' }
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl md:text-4xl font-bold text-emerald-400">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
