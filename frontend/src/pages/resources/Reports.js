import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import { motion } from 'framer-motion';
import { BarChart, Download } from 'lucide-react';
import { Button } from '../../components/ui/button';

const reports = [
  { title: 'State of AI in Business 2026', type: 'Annual Report', year: '2026' },
  { title: 'Customer Experience Benchmark Report', type: 'Benchmark', year: '2026' },
  { title: 'Enterprise Communication Trends', type: 'Trend Report', year: '2026' },
  { title: 'AI Agent Performance Metrics', type: 'Performance', year: '2025' },
  { title: 'Global Telecom Infrastructure Report', type: 'Industry', year: '2025' },
  { title: 'Workforce Automation ROI Study', type: 'Research', year: '2025' }
];

export default function Reports() {
  return (
    <PageLayout
      badge="Resources"
      title="Reports"
      subtitle="Industry reports and research insights."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-testid="reports-page">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((report, idx) => (
            <motion.div
              key={report.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-2xl border border-border/50 bg-card/50 group"
              data-testid={`report-${idx}`}
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                <BarChart className="h-6 w-6 text-cyan-500" />
              </div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-xs text-cyan-400 uppercase tracking-wider">{report.type}</span>
                <span className="text-xs text-muted-foreground">· {report.year}</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-4">{report.title}</h3>
              <Button variant="outline" className="w-full rounded-full group-hover:bg-cyan-600 group-hover:text-white transition-colors" data-testid={`download-report-${idx}`}>
                <Download className="h-4 w-4 mr-2" />
                Download Report
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
