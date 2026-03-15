import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import PlatformArchitecture from '../../components/PlatformArchitecture';
import { motion } from 'framer-motion';
import { Database, Cloud, Server, Network, Lock, Zap } from 'lucide-react';

const layers = [
  { icon: Cloud, name: 'Application Layer', description: 'Six product clouds serving different business functions', color: 'violet' },
  { icon: Zap, name: 'AI Engine', description: 'Central AI processing for all platform intelligence', color: 'cyan' },
  { icon: Network, name: 'Integration Layer', description: 'APIs, webhooks, and third-party connectors', color: 'blue' },
  { icon: Database, name: 'Data Layer', description: 'Unified data platform with real-time sync', color: 'green' },
  { icon: Server, name: 'Infrastructure', description: 'Global edge network and compute clusters', color: 'orange' },
  { icon: Lock, name: 'Security', description: 'Zero-trust security framework', color: 'pink' }
];

export default function PlatformArchitecturePage() {
  return (
    <PageLayout
      badge="Architecture"
      badgeColor="cyan"
      title="Platform Architecture"
      subtitle="A deep dive into the technical architecture powering the AI Business Cloud Platform."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="architecture-page">
        {/* Interactive Diagram */}
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Cloud Architecture</h2>
          </AnimatedSection>
          <PlatformArchitecture />
        </section>

        {/* Architecture Layers */}
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Platform Layers</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Built on a modern, scalable architecture stack
            </p>
          </AnimatedSection>
          <div className="space-y-4">
            {layers.map((layer, idx) => {
              const Icon = layer.icon;
              return (
                <motion.div
                  key={layer.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center p-6 rounded-xl border border-border/50 bg-card/50 hover:border-violet-500/50 transition-all"
                  data-testid={`layer-${layer.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center mr-6">
                    <Icon className="h-6 w-6 text-violet-500" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground">{layer.name}</h3>
                    <p className="text-muted-foreground">{layer.description}</p>
                  </div>
                  <div className="hidden md:block text-sm text-muted-foreground">
                    Layer {layers.length - idx}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Technical Specs */}
        <section className="py-16 rounded-3xl bg-card/50 border border-border/50">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Technical Specifications</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-8">
            {[
              { label: 'Compute', value: 'Kubernetes orchestration with auto-scaling' },
              { label: 'Database', value: 'Distributed PostgreSQL with global replication' },
              { label: 'Cache', value: 'Redis cluster with sub-millisecond latency' },
              { label: 'Message Queue', value: 'Apache Kafka for event streaming' },
              { label: 'AI/ML', value: 'Custom LLM models + GPT-4 integration' },
              { label: 'CDN', value: 'Global edge network with 200+ PoPs' }
            ].map((spec) => (
              <div key={spec.label} className="text-center" data-testid={`spec-${spec.label.toLowerCase()}`}>
                <p className="text-lg font-semibold text-violet-400">{spec.label}</p>
                <p className="text-muted-foreground text-sm">{spec.value}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
