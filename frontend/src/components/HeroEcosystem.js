import { motion } from 'framer-motion';
import { 
  MessageSquare, Users, TrendingUp, Briefcase, UserPlus, Code, Bot
} from 'lucide-react';

const cloudIcons = [
  { icon: Bot, name: 'AI Workforce', color: 'from-violet-500 to-violet-600', position: 'top-0 left-1/2 -translate-x-1/2 -translate-y-4' },
  { icon: MessageSquare, name: 'Communication', color: 'from-cyan-500 to-cyan-600', position: 'top-[15%] right-0 translate-x-4' },
  { icon: Briefcase, name: 'HR & Payroll', color: 'from-orange-500 to-orange-600', position: 'top-[50%] right-0 translate-x-6 -translate-y-1/2' },
  { icon: Code, name: 'Development', color: 'from-blue-500 to-blue-600', position: 'bottom-[15%] right-0 translate-x-4' },
  { icon: UserPlus, name: 'Talent', color: 'from-pink-500 to-pink-600', position: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-4' },
  { icon: TrendingUp, name: 'Growth', color: 'from-emerald-500 to-emerald-600', position: 'top-[50%] left-0 -translate-x-6 -translate-y-1/2' },
];

export default function HeroEcosystem() {
  return (
    <div className="relative w-full max-w-lg mx-auto aspect-square" data-testid="hero-ecosystem">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-violet-500/10 to-cyan-500/20 rounded-full blur-3xl" />
      
      {/* Animated orbit rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-8 border border-violet-500/20 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-16 border border-cyan-500/20 rounded-full"
      />
      
      {/* Network lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(124, 58, 237)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="rgb(6, 182, 212)" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        {/* Lines connecting center to each cloud */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x2 = 200 + Math.cos(rad) * 160;
          const y2 = 200 + Math.sin(rad) * 160;
          return (
            <motion.line
              key={i}
              x1="200"
              y1="200"
              x2={x2}
              y2={y2}
              stroke="url(#lineGradient)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, delay: i * 0.2 }}
            />
          );
        })}
      </svg>

      {/* Center hub */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-40 md:h-40"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-violet-500/50 flex items-center justify-center shadow-2xl shadow-violet-500/20">
          <div className="text-center">
            <p className="text-sm md:text-base font-bold text-white">VitelGlobal</p>
            <p className="text-[10px] md:text-xs text-cyan-400">AI Business Cloud</p>
          </div>
        </div>
        {/* Pulsing ring */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 rounded-full border-2 border-violet-500/50"
        />
      </motion.div>

      {/* Cloud icons orbiting */}
      {cloudIcons.map((cloud, idx) => {
        const Icon = cloud.icon;
        const angle = idx * 60;
        return (
          <motion.div
            key={cloud.name}
            className={`absolute ${cloud.position}`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 + idx * 0.15 }}
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: idx * 0.3 }}
              className="relative group"
            >
              <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${cloud.color} p-0.5 shadow-lg`}>
                <div className="w-full h-full rounded-2xl bg-slate-900/90 flex flex-col items-center justify-center">
                  <Icon className="h-6 w-6 md:h-7 md:w-7 text-white mb-1" />
                  <p className="text-[8px] md:text-[10px] text-white/80 font-medium text-center px-1">{cloud.name}</p>
                </div>
              </div>
              {/* Connection dot */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          </motion.div>
        );
      })}

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-violet-400/60"
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${20 + Math.random() * 60}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}
    </div>
  );
}
