import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { Store, DollarSign, Users, Zap, Settings, Globe } from 'lucide-react';

const features = [
  { icon: Store, title: 'White-Label', description: 'Brand our platform as your own.' },
  { icon: DollarSign, title: 'Flexible Pricing', description: 'Set your own pricing and margins.' },
  { icon: Users, title: 'Customer Management', description: 'Full control over your customers.' },
  { icon: Settings, title: 'Billing Integration', description: 'Integrate with your billing system.' },
  { icon: Globe, title: 'Multi-Tenant', description: 'Manage multiple customers from one portal.' },
  { icon: Zap, title: 'Quick Provisioning', description: 'Instant service activation.' }
];

export default function Resellers() {
  return (
    <PageLayout
      badge="Partners"
      title="Reseller Program"
      subtitle="White-label our platform and build your own communications business."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="resellers-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Reseller Benefits</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>
      </div>
    </PageLayout>
  );
}
