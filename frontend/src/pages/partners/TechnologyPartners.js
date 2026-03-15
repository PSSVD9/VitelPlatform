import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import { motion } from 'framer-motion';
import { Link2, Zap, Code, Globe } from 'lucide-react';

const partners = [
  { name: 'Salesforce', category: 'CRM' },
  { name: 'Microsoft', category: 'Productivity' },
  { name: 'Google Cloud', category: 'Infrastructure' },
  { name: 'AWS', category: 'Infrastructure' },
  { name: 'Workday', category: 'HR' },
  { name: 'ServiceNow', category: 'ITSM' },
  { name: 'Slack', category: 'Communication' },
  { name: 'Zoom', category: 'Communication' }
];

export default function TechnologyPartners() {
  return (
    <PageLayout
      badge="Partners"
      title="Technology Partners"
      subtitle="Integrate with leading technology platforms."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="technology-partners-page">
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {partners.map((partner, idx) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="p-6 rounded-xl border border-border/50 bg-card/50 text-center hover:border-violet-500/50 transition-colors"
              data-testid={`partner-${partner.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-lg font-bold text-violet-400">{partner.name[0]}</span>
              </div>
              <p className="font-semibold text-foreground">{partner.name}</p>
              <p className="text-sm text-muted-foreground">{partner.category}</p>
            </motion.div>
          ))}
        </section>
      </div>
    </PageLayout>
  );
}
