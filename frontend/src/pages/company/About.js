import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import { motion } from 'framer-motion';
import { Globe, Users, Zap, Award } from 'lucide-react';

const stats = [
  { value: '2015', label: 'Founded' },
  { value: '2,500+', label: 'Employees' },
  { value: '180+', label: 'Countries' },
  { value: '50,000+', label: 'Customers' }
];

const values = [
  { icon: Zap, title: 'Innovation First', description: 'We push the boundaries of what\'s possible with AI and communications.' },
  { icon: Users, title: 'Customer Obsessed', description: 'Every decision starts with how it impacts our customers.' },
  { icon: Globe, title: 'Global by Design', description: 'We build for scale, serving businesses in every corner of the world.' },
  { icon: Award, title: 'Excellence Always', description: 'We hold ourselves to the highest standards in everything we do.' }
];

export default function About() {
  return (
    <PageLayout
      badge="Company"
      title="About VitelGlobal"
      subtitle="We're building the operating system for modern business."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="about-page">
        {/* Mission */}
        <section className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground">
              To empower every business with intelligent communications and AI-powered automation, 
              enabling them to operate more efficiently, serve customers better, and scale globally.
            </p>
          </AnimatedSection>
        </section>

        {/* Stats */}
        <section className="py-16 rounded-3xl bg-card/50 border border-border/50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label} data-testid={`stat-${stat.label.toLowerCase()}`}>
                <p className="text-3xl md:text-4xl font-bold gradient-text">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Values */}
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Values</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-6 rounded-xl border border-border/50 bg-card/50 text-center"
                  data-testid={`value-${value.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Icon className="h-8 w-8 mx-auto mb-4 text-violet-500" />
                  <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Global Presence */}
        <section className="text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Global Headquarters</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {['San Francisco, USA', 'London, UK', 'Singapore'].map((location) => (
                <div key={location} className="p-6 rounded-xl border border-border/50 bg-card/50">
                  <Globe className="h-6 w-6 mx-auto mb-3 text-cyan-500" />
                  <p className="font-semibold text-foreground">{location}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </section>
      </div>
    </PageLayout>
  );
}
