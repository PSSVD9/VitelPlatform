import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useState } from 'react';

function Counter({ value, suffix = '', duration = 2 }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const animation = animate(count, value, { duration });
    return animation.stop;
  }, [value, count, duration]);

  useEffect(() => {
    const unsubscribe = rounded.on('change', (v) => setDisplayValue(v));
    return unsubscribe;
  }, [rounded]);

  return <span>{displayValue.toLocaleString()}{suffix}</span>;
}

const stats = [
  { value: 50000, suffix: '+', label: 'Companies Using Platform', key: 'companies' },
  { value: 2, suffix: 'B+', label: 'AI Conversations Processed', key: 'conversations' },
  { value: 180, suffix: '+', label: 'Countries Served', key: 'countries' }
];

const logos = [
  { name: 'Fortune 500 Company', abbr: 'F500' },
  { name: 'Global Enterprise', abbr: 'GE' },
  { name: 'Tech Giant', abbr: 'TG' },
  { name: 'Healthcare Leader', abbr: 'HL' },
  { name: 'Finance Corp', abbr: 'FC' },
  { name: 'Telecom Major', abbr: 'TM' }
];

export default function TrustSection() {
  return (
    <div data-testid="trust-section">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="text-center"
            data-testid={`stat-${stat.key}`}
          >
            <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
              <Counter value={stat.value} suffix={stat.suffix} />
            </div>
            <p className="text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Enterprise Logos */}
      <div className="relative overflow-hidden py-8">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
        
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="flex space-x-12"
        >
          {[...logos, ...logos].map((logo, idx) => (
            <div
              key={`${logo.name}-${idx}`}
              className="flex-shrink-0 w-32 h-16 rounded-lg bg-card/50 border border-border/50 flex items-center justify-center"
            >
              <div className="text-center">
                <p className="text-xl font-bold text-muted-foreground/50">{logo.abbr}</p>
                <p className="text-[10px] text-muted-foreground/30">{logo.name}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Trust badges */}
      <div className="flex flex-wrap justify-center gap-4 mt-8">
        {['SOC 2 Type II', 'ISO 27001', 'GDPR', 'HIPAA', 'PCI DSS'].map((badge) => (
          <div
            key={badge}
            className="px-4 py-2 rounded-full bg-card/50 border border-border/50 text-xs font-medium text-muted-foreground"
            data-testid={`trust-badge-${badge.toLowerCase().replace(/\s+/g, '-')}`}
          >
            {badge} Compliant
          </div>
        ))}
      </div>
    </div>
  );
}
