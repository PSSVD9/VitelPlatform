import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import PlatformArchitecture from '../../components/PlatformArchitecture';
import { Layers, Zap, Shield, Globe, Cpu, Link2 } from 'lucide-react';

const features = [
  { icon: Layers, title: 'Unified Architecture', description: 'All six clouds operate on a single unified data layer for seamless integration.' },
  { icon: Zap, title: 'Real-time Processing', description: 'Process millions of transactions, calls, and AI interactions in real-time.' },
  { icon: Shield, title: 'Enterprise Security', description: 'Bank-grade security with SOC 2, ISO 27001, and GDPR compliance.' },
  { icon: Globe, title: 'Global Infrastructure', description: 'Deployed across 180+ countries with local data residency options.' },
  { icon: Cpu, title: 'AI-Native', description: 'Built from the ground up with AI at the core, not bolted on.' },
  { icon: Link2, title: '500+ Integrations', description: 'Connect with your existing tools through pre-built integrations.' }
];

export default function PlatformOverview() {
  return (
    <PageLayout
      badge="Platform"
      badgeColor="violet"
      title="The AI Business Cloud Platform"
      subtitle="A complete operating system for modern business. Communications, AI workforce, automation, and enterprise applications unified in one intelligent ecosystem."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="platform-overview-page">
        {/* Platform Architecture */}
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Platform Architecture</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Six product clouds working together to power your entire organization
            </p>
          </AnimatedSection>
          <PlatformArchitecture />
        </section>

        {/* Key Features */}
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Platform Capabilities</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Enterprise-grade infrastructure designed for scale
            </p>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>

        {/* Stats */}
        <section className="py-16 rounded-3xl bg-card/50 border border-border/50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '99.99%', label: 'Uptime SLA' },
              { value: '<50ms', label: 'Avg Latency' },
              { value: '2B+', label: 'API Calls/Day' },
              { value: '180+', label: 'Countries' }
            ].map((stat) => (
              <div key={stat.label} data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <p className="text-3xl md:text-4xl font-bold gradient-text">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
