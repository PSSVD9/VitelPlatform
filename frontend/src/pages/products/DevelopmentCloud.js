import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { Code, FileText, Bot, Zap, Lock, Globe } from 'lucide-react';

const features = [
  { icon: Code, title: 'REST & GraphQL APIs', description: 'Comprehensive APIs for all platform capabilities.' },
  { icon: FileText, title: 'SDKs', description: 'Native SDKs for JavaScript, Python, Java, Go, and more.' },
  { icon: Bot, title: 'AI Agent Framework', description: 'Build custom AI agents with our agent development kit.' },
  { icon: Zap, title: 'Webhooks', description: 'Real-time event notifications for all platform events.' },
  { icon: Lock, title: 'OAuth 2.0', description: 'Secure authentication and authorization.' },
  { icon: Globe, title: 'Sandbox', description: 'Full-featured sandbox environment for testing.' }
];

export default function DevelopmentCloud() {
  return (
    <PageLayout
      badge="Development Cloud"
      badgeColor="blue"
      title="Developer Platform"
      subtitle="Build, extend, and integrate with powerful APIs, SDKs, and the AI Agent Framework."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="development-cloud-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Developer Tools</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>

        {/* Code Example */}
        <section>
          <AnimatedSection>
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-sm overflow-hidden">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <pre className="text-slate-300 overflow-x-auto">
{`// VitelGlobal SDK Example
import { VitelGlobal } from '@vitelglobal/sdk';

const client = new VitelGlobal({ apiKey: 'your-api-key' });

// Make a call
const call = await client.calls.create({
  to: '+1234567890',
  from: '+0987654321',
  agent: 'ai-receptionist'
});

// Listen for events
client.on('call.answered', (event) => {
  console.log('Call answered:', event.callId);
});`}
              </pre>
            </div>
          </AnimatedSection>
        </section>

        <section className="py-16 rounded-3xl bg-blue-500/5 border border-blue-500/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '500+', label: 'API Endpoints' },
              { value: '10+', label: 'SDK Languages' },
              { value: '2B+', label: 'API Calls/Day' },
              { value: '99.99%', label: 'API Uptime' }
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl md:text-4xl font-bold text-blue-400">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
