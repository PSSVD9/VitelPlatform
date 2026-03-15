import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import { motion } from 'framer-motion';
import { Code, Zap, Lock, Globe, BarChart, FileText } from 'lucide-react';

const endpoints = [
  { category: 'Communication', items: ['Calls', 'Messages', 'Conferences', 'Numbers'] },
  { category: 'AI Workforce', items: ['Agents', 'Conversations', 'Intents', 'Training'] },
  { category: 'Growth', items: ['Campaigns', 'Leads', 'Analytics', 'Segments'] },
  { category: 'HR & Payroll', items: ['Employees', 'Payroll', 'Time', 'Benefits'] }
];

export default function APIPlatform() {
  return (
    <PageLayout
      badge="Developers"
      badgeColor="blue"
      title="API Platform"
      subtitle="Comprehensive REST and GraphQL APIs to build anything on VitelGlobal."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="api-platform-page">
        {/* API Overview */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Code, label: 'REST & GraphQL', value: 'Both supported' },
            { icon: Zap, label: 'Webhooks', value: 'Real-time events' },
            { icon: Lock, label: 'OAuth 2.0', value: 'Secure auth' },
            { icon: Globe, label: 'Rate Limits', value: '10,000 req/min' }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-6 rounded-xl border border-border/50 bg-card/50 text-center"
              >
                <Icon className="h-8 w-8 mx-auto mb-3 text-blue-500" />
                <p className="font-semibold text-foreground">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.value}</p>
              </motion.div>
            );
          })}
        </section>

        {/* API Categories */}
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">API Endpoints</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {endpoints.map((category, idx) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 rounded-xl border border-border/50 bg-card/50"
              >
                <h3 className="font-semibold text-foreground mb-4">{category.category}</h3>
                <ul className="space-y-2">
                  {category.items.map((item) => (
                    <li key={item} className="text-sm text-muted-foreground flex items-center">
                      <span className="w-2 h-2 rounded-full bg-blue-500 mr-2" />
                      /api/{item.toLowerCase()}
                    </li>
                  ))}
                </ul>
              </motion.div>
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
                <span className="text-slate-400 text-xs ml-4">Example API Request</span>
              </div>
              <pre className="text-slate-300 overflow-x-auto">
{`curl -X POST https://api.vitelglobal.com/v1/calls \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "+14155551234",
    "from": "+14155555678",
    "agent_id": "agent_receptionist_001",
    "webhook_url": "https://your-app.com/webhooks/calls"
  }'`}
              </pre>
            </div>
          </AnimatedSection>
        </section>
      </div>
    </PageLayout>
  );
}
