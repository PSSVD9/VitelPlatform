import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const sdks = [
  { name: 'JavaScript/TypeScript', package: '@vitelglobal/sdk', version: '3.2.1', color: 'yellow' },
  { name: 'Python', package: 'vitelglobal', version: '2.8.0', color: 'blue' },
  { name: 'Java', package: 'com.vitelglobal:sdk', version: '2.5.0', color: 'orange' },
  { name: 'Go', package: 'github.com/vitelglobal/go-sdk', version: '1.9.0', color: 'cyan' },
  { name: 'Ruby', package: 'vitelglobal', version: '2.1.0', color: 'red' },
  { name: 'PHP', package: 'vitelglobal/sdk', version: '2.3.0', color: 'purple' },
  { name: '.NET', package: 'VitelGlobal.SDK', version: '2.2.0', color: 'violet' },
  { name: 'Swift', package: 'VitelGlobalSDK', version: '1.5.0', color: 'orange' }
];

const colorMap = {
  yellow: 'from-yellow-500/20',
  blue: 'from-blue-500/20',
  orange: 'from-orange-500/20',
  cyan: 'from-cyan-500/20',
  red: 'from-red-500/20',
  purple: 'from-purple-500/20',
  violet: 'from-violet-500/20'
};

export default function SDKs() {
  return (
    <PageLayout
      badge="Developers"
      badgeColor="blue"
      title="SDKs & Libraries"
      subtitle="Native SDKs for your favorite programming languages."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="sdks-page">
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sdks.map((sdk, idx) => (
            <motion.div
              key={sdk.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className={`p-6 rounded-xl border border-border/50 bg-gradient-to-br ${colorMap[sdk.color]} to-transparent hover:border-blue-500/50 transition-all cursor-pointer group`}
              data-testid={`sdk-${sdk.name.toLowerCase().replace(/[^a-z]/g, '-')}`}
            >
              <h3 className="font-semibold text-foreground mb-2 group-hover:text-blue-400 transition-colors">
                {sdk.name}
              </h3>
              <p className="text-sm font-mono text-muted-foreground mb-1">{sdk.package}</p>
              <p className="text-xs text-muted-foreground">v{sdk.version}</p>
              <div className="mt-4 flex items-center text-sm text-blue-400">
                <span>View Docs</span>
                <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </section>

        {/* Installation Example */}
        <section>
          <AnimatedSection className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground">Quick Installation</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-sm">
              <p className="text-slate-400 mb-2"># npm / yarn</p>
              <p className="text-slate-300">npm install @vitelglobal/sdk</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-sm">
              <p className="text-slate-400 mb-2"># pip</p>
              <p className="text-slate-300">pip install vitelglobal</p>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
