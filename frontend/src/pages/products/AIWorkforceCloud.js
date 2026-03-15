import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import AIEmployeesSection from '../../components/AIEmployeesSection';
import FeatureGrid from '../../components/FeatureGrid';
import { Bot, Brain, Zap, MessageSquare, BarChart, Settings } from 'lucide-react';

const features = [
  { icon: Bot, title: 'AI Agent Builder', description: 'Create custom AI agents with no-code tools or full API access.' },
  { icon: Brain, title: 'Natural Language', description: 'Advanced NLU for human-like conversations in 50+ languages.' },
  { icon: Zap, title: 'Instant Deployment', description: 'Deploy AI agents across channels in minutes.' },
  { icon: MessageSquare, title: 'Multi-Channel', description: 'Voice, chat, email, SMS - all from one agent.' },
  { icon: BarChart, title: 'Performance Analytics', description: 'Track agent performance, ROI, and improvement areas.' },
  { icon: Settings, title: 'Human Escalation', description: 'Seamless handoff to human agents when needed.' }
];

export default function AIWorkforceCloud() {
  return (
    <PageLayout
      badge="AI Workforce Cloud"
      badgeColor="cyan"
      title="AI Digital Employees"
      subtitle="Deploy intelligent AI agents that handle calls, qualify leads, support customers, and recruit talent 24/7."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="ai-workforce-cloud-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Pre-Built AI Agents</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Ready-to-deploy AI employees for every business function
            </p>
          </AnimatedSection>
          <AIEmployeesSection />
        </section>

        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Platform Capabilities</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>

        <section className="py-16 rounded-3xl bg-cyan-500/5 border border-cyan-500/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '2B+', label: 'Conversations' },
              { value: '99.2%', label: 'Accuracy' },
              { value: '50+', label: 'Languages' },
              { value: '80%', label: 'Cost Reduction' }
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl md:text-4xl font-bold text-cyan-400">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
