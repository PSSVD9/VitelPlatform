import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import { motion } from 'framer-motion';
import { Linkedin, Twitter } from 'lucide-react';

const executives = [
  { name: 'Robert Chen', role: 'CEO & Co-Founder', bio: '20+ years in enterprise software. Previously VP at Salesforce.' },
  { name: 'Sarah Martinez', role: 'CTO & Co-Founder', bio: 'Former engineering director at Google. PhD in Computer Science.' },
  { name: 'Michael Johnson', role: 'CFO', bio: '15 years in tech finance. Previously CFO at two successful IPOs.' },
  { name: 'Jennifer Lee', role: 'COO', bio: 'Operations expert with experience scaling global teams.' },
  { name: 'David Park', role: 'Chief Revenue Officer', bio: 'Led sales teams at ServiceNow and Twilio.' },
  { name: 'Amanda Wilson', role: 'Chief Product Officer', bio: 'Product leader with experience at Microsoft and Stripe.' },
  { name: 'James Thompson', role: 'Chief AI Officer', bio: 'AI researcher and former director at OpenAI.' },
  { name: 'Lisa Rodriguez', role: 'Chief People Officer', bio: 'HR leader focused on building world-class teams.' }
];

export default function Leadership() {
  return (
    <PageLayout
      badge="Company"
      title="Leadership Team"
      subtitle="Meet the team leading VitelGlobal's mission."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-testid="leadership-page">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {executives.map((exec, idx) => (
            <motion.div
              key={exec.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="p-6 rounded-xl border border-border/50 bg-card/50 text-center group hover:border-violet-500/50 transition-colors"
              data-testid={`exec-${exec.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500/20 to-cyan-500/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-violet-400">
                  {exec.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <h3 className="font-semibold text-foreground">{exec.name}</h3>
              <p className="text-sm text-violet-400 mb-2">{exec.role}</p>
              <p className="text-xs text-muted-foreground mb-4">{exec.bio}</p>
              <div className="flex justify-center space-x-2">
                <a href="#" className="p-2 rounded-full bg-card hover:bg-violet-500/20 transition-colors">
                  <Linkedin className="h-4 w-4 text-muted-foreground" />
                </a>
                <a href="#" className="p-2 rounded-full bg-card hover:bg-violet-500/20 transition-colors">
                  <Twitter className="h-4 w-4 text-muted-foreground" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
