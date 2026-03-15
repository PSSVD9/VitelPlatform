import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import { motion } from 'framer-motion';
import { Video, Calendar, Clock } from 'lucide-react';
import { Button } from '../../components/ui/button';

const webinars = [
  { title: 'Mastering AI Agents: From Deployment to Optimization', date: 'Jan 25, 2026', time: '11:00 AM PST', type: 'Upcoming' },
  { title: 'Enterprise Security in the Age of AI', date: 'Jan 20, 2026', time: '2:00 PM PST', type: 'Upcoming' },
  { title: 'Building Scalable Communication Systems', date: 'Jan 10, 2026', time: 'On-Demand', type: 'Recorded' },
  { title: 'HR Automation Best Practices', date: 'Dec 15, 2025', time: 'On-Demand', type: 'Recorded' },
  { title: 'Developer Deep Dive: API & SDK Workshop', date: 'Dec 1, 2025', time: 'On-Demand', type: 'Recorded' },
  { title: 'Customer Success Stories: AI in Action', date: 'Nov 20, 2025', time: 'On-Demand', type: 'Recorded' }
];

export default function Webinars() {
  return (
    <PageLayout
      badge="Resources"
      title="Webinars"
      subtitle="Live and on-demand webinars from industry experts."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-testid="webinars-page">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {webinars.map((webinar, idx) => (
            <motion.div
              key={webinar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-2xl border border-border/50 bg-card/50"
              data-testid={`webinar-${idx}`}
            >
              <div className="flex items-start justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs ${
                  webinar.type === 'Upcoming' ? 'bg-violet-500/20 text-violet-400' : 'bg-muted text-muted-foreground'
                }`}>
                  {webinar.type}
                </span>
                <Video className="h-5 w-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">{webinar.title}</h3>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  {webinar.date}
                </span>
                <span className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {webinar.time}
                </span>
              </div>
              <Button 
                variant={webinar.type === 'Upcoming' ? 'default' : 'outline'} 
                className="w-full rounded-full"
                data-testid={`webinar-cta-${idx}`}
              >
                {webinar.type === 'Upcoming' ? 'Register Now' : 'Watch Now'}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
