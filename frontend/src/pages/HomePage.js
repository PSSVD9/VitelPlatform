import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useLanguage } from '../context/LanguageContext';
import ParticleBackground from '../components/ParticleBackground';
import AnimatedSection from '../components/AnimatedSection';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TrustSection from '../components/TrustSection';
import PlatformArchitecture from '../components/PlatformArchitecture';
import AIEmployeesSection from '../components/AIEmployeesSection';
import CloudCard from '../components/CloudCard';
import { 
  MessageSquare, Users, TrendingUp, Briefcase, UserPlus, Code,
  HeartPulse, Building2, Radio, Rocket, GraduationCap, Scale,
  Quote, Star, Shield, Lock, Eye, FileCheck
} from 'lucide-react';

const clouds = [
  { icon: MessageSquare, name: 'Communication Cloud', description: 'Unified business communications across voice, video, messaging, and contact center.', to: '/products/communication-cloud', color: 'violet' },
  { icon: Users, name: 'AI Workforce Cloud', description: 'Deploy intelligent AI digital employees that work 24/7 across your organization.', to: '/products/ai-workforce-cloud', color: 'cyan' },
  { icon: TrendingUp, name: 'Growth Cloud', description: 'Marketing automation, lead generation, and customer engagement at scale.', to: '/products/growth-cloud', color: 'green' },
  { icon: Briefcase, name: 'HR & Payroll Cloud', description: 'Complete workforce management from onboarding to payroll processing.', to: '/products/hr-payroll-cloud', color: 'orange' },
  { icon: UserPlus, name: 'Talent Cloud', description: 'AI-powered recruitment and talent acquisition platform.', to: '/products/talent-cloud', color: 'pink' },
  { icon: Code, name: 'Development Cloud', description: 'APIs, SDKs, and developer tools to build on our platform.', to: '/products/development-cloud', color: 'blue' }
];

const industries = [
  { icon: HeartPulse, name: 'Healthcare', to: '/industries/healthcare' },
  { icon: Building2, name: 'IT Staffing', to: '/industries/it-staffing' },
  { icon: Radio, name: 'Telecom', to: '/industries/telecom' },
  { icon: Rocket, name: 'SaaS', to: '/industries/saas' },
  { icon: GraduationCap, name: 'Education', to: '/industries/education' },
  { icon: Scale, name: 'Legal', to: '/industries/legal' }
];

