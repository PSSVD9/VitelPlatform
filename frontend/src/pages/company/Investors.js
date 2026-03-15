import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Users, Globe } from 'lucide-react';

const metrics = [
  { icon: DollarSign, value: '$500M', label: 'ARR', growth: '+120% YoY' },
  { icon: Users, value: '50,000+', label: 'Customers', growth: '+85% YoY' },
  { icon: Globe, value: '180+', label: 'Countries', growth: '+40% YoY' },
  { icon: TrendingUp, value: '$5B', label: 'Valuation', growth: 'Series E' }
];

const investors = [
  'Sequoia Capital',
  'Andreessen Horowitz',
  'Tiger Global',
  'Softbank Vision Fund',
  'General Atlantic',
  'Bessemer Venture Partners'
];

const timeline = [
  { year: '2015', event: 'Founded in San Francisco' },
  { year: '2017', event: 'Series A - $25M' },
  { year: '2019', event: 'Series B - $75M' },
  { year: '2021', event: 'Series C - $200M' },
  { year: '2023', event: 'Series D - $350M, $2B valuation' },
  { year: '2026', event: 'Series E - $500M, $5B valuation' }
];

export default function Investors() {
  return (
    <PageLayout
      badge="Company"
      title="Investor Relations"
      subtitle="Financial performance and company growth."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="investors-page">
        {/* Key Metrics */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 rounded-xl border border-border/50 bg-card/50 text-center"
                data-testid={`metric-${metric.label.toLowerCase()}`}
              >
                <Icon className="h-6 w-6 mx-auto mb-3 text-violet-500" />
                <p className="text-3xl font-bold gradient-text">{metric.value}</p>
                <p className="text-sm text-muted-foreground">{metric.label}</p>
                <p className="text-xs text-emerald-400 mt-1">{metric.growth}</p>
              </motion.div>
            );
          })}
        </section>

        {/* Investors */}
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Backed By</h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {investors.map((investor) => (
              <div
                key={investor}
                className="p-4 rounded-xl border border-border/50 bg-card/50 text-center"
                data-testid={`investor-${investor.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <p className="text-sm font-medium text-muted-foreground">{investor}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Funding Timeline */}
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Company Timeline</h2>
          </AnimatedSection>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500 to-cyan-500" />
            <div className="space-y-8">
              {timeline.map((item, idx) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 -ml-2 rounded-full bg-violet-500 border-4 border-background" />
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <p className="text-lg font-bold text-violet-400">{item.year}</p>
                    <p className="text-muted-foreground">{item.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
