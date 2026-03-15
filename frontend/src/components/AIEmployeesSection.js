import { motion } from 'framer-motion';
import { Bot, Phone, MessageSquare, UserPlus, Calendar } from 'lucide-react';

const agents = [
  {
    name: 'AI Receptionist',
    description: 'Answers calls 24/7, routes inquiries, schedules appointments, and provides instant information.',
    icon: Phone,
    color: 'violet',
    stats: { calls: '10M+', accuracy: '99.2%' }
  },
  {
    name: 'AI Sales Agent',
    description: 'Qualifies leads, conducts outbound campaigns, and converts prospects into customers.',
    icon: Bot,
    color: 'cyan',
    stats: { conversions: '40%', leads: '5M+' }
  },
  {
    name: 'AI Support Agent',
    description: 'Resolves customer issues instantly across all channels with intelligent automation.',
    icon: MessageSquare,
    color: 'green',
    stats: { resolution: '85%', satisfaction: '4.9/5' }
  },
  {
    name: 'AI Recruiting Agent',
    description: 'Screens candidates, conducts initial interviews, and ranks applicants by fit.',
    icon: UserPlus,
    color: 'orange',
    stats: { screened: '2M+', timeToHire: '-60%' }
  },
  {
    name: 'AI Appointment Setter',
    description: 'Books meetings, sends reminders, handles rescheduling, and optimizes calendars.',
    icon: Calendar,
    color: 'pink',
    stats: { booked: '1M+', noShows: '-80%' }
  }
];

const colorMap = {
  violet: { bg: 'bg-violet-500', border: 'border-violet-500/30', text: 'text-violet-500', glow: 'from-violet-500/20' },
  cyan: { bg: 'bg-cyan-500', border: 'border-cyan-500/30', text: 'text-cyan-500', glow: 'from-cyan-500/20' },
  green: { bg: 'bg-emerald-500', border: 'border-emerald-500/30', text: 'text-emerald-500', glow: 'from-emerald-500/20' },
  orange: { bg: 'bg-orange-500', border: 'border-orange-500/30', text: 'text-orange-500', glow: 'from-orange-500/20' },
  pink: { bg: 'bg-pink-500', border: 'border-pink-500/30', text: 'text-pink-500', glow: 'from-pink-500/20' }
};

export default function AIEmployeesSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="ai-employees-section">
      {agents.map((agent, idx) => {
        const Icon = agent.icon;
        const colors = colorMap[agent.color];
        return (
          <motion.div
            key={agent.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={`relative group p-6 rounded-2xl border ${colors.border} bg-card/50 backdrop-blur-sm hover:border-opacity-100 transition-all duration-300`}
            data-testid={`ai-agent-${agent.name.toLowerCase().replace(/\s+/g, '-')}`}
          >
            {/* Glow effect */}
            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${colors.glow} to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
            
            <div className="relative">
              {/* Icon with animation */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: idx * 0.5 }}
                className={`w-14 h-14 rounded-xl ${colors.bg}/20 flex items-center justify-center mb-4`}
              >
                <Icon className={`h-7 w-7 ${colors.text}`} />
              </motion.div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-foreground mb-2">{agent.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{agent.description}</p>

              {/* Stats */}
              <div className="flex space-x-4 pt-4 border-t border-border/50">
                {Object.entries(agent.stats).map(([key, value]) => (
                  <div key={key}>
                    <p className={`text-lg font-bold ${colors.text}`}>{value}</p>
                    <p className="text-xs text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                  </div>
                ))}
              </div>

              {/* Animated connection lines */}
              <svg className="absolute top-4 right-4 w-8 h-8 opacity-30" viewBox="0 0 32 32">
                <motion.circle
                  cx="16" cy="16" r="8"
                  stroke="currentColor"
                  strokeWidth="1"
                  fill="none"
                  className={colors.text}
                  animate={{ r: [8, 12, 8], opacity: [0.5, 0.2, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <circle cx="16" cy="16" r="3" fill="currentColor" className={colors.text} />
              </svg>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
