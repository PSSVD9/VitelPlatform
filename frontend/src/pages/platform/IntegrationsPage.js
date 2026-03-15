import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { Input } from '../../components/ui/input';
import { useState } from 'react';

const categories = ['All', 'CRM', 'Marketing', 'Communication', 'HR', 'Finance', 'Developer'];

const integrations = [
  { name: 'Salesforce', category: 'CRM', description: 'Sync contacts, leads, and opportunities' },
  { name: 'HubSpot', category: 'CRM', description: 'Marketing and sales automation' },
  { name: 'Microsoft Teams', category: 'Communication', description: 'Team collaboration and calling' },
  { name: 'Slack', category: 'Communication', description: 'Messaging and notifications' },
  { name: 'Zoom', category: 'Communication', description: 'Video conferencing integration' },
  { name: 'Google Workspace', category: 'Communication', description: 'Calendar, email, and docs' },
  { name: 'Mailchimp', category: 'Marketing', description: 'Email marketing campaigns' },
  { name: 'Marketo', category: 'Marketing', description: 'Marketing automation platform' },
  { name: 'Workday', category: 'HR', description: 'HR and payroll management' },
  { name: 'BambooHR', category: 'HR', description: 'HR software for SMBs' },
  { name: 'QuickBooks', category: 'Finance', description: 'Accounting and invoicing' },
  { name: 'Stripe', category: 'Finance', description: 'Payment processing' },
  { name: 'GitHub', category: 'Developer', description: 'Code repository integration' },
  { name: 'Jira', category: 'Developer', description: 'Project management' },
  { name: 'Zapier', category: 'Developer', description: 'Workflow automation' },
  { name: 'Twilio', category: 'Communication', description: 'SMS and voice APIs' }
];

export default function IntegrationsPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = integrations.filter(i => {
    const matchesSearch = i.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || i.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <PageLayout
      badge="Integrations"
      badgeColor="blue"
      title="500+ Integrations"
      subtitle="Connect VitelGlobal with your favorite tools and build custom workflows."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12" data-testid="integrations-page">
        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search integrations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
              data-testid="integration-search"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm transition-colors ${
                  activeCategory === cat
                    ? 'bg-violet-600 text-white'
                    : 'bg-card border border-border text-muted-foreground hover:text-foreground'
                }`}
                data-testid={`category-${cat.toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Integration Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((integration, idx) => (
            <motion.div
              key={integration.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="p-6 rounded-xl border border-border/50 bg-card/50 hover:border-violet-500/50 transition-all cursor-pointer group"
              data-testid={`integration-${integration.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 flex items-center justify-center mb-4">
                <span className="text-lg font-bold text-violet-400">{integration.name[0]}</span>
              </div>
              <h3 className="font-semibold text-foreground mb-1 group-hover:text-violet-400 transition-colors">
                {integration.name}
              </h3>
              <p className="text-sm text-muted-foreground">{integration.description}</p>
              <span className="inline-block mt-3 text-xs px-2 py-1 rounded-full bg-card border border-border text-muted-foreground">
                {integration.category}
              </span>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No integrations found matching your criteria.</p>
          </div>
        )}
      </div>
    </PageLayout>
  );
}
