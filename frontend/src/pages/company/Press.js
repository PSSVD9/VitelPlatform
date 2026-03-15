import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import { motion } from 'framer-motion';
import { Calendar, ExternalLink } from 'lucide-react';
import { Button } from '../../components/ui/button';

const pressReleases = [
  { title: 'VitelGlobal Raises $500M Series E at $5B Valuation', date: 'Jan 10, 2026', category: 'Funding' },
  { title: 'Launching Growth Cloud: AI-Powered Marketing Automation', date: 'Dec 15, 2025', category: 'Product' },
  { title: 'VitelGlobal Named Leader in Gartner Magic Quadrant', date: 'Nov 20, 2025', category: 'Award' },
  { title: 'Partnership Announcement: Microsoft Azure Integration', date: 'Oct 5, 2025', category: 'Partnership' },
  { title: 'VitelGlobal Expands to 180 Countries', date: 'Sep 1, 2025', category: 'Expansion' },
  { title: 'AI Workforce Cloud Surpasses 2 Billion Conversations', date: 'Aug 15, 2025', category: 'Milestone' }
];

const coverage = [
  { outlet: 'TechCrunch', title: 'VitelGlobal is Changing Enterprise Communications' },
  { outlet: 'Forbes', title: 'The AI Company Powering the Future of Work' },
  { outlet: 'Wall Street Journal', title: 'Inside VitelGlobal\'s Rapid Rise' },
  { outlet: 'Bloomberg', title: 'VitelGlobal Leads the AI Communication Revolution' }
];

export default function Press() {
  return (
    <PageLayout
      badge="Company"
      title="Press & News"
      subtitle="The latest news and updates from VitelGlobal."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="press-page">
        {/* Press Releases */}
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Press Releases</h2>
          </AnimatedSection>
          <div className="space-y-4">
            {pressReleases.map((release, idx) => (
              <motion.div
                key={release.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="flex flex-col md:flex-row md:items-center justify-between p-6 rounded-xl border border-border/50 bg-card/50 hover:border-violet-500/50 transition-colors cursor-pointer group"
                data-testid={`press-${idx}`}
              >
                <div>
                  <span className="text-xs text-violet-400 uppercase tracking-wider">{release.category}</span>
                  <h3 className="font-semibold text-foreground mt-1 group-hover:text-violet-400 transition-colors">
                    {release.title}
                  </h3>
                </div>
                <div className="mt-2 md:mt-0 flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-1" />
                  {release.date}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Media Coverage */}
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">In The News</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {coverage.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 rounded-xl border border-border/50 bg-card/50 hover:border-cyan-500/50 transition-colors cursor-pointer group"
                data-testid={`coverage-${idx}`}
              >
                <span className="text-sm text-cyan-400 font-semibold">{item.outlet}</span>
                <h3 className="text-lg font-semibold text-foreground mt-2 group-hover:text-cyan-400 transition-colors">
                  {item.title}
                </h3>
                <div className="mt-4 flex items-center text-sm text-muted-foreground">
                  <span>Read Article</span>
                  <ExternalLink className="ml-1 h-4 w-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Press Kit */}
        <section className="text-center">
          <AnimatedSection>
            <div className="p-8 rounded-2xl bg-card/50 border border-border/50">
              <h3 className="text-xl font-semibold text-foreground mb-4">Press Kit</h3>
              <p className="text-muted-foreground mb-6">
                Download logos, brand guidelines, and executive bios.
              </p>
              <Button className="rounded-full" data-testid="download-press-kit">
                Download Press Kit
              </Button>
            </div>
          </AnimatedSection>
        </section>
      </div>
    </PageLayout>
  );
}
