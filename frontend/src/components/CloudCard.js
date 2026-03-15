import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CloudCard({ icon: Icon, name, description, to, color = 'violet', index = 0 }) {
  const colorClasses = {
    violet: 'from-violet-500/20 to-violet-600/5 hover:border-violet-500/50 group-hover:text-violet-400',
    cyan: 'from-cyan-500/20 to-cyan-600/5 hover:border-cyan-500/50 group-hover:text-cyan-400',
    blue: 'from-blue-500/20 to-blue-600/5 hover:border-blue-500/50 group-hover:text-blue-400',
    green: 'from-emerald-500/20 to-emerald-600/5 hover:border-emerald-500/50 group-hover:text-emerald-400',
    orange: 'from-orange-500/20 to-orange-600/5 hover:border-orange-500/50 group-hover:text-orange-400',
    pink: 'from-pink-500/20 to-pink-600/5 hover:border-pink-500/50 group-hover:text-pink-400'
  };

  const iconColors = {
    violet: 'text-violet-500',
    cyan: 'text-cyan-500',
    blue: 'text-blue-500',
    green: 'text-emerald-500',
    orange: 'text-orange-500',
    pink: 'text-pink-500'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={to} className="group block" data-testid={`cloud-card-${name.toLowerCase().replace(/\s+/g, '-')}`}>
        <div className={`relative p-6 rounded-2xl border border-border/50 bg-gradient-to-br ${colorClasses[color]} transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}>
          {/* Icon */}
          <div className={`w-12 h-12 rounded-xl bg-background/50 flex items-center justify-center mb-4 ${iconColors[color]}`}>
            <Icon className="h-6 w-6" />
          </div>

          {/* Content */}
          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-violet-400 transition-colors">
            {name}
          </h3>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {description}
          </p>

          {/* Arrow */}
          <div className="flex items-center text-sm font-medium text-muted-foreground group-hover:text-violet-400 transition-colors">
            <span>Learn more</span>
            <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