const testimonials = [
  {
    quote: "VitelGlobal transformed our customer communications. The AI agents handle 80% of our calls, and customer satisfaction has never been higher.",
    author: "Sarah Chen",
    role: "CTO, TechCorp Inc.",
    rating: 5
  },
  {
    quote: "The platform integration was seamless. We consolidated 5 different tools into one ecosystem and cut costs by 40%.",
    author: "Michael Rodriguez",
    role: "VP Operations, HealthFirst",
    rating: 5
  },
  {
    quote: "Their AI recruiting agent screened 10,000 candidates in a week. What used to take months now takes days.",
    author: "Jennifer Park",
    role: "HR Director, StaffPro",
    rating: 5
  }
];

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background" data-testid="homepage">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <ParticleBackground />
        
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-violet-600/10 via-transparent to-background z-[1]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-[128px] z-0" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[128px] z-0" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-sm md:text-base font-medium text-violet-400 mb-4 tracking-wider uppercase">
                Enterprise AI Platform
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight mb-6">
                {t('hero.headline')}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8">
                {t('hero.subheadline')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="rounded-full bg-violet-600 hover:bg-violet-700 px-8 py-6 text-lg shadow-lg shadow-violet-500/25"
                  asChild
                  data-testid="hero-start-free"
                >
                  <Link to="/signup">
                    {t('hero.cta1')}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="rounded-full px-8 py-6 text-lg border-border/50 hover:bg-card"
                  asChild
                  data-testid="hero-book-demo"
                >
                  <Link to="/contact">{t('hero.cta2')}</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
            <div className="w-1 h-2 rounded-full bg-muted-foreground/50" />
          </div>
        </motion.div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <TrustSection />
          </AnimatedSection>
        </div>
      </section>

      {/* Platform Architecture */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-sm font-medium text-violet-400 mb-4 tracking-wider uppercase">
              Platform Architecture
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t('platform.title')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('platform.subtitle')}
            </p>
          </AnimatedSection>
          <PlatformArchitecture />
        </div>
      </section>

      {/* Platform Pillars / Clouds */}
      <section className="py-24 md:py-32 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-sm font-medium text-cyan-400 mb-4 tracking-wider uppercase">
              Six Product Clouds
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Complete Business Infrastructure
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every cloud works together to power your entire organization
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clouds.map((cloud, idx) => (
              <CloudCard key={cloud.name} {...cloud} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* AI Digital Employees */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-sm font-medium text-violet-400 mb-4 tracking-wider uppercase">
              AI Automation Layer
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t('aiEmployees.title')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('aiEmployees.subtitle')}
            </p>
          </AnimatedSection>
          <AIEmployeesSection />
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="py-24 md:py-32 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-sm font-medium text-emerald-400 mb-4 tracking-wider uppercase">
              Industry Solutions
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Built for Your Industry
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Purpose-built solutions for specific industry requirements
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((industry, idx) => {
              const Icon = industry.icon;
              return (
                <motion.div
                  key={industry.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link
                    to={industry.to}
                    className="block p-6 rounded-xl border border-border/50 bg-card/50 hover:border-violet-500/50 hover:bg-card transition-all text-center group"
                    data-testid={`industry-${industry.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Icon className="h-8 w-8 mx-auto mb-3 text-muted-foreground group-hover:text-violet-400 transition-colors" />
                    <p className="text-sm font-medium text-foreground">{industry.name}</p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Success */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-sm font-medium text-orange-400 mb-4 tracking-wider uppercase">
              Customer Success
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Trusted by Industry Leaders
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 rounded-2xl border border-border/50 bg-card/50"
                data-testid={`testimonial-${idx}`}
              >
                <Quote className="h-8 w-8 text-violet-500/50 mb-4" />
                <p className="text-foreground mb-4">"{testimonial.quote}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button variant="outline" className="rounded-full" asChild data-testid="view-case-studies">
              <Link to="/customers/case-studies">View All Case Studies <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Developer Platform */}
      <section className="py-24 md:py-32 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <p className="text-sm font-medium text-blue-400 mb-4 tracking-wider uppercase">
                Developer Platform
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Build on VitelGlobal
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Access powerful APIs, comprehensive SDKs, and the AI Agent Framework to extend and customize the platform.
              </p>
              <div className="space-y-4 mb-8">
                {['RESTful & GraphQL APIs', 'SDKs for 10+ Languages', 'Real-time Webhooks', 'AI Agent Framework'].map((feature) => (
                  <div key={feature} className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
              <Button className="rounded-full bg-blue-600 hover:bg-blue-700" asChild data-testid="explore-docs">
                <Link to="/developers/documentation">Explore Documentation <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="relative p-6 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-sm overflow-hidden">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <pre className="text-slate-300 overflow-x-auto">
{`// Initialize VitelGlobal SDK
import { VitelGlobal } from '@vitelglobal/sdk';

const client = new VitelGlobal({
  apiKey: process.env.VITEL_API_KEY
});

// Deploy an AI Agent
const agent = await client.agents.create({
  type: 'receptionist',
  config: {
    greeting: 'Hello, how can I help?',
    routing: ['sales', 'support'],
    hours: '24/7'
  }
});

console.log('Agent deployed:', agent.id);`}
                </pre>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Security & Trust */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="text-sm font-medium text-emerald-400 mb-4 tracking-wider uppercase">
              Enterprise Security
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Security & Compliance
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Enterprise-grade security, data protection, and regulatory compliance
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'Data Protection', description: 'End-to-end encryption for all data in transit and at rest' },
              { icon: Lock, title: 'Access Control', description: 'Role-based access with SSO and MFA support' },
              { icon: Eye, title: 'AI Governance', description: 'Transparent AI with audit trails and explainability' },
              { icon: FileCheck, title: 'Compliance', description: 'SOC 2, ISO 27001, GDPR, HIPAA, PCI DSS' }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-6 rounded-2xl border border-border/50 bg-card/50 text-center"
                  data-testid={`security-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-emerald-500" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-violet-600/10 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of companies operating on the AI Business Cloud Platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="rounded-full bg-violet-600 hover:bg-violet-700 px-8"
                asChild
                data-testid="cta-start-free"
              >
                <Link to="/signup">Start Free <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full px-8"
                asChild
                data-testid="cta-contact-sales"
              >
                <Link to="/contact">Contact Sales</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}
