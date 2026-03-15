import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { Radio, Phone, Globe, BarChart, Users, Zap } from 'lucide-react';

const features = [
  { icon: Phone, title: 'Wholesale Voice', description: 'High-volume voice termination and origination.' },
  { icon: Globe, title: 'Global Coverage', description: 'Connectivity in 180+ countries.' },
  { icon: Radio, title: 'Network APIs', description: 'Programmable telecom infrastructure.' },
  { icon: BarChart, title: 'Traffic Analytics', description: 'Real-time monitoring and reporting.' },
  { icon: Users, title: 'Reseller Tools', description: 'White-label portal and billing.' },
  { icon: Zap, title: 'Number Porting', description: 'Seamless number migration.' }
];

export default function Telecom() {
  return (
    <PageLayout
      badge="Telecom"
      badgeColor="cyan"
      title="Telecom Solutions"
      subtitle="Enterprise-grade telecom infrastructure for carriers and service providers."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="telecom-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Telecom Features</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>
      </div>
    </PageLayout>
  );
}
