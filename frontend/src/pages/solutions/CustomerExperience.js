import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { Headphones, MessageSquare, BarChart, Users, Zap, Star } from 'lucide-react';

const features = [
  { icon: Headphones, title: 'Omnichannel Support', description: 'Voice, chat, email, SMS in one unified platform.' },
  { icon: MessageSquare, title: 'AI-First Resolution', description: 'AI agents resolve 85% of inquiries automatically.' },
  { icon: BarChart, title: 'Customer Analytics', description: 'Deep insights into customer behavior and sentiment.' },
  { icon: Users, title: 'Agent Assist', description: 'AI suggestions and knowledge base for human agents.' },
  { icon: Zap, title: 'Proactive Outreach', description: 'Automated follow-ups and satisfaction surveys.' },
  { icon: Star, title: 'Quality Management', description: 'Call scoring, coaching, and performance tracking.' }
];

export default function CustomerExperience() {
  return (
    <PageLayout
      badge="Solution"
      title="Customer Experience"
      subtitle="Deliver exceptional customer experiences with AI-powered support across every channel."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="customer-experience-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">CX Capabilities</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>
      </div>
    </PageLayout>
  );
}
