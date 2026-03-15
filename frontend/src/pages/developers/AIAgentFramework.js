import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { Bot, Brain, MessageSquare, Zap, Code, Settings } from 'lucide-react';

const features = [
  { icon: Bot, title: 'Agent Builder', description: 'Visual builder for creating AI agents without code.' },
  { icon: Brain, title: 'NLU Engine', description: 'Advanced natural language understanding for conversations.' },
  { icon: MessageSquare, title: 'Dialog Manager', description: 'Design complex conversation flows with ease.' },
  { icon: Zap, title: 'Actions & Webhooks', description: 'Trigger external actions and integrate with your systems.' },
  { icon: Code, title: 'Custom Code', description: 'Write custom logic in JavaScript or Python.' },
  { icon: Settings, title: 'Agent Analytics', description: 'Monitor performance and improve over time.' }
];

export default function AIAgentFramework() {
  return (
    <PageLayout
      badge="Developers"
      badgeColor="cyan"
      title="AI Agent Framework"
      subtitle="Build intelligent conversational AI agents with our comprehensive framework."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="ai-agent-framework-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Framework Features</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>

        {/* Agent Types */}
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Pre-Built Agent Templates</h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {['Receptionist', 'Sales', 'Support', 'Recruiting', 'Scheduler'].map((type) => (
              <div
                key={type}
                className="p-4 rounded-xl border border-border/50 bg-card/50 text-center hover:border-cyan-500/50 transition-colors"
                data-testid={`agent-template-${type.toLowerCase()}`}
              >
                <Bot className="h-8 w-8 mx-auto mb-2 text-cyan-500" />
                <p className="font-medium text-foreground">{type}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Code Example */}
        <section>
          <AnimatedSection>
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-sm overflow-hidden">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-slate-400 text-xs ml-4">agent-config.yaml</span>
              </div>
              <pre className="text-slate-300 overflow-x-auto">
{`name: sales-agent
type: conversational
version: 1.0

intents:
  - name: greeting
    examples:
      - "Hello"
      - "Hi there"
      - "Good morning"
    response: "Hello! How can I help you today?"
    
  - name: pricing
    examples:
      - "What are your prices?"
      - "How much does it cost?"
    action: lookup_pricing
    
actions:
  lookup_pricing:
    type: webhook
    url: https://api.example.com/pricing
    method: GET`}
              </pre>
            </div>
          </AnimatedSection>
        </section>
      </div>
    </PageLayout>
  );
}
