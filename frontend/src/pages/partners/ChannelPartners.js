import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { Building2, DollarSign, Users, Zap, Award, Globe } from 'lucide-react';

const features = [
  { icon: DollarSign, title: 'Competitive Margins', description: 'Industry-leading commission structure.' },
  { icon: Users, title: 'Sales Support', description: 'Dedicated partner success managers.' },
  { icon: Zap, title: 'Co-Marketing', description: 'Joint marketing campaigns and materials.' },
  { icon: Award, title: 'Certification', description: 'Partner training and certification programs.' },
  { icon: Globe, title: 'Deal Registration', description: 'Protect your deals with our registration system.' },
  { icon: Building2, title: 'Partner Portal', description: 'Access leads, resources, and analytics.' }
];

export default function ChannelPartners() {
  return (
    <PageLayout
      badge="Partners"
      title="Channel Partners"
      subtitle="Join our partner ecosystem and grow your business with VitelGlobal."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="channel-partners-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Partner Benefits</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>
      </div>
    </PageLayout>
  );
}
