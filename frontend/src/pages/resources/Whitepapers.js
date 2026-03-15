import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import { motion } from 'framer-motion';
import { FileText, Download } from 'lucide-react';
import { Button } from '../../components/ui/button';

const whitepapers = [
  { title: 'The Complete Guide to AI in Business Communications', pages: 45, category: 'AI' },
  { title: 'Enterprise Security Architecture for Cloud Platforms', pages: 32, category: 'Security' },
  { title: 'ROI of AI Digital Employees: A Business Case', pages: 28, category: 'Business' },
  { title: 'Building a Modern Communication Stack', pages: 36, category: 'Technology' },
  { title: 'Compliance Guide: HIPAA, GDPR, and Beyond', pages: 52, category: 'Compliance' },
  { title: 'The Future of Work: AI and Human Collaboration', pages: 40, category: 'Future' }
];

export default function Whitepapers() {
  return (
    <PageLayout
      badge="Resources"
      title="Whitepapers"
      subtitle="In-depth research and guides from our experts."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-testid="whitepapers-page">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whitepapers.map((paper, idx) => (
            <motion.div
              key={paper.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-2xl border border-border/50 bg-card/50 group"
              data-testid={`whitepaper-${idx}`}
            >
              <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center mb-4">
                <FileText className="h-6 w-6 text-violet-500" />
              </div>
              <span className="text-xs text-violet-400 uppercase tracking-wider">{paper.category}</span>
              <h3 className="text-lg font-semibold text-foreground mt-2 mb-2">{paper.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{paper.pages} pages</p>
              <Button variant="outline" className="w-full rounded-full group-hover:bg-violet-600 group-hover:text-white transition-colors" data-testid={`download-${idx}`}>
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
