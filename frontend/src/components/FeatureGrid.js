import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function FeatureGrid({ features, columns = 3 }) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4'
  };

  return (
    <div className={`grid grid-cols-1 ${gridCols[columns]} gap-6`}>
      {features.map((feature, idx) => {
        const Icon = feature.icon;
        return (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group p-6 rounded-2xl border border-border/50 bg-card/50 hover:border-violet-500/50 transition-all"
            data-testid={`feature-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            {Icon && (
              <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center mb-4">
                <Icon className="h-6 w-6 text-violet-500" />
              </div>
            )}
            <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
            {feature.link && (
              <Link 
                to={feature.link} 
                className="inline-flex items-center text-sm text-violet-400 hover:text-violet-300"
              >
                Learn more <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
