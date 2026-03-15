import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import { motion } from 'framer-motion';
import { Book, Code, Zap, MessageSquare, Users, FileText } from 'lucide-react';

const sections = [
  { icon: Book, title: 'Getting Started', description: 'Quick start guide and authentication', items: ['Authentication', 'Making Your First Call', 'Error Handling'] },
  { icon: Code, title: 'API Reference', description: 'Complete API documentation', items: ['REST Endpoints', 'GraphQL Schema', 'Webhooks'] },
  { icon: Zap, title: 'Guides', description: 'Step-by-step tutorials', items: ['Building AI Agents', 'IVR Setup', 'SMS Campaigns'] },
  { icon: MessageSquare, title: 'Communication', description: 'Voice, video, and messaging', items: ['Voice Calls', 'Video Conferencing', 'SMS/MMS'] },
  { icon: Users, title: 'AI Workforce', description: 'AI agent development', items: ['Agent Types', 'Training Models', 'Conversation Flows'] },
  { icon: FileText, title: 'Examples', description: 'Sample code and apps', items: ['Node.js', 'Python', 'React'] }
];

export default function Documentation() {
  return (
    <PageLayout
      badge="Developers"
      badgeColor="blue"
      title="Documentation"
      subtitle="Everything you need to build on VitelGlobal."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="documentation-page">
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section, idx) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 rounded-xl border border-border/50 bg-card/50 hover:border-blue-500/50 transition-all cursor-pointer group"
                data-testid={`docs-${section.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <Icon className="h-8 w-8 text-blue-500 mb-4" />
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-blue-400 transition-colors">
                  {section.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{section.description}</p>
                <ul className="space-y-1">
                  {section.items.map((item) => (
                    <li key={item} className="text-sm text-muted-foreground hover:text-blue-400 cursor-pointer">
                      → {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </section>

        {/* Search Box */}
        <section className="max-w-2xl mx-auto">
          <AnimatedSection>
            <div className="p-8 rounded-2xl bg-card/50 border border-border/50 text-center">
              <h3 className="text-xl font-semibold text-foreground mb-4">Search Documentation</h3>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for APIs, guides, examples..."
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                  data-testid="docs-search"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Press <kbd className="px-2 py-1 rounded bg-muted text-xs">⌘K</kbd> to search
              </p>
            </div>
          </AnimatedSection>
        </section>
      </div>
    </PageLayout>
  );
}
