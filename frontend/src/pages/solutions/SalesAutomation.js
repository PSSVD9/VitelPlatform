import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { Target, Phone, Mail, BarChart, Users, Zap } from 'lucide-react';

const features = [
  { icon: Target, title: 'Lead Qualification', description: 'AI agents qualify leads 24/7 with intelligent conversations.' },
  { icon: Phone, title: 'Outbound Dialing', description: 'Power dialer with AI-optimized contact strategies.' },
  { icon: Mail, title: 'Sales Sequences', description: 'Multi-channel outreach with personalized messaging.' },
  { icon: BarChart, title: 'Pipeline Analytics', description: 'Forecasting and deal insights powered by AI.' },
  { icon: Users, title: 'CRM Integration', description: 'Seamless sync with Salesforce, HubSpot, and more.' },
  { icon: Zap, title: 'Meeting Booking', description: 'AI schedules demos and follow-ups automatically.' }
];

export default function SalesAutomation() {
  return (
    <PageLayout
      badge="Solution"
      title="Sales Automation"
      subtitle="Accelerate revenue with AI-powered prospecting, qualification, and conversion."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="sales-automation-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Sales Features</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>
      </div>
    </PageLayout>
  );
}
