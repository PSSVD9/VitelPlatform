import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { Rocket, Code, Users, BarChart, Zap, Globe } from 'lucide-react';

const features = [
  { icon: Code, title: 'Developer APIs', description: 'Embed communications in your product.' },
  { icon: Users, title: 'Customer Success', description: 'AI-powered onboarding and support.' },
  { icon: BarChart, title: 'Usage Analytics', description: 'Track product usage and engagement.' },
  { icon: Zap, title: 'In-App Messaging', description: 'Real-time chat and notifications.' },
  { icon: Globe, title: 'Global Scale', description: 'Infrastructure that scales with your growth.' },
  { icon: Rocket, title: 'Fast Integration', description: 'SDKs and pre-built components.' }
];

export default function SaaS() {
  return (
    <PageLayout
      badge="SaaS"
      badgeColor="violet"
      title="SaaS Solutions"
      subtitle="Communications infrastructure and AI tools for SaaS companies."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="saas-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">SaaS Features</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>
      </div>
    </PageLayout>
  );
}
