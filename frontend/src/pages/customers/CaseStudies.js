import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const caseStudies = [
  {
    company: 'TechCorp Industries',
    industry: 'Technology',
    challenge: 'Handling 50,000+ daily customer calls with limited staff',
    solution: 'Deployed AI Receptionist and AI Support Agent',
    results: ['80% call automation', '40% cost reduction', '95% customer satisfaction']
  },
  {
    company: 'HealthFirst Medical',
    industry: 'Healthcare',
    challenge: 'HIPAA-compliant patient communication at scale',
    solution: 'Communication Cloud with AI appointment scheduling',
    results: ['60% fewer no-shows', '3x appointment capacity', '24/7 patient access']
  },
  {
    company: 'StaffPro Recruiting',
    industry: 'IT Staffing',
    challenge: 'Screening thousands of candidates efficiently',
    solution: 'Talent Cloud with AI Recruiting Agent',
    results: ['10,000 candidates/week', '70% faster hiring', '50% cost savings']
  },
  {
    company: 'Global Telecom Co',
    industry: 'Telecom',
    challenge: 'Modernizing legacy infrastructure',
    solution: 'Complete platform migration to VitelGlobal',
    results: ['99.999% uptime', '60% infrastructure savings', 'Global expansion']
  }
];

export default function CaseStudies() {
  return (
    <PageLayout
      badge="Customers"
      title="Case Studies"
      subtitle="See how leading companies transform their operations with VitelGlobal."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12" data-testid="case-studies-page">
        {caseStudies.map((study, idx) => (
          <motion.div
            key={study.company}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="p-8 rounded-2xl border border-border/50 bg-card/50 hover:border-violet-500/50 transition-all"
            data-testid={`case-study-${study.company.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="lg:w-1/3">
                <span className="text-sm text-violet-400">{study.industry}</span>
                <h3 className="text-2xl font-bold text-foreground mt-1">{study.company}</h3>
              </div>
              <div className="lg:w-2/3 space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Challenge</p>
                  <p className="text-foreground">{study.challenge}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Solution</p>
                  <p className="text-foreground">{study.solution}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Results</p>
                  <div className="flex flex-wrap gap-3">
                    {study.results.map((result) => (
                      <span key={result} className="flex items-center px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-sm">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        {result}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </PageLayout>
  );
}
