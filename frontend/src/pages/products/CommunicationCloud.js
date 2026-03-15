import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { Phone, Video, MessageSquare, Headphones, Globe, Zap, BarChart, Users } from 'lucide-react';

const features = [
  { icon: Phone, title: 'Business Phone System', description: 'Enterprise VoIP with HD voice, call recording, and advanced routing.' },
  { icon: Video, title: 'Video Conferencing', description: 'HD video meetings with screen sharing, recording, and transcription.' },
  { icon: MessageSquare, title: 'Unified Messaging', description: 'SMS, MMS, team chat, and customer messaging in one inbox.' },
  { icon: Headphones, title: 'Contact Center', description: 'Omnichannel contact center with IVR, queuing, and analytics.' },
  { icon: Globe, title: 'Global Numbers', description: 'Local and toll-free numbers in 180+ countries.' },
  { icon: BarChart, title: 'Analytics', description: 'Real-time dashboards and call analytics.' }
];

export default function CommunicationCloud() {
  return (
    <PageLayout
      badge="Communication Cloud"
      badgeColor="violet"
      title="Unified Business Communications"
      subtitle="Voice, video, messaging, and contact center unified in one platform with AI-powered automation."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="communication-cloud-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Complete Communication Stack</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to communicate with customers and teams
            </p>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>

        <section className="py-16 rounded-3xl bg-violet-500/5 border border-violet-500/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '99.999%', label: 'Uptime' },
              { value: '180+', label: 'Countries' },
              { value: '50M+', label: 'Calls/Day' },
              { value: '<100ms', label: 'Latency' }
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl md:text-4xl font-bold text-violet-400">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
