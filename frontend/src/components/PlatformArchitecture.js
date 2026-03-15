import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  MessageSquare, Users, TrendingUp, Briefcase, UserPlus, Code,
  Phone, Video, Mail, Headphones, Bot, Brain, Zap, Target,
  FileText, DollarSign, Calendar, Search
} from 'lucide-react';

const clouds = [
  {
    id: 'communication',
    name: 'Communication Cloud',
    color: 'violet',
    icon: MessageSquare,
    modules: [
      { icon: Phone, name: 'Voice', description: 'Enterprise VoIP' },
      { icon: Video, name: 'Video', description: 'HD Conferencing' },
      { icon: Mail, name: 'Messaging', description: 'Unified Inbox' },
      { icon: Headphones, name: 'Contact Center', description: 'Omnichannel' }
    ]
  },
  {
    id: 'ai-workforce',
    name: 'AI Workforce Cloud',
    color: 'cyan',
    icon: Bot,
    modules: [
      { icon: Bot, name: 'AI Receptionist', description: '24/7 Answering' },
      { icon: Target, name: 'AI Sales Agent', description: 'Lead Conversion' },
      { icon: Headphones, name: 'AI Support', description: 'Auto Resolution' },
      { icon: UserPlus, name: 'AI Recruiter', description: 'Talent Screening' }
    ]
  },
  {
    id: 'growth',
    name: 'Growth Cloud',
    color: 'green',
    icon: TrendingUp,
    modules: [
      { icon: Target, name: 'Marketing', description: 'Campaign Automation' },
      { icon: Zap, name: 'Lead Gen', description: 'Pipeline Growth' },
      { icon: Brain, name: 'Analytics', description: 'AI Insights' },
      { icon: Mail, name: 'Engagement', description: 'Customer Journey' }
    ]
  },
  {
    id: 'hr-payroll',
    name: 'HR & Payroll Cloud',
    color: 'orange',
    icon: Briefcase,
    modules: [
      { icon: Users, name: 'HR Management', description: 'Employee Lifecycle' },
      { icon: DollarSign, name: 'Payroll', description: 'Global Processing' },
      { icon: Calendar, name: 'Time & Attendance', description: 'Smart Tracking' },
      { icon: FileText, name: 'Compliance', description: 'Auto Reporting' }
    ]
  },
  {
    id: 'talent',
    name: 'Talent Cloud',
    color: 'pink',
    icon: UserPlus,
    modules: [
      { icon: Search, name: 'Sourcing', description: 'AI Matching' },
      { icon: Users, name: 'ATS', description: 'Applicant Tracking' },
      { icon: Calendar, name: 'Scheduling', description: 'Interview Automation' },
      { icon: Brain, name: 'Assessment', description: 'Skills Testing' }
    ]
  },
  {
    id: 'development',
    name: 'Development Cloud',
    color: 'blue',
    icon: Code,
    modules: [
      { icon: Code, name: 'APIs', description: 'RESTful & GraphQL' },
      { icon: FileText, name: 'SDKs', description: 'Multi-language' },
      { icon: Bot, name: 'AI Framework', description: 'Agent Builder' },
      { icon: Zap, name: 'Webhooks', description: 'Real-time Events' }
    ]
  }
];

const colorMap = {
  violet: { bg: 'bg-violet-500', border: 'border-violet-500', text: 'text-violet-500', glow: 'shadow-violet-500/30' },
  cyan: { bg: 'bg-cyan-500', border: 'border-cyan-500', text: 'text-cyan-500', glow: 'shadow-cyan-500/30' },
  green: { bg: 'bg-emerald-500', border: 'border-emerald-500', text: 'text-emerald-500', glow: 'shadow-emerald-500/30' },
  orange: { bg: 'bg-orange-500', border: 'border-orange-500', text: 'text-orange-500', glow: 'shadow-orange-500/30' },
  pink: { bg: 'bg-pink-500', border: 'border-pink-500', text: 'text-pink-500', glow: 'shadow-pink-500/30' },
  blue: { bg: 'bg-blue-500', border: 'border-blue-500', text: 'text-blue-500', glow: 'shadow-blue-500/30' }
};

export default function PlatformArchitecture() {
  const [activeCloud, setActiveCloud] = useState('communication');
  const selected = clouds.find(c => c.id === activeCloud);

  return (
    <div className="relative" data-testid="platform-architecture">
      {/* Central Platform Hub */}
      <div className="flex flex-col items-center mb-12">
        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="relative"
        >
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center shadow-2xl shadow-violet-500/30">
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-background flex items-center justify-center">
              <div className="text-center">
                <p className="text-xs md:text-sm font-medium text-muted-foreground">AI Business</p>
                <p className="text-sm md:text-lg font-bold gradient-text">Cloud Platform</p>
              </div>
            </div>
          </div>
          {/* Orbiting dots */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0"
          >
            <div className="absolute -top-2 left-1/2 w-3 h-3 rounded-full bg-violet-500 shadow-lg shadow-violet-500/50" />
            <div className="absolute -bottom-2 left-1/2 w-3 h-3 rounded-full bg-cyan-500 shadow-lg shadow-cyan-500/50" />
          </motion.div>
        </motion.div>
      </div>

      {/* Cloud Selector */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
        {clouds.map((cloud) => {
          const Icon = cloud.icon;
          const colors = colorMap[cloud.color];
          const isActive = activeCloud === cloud.id;
          return (
            <button
              key={cloud.id}
              onClick={() => setActiveCloud(cloud.id)}
              className={`relative p-4 rounded-xl border transition-all duration-300 ${
                isActive 
                  ? `${colors.border} ${colors.glow} shadow-lg bg-card` 
                  : 'border-border/50 hover:border-border bg-card/50'
              }`}
              data-testid={`cloud-selector-${cloud.id}`}
            >
              <Icon className={`h-6 w-6 mx-auto mb-2 ${isActive ? colors.text : 'text-muted-foreground'}`} />
              <p className={`text-xs font-medium text-center ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>
                {cloud.name.replace(' Cloud', '')}
              </p>
              {isActive && (
                <motion.div
                  layoutId="activeCloud"
                  className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full ${colors.bg}`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Cloud Details */}
      {selected && (
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={`p-6 md:p-8 rounded-2xl border ${colorMap[selected.color].border}/30 bg-card/50 backdrop-blur-sm`}
        >
          <div className="flex items-center space-x-4 mb-6">
            <div className={`w-12 h-12 rounded-xl ${colorMap[selected.color].bg}/20 flex items-center justify-center`}>
              <selected.icon className={`h-6 w-6 ${colorMap[selected.color].text}`} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">{selected.name}</h3>
              <p className="text-sm text-muted-foreground">Core platform capabilities</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {selected.modules.map((module, idx) => (
              <motion.div
                key={module.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 rounded-xl bg-background/50 border border-border/50 hover:border-border transition-colors"
              >
                <module.icon className={`h-5 w-5 ${colorMap[selected.color].text} mb-2`} />
                <p className="text-sm font-medium text-foreground">{module.name}</p>
                <p className="text-xs text-muted-foreground">{module.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-border/50">
            <Link
              to={`/products/${selected.id}-cloud`}
              className={`inline-flex items-center text-sm font-medium ${colorMap[selected.color].text} hover:underline`}
              data-testid={`explore-${selected.id}`}
            >
              Explore {selected.name} →
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}
