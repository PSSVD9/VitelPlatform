import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import { motion } from 'framer-motion';
import { MapPin, Clock, ArrowRight } from 'lucide-react';
import { Button } from '../../components/ui/button';

const departments = ['Engineering', 'Product', 'Sales', 'Marketing', 'Customer Success', 'Operations'];

const jobs = [
  { title: 'Senior AI Engineer', department: 'Engineering', location: 'San Francisco', type: 'Full-time' },
  { title: 'Product Manager - AI Workforce', department: 'Product', location: 'Remote', type: 'Full-time' },
  { title: 'Enterprise Account Executive', department: 'Sales', location: 'New York', type: 'Full-time' },
  { title: 'Full Stack Engineer', department: 'Engineering', location: 'London', type: 'Full-time' },
  { title: 'Content Marketing Manager', department: 'Marketing', location: 'Remote', type: 'Full-time' },
  { title: 'Customer Success Manager', department: 'Customer Success', location: 'Singapore', type: 'Full-time' },
  { title: 'DevOps Engineer', department: 'Engineering', location: 'San Francisco', type: 'Full-time' },
  { title: 'Sales Development Rep', department: 'Sales', location: 'Remote', type: 'Full-time' }
];

const benefits = [
  'Competitive salary + equity',
  'Unlimited PTO',
  'Remote-first culture',
  'Health, dental, vision',
  '401(k) matching',
  'Learning budget',
  'Home office stipend',
  'Parental leave'
];

export default function Careers() {
  return (
    <PageLayout
      badge="Company"
      title="Join Our Team"
      subtitle="Help us build the future of business communications and AI."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="careers-page">
        {/* Benefits */}
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why VitelGlobal?</h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="p-4 rounded-xl border border-border/50 bg-card/50 text-center">
                <p className="text-sm font-medium text-foreground">{benefit}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Departments */}
        <section>
          <AnimatedSection className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground">Browse by Department</h2>
          </AnimatedSection>
          <div className="flex flex-wrap justify-center gap-3">
            {departments.map((dept) => (
              <button
                key={dept}
                className="px-4 py-2 rounded-full border border-border/50 bg-card/50 text-sm text-muted-foreground hover:text-foreground hover:border-violet-500/50 transition-colors"
                data-testid={`dept-${dept.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {dept}
              </button>
            ))}
          </div>
        </section>

        {/* Job Listings */}
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Open Positions</h2>
          </AnimatedSection>
          <div className="space-y-4">
            {jobs.map((job, idx) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="flex flex-col md:flex-row md:items-center justify-between p-6 rounded-xl border border-border/50 bg-card/50 hover:border-violet-500/50 transition-colors group cursor-pointer"
                data-testid={`job-${job.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-violet-400 transition-colors">
                    {job.title}
                  </h3>
                  <div className="flex items-center space-x-4 mt-1 text-sm text-muted-foreground">
                    <span>{job.department}</span>
                    <span className="flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {job.location}
                    </span>
                    <span className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {job.type}
                    </span>
                  </div>
                </div>
                <div className="mt-4 md:mt-0 flex items-center text-violet-400">
                  <span className="text-sm">Apply Now</span>
                  <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
