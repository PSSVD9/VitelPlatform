import Navbar from './Navbar';
import Footer from './Footer';
import AnimatedSection from './AnimatedSection';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

export default function PageLayout({ 
  children, 
  title, 
  subtitle, 
  badge,
  badgeColor = 'violet',
  showCTA = true 
}) {
  const badgeColors = {
    violet: 'text-violet-400',
    cyan: 'text-cyan-400',
    green: 'text-emerald-400',
    orange: 'text-orange-400',
    pink: 'text-pink-400',
    blue: 'text-blue-400'
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-600/5 via-transparent to-transparent" />
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-violet-600/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="max-w-3xl">
            {badge && (
              <p className={`text-sm font-medium ${badgeColors[badgeColor]} mb-4 tracking-wider uppercase`}>
                {badge}
              </p>
            )}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              {title}
            </h1>
            {subtitle && (
              <p className="text-lg md:text-xl text-muted-foreground">
                {subtitle}
              </p>
            )}
          </AnimatedSection>
        </div>
      </section>

      {/* Content */}
      <div className="pb-24">
        {children}
      </div>

      {/* CTA Section */}
      {showCTA && (
        <section className="py-24 bg-gradient-to-b from-violet-600/10 to-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Transform your business with the AI Business Cloud Platform
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="rounded-full bg-violet-600 hover:bg-violet-700 px-8"
                  asChild
                  data-testid="page-cta-start"
                >
                  <Link to="/signup">Start Free <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="rounded-full px-8"
                  asChild
                  data-testid="page-cta-contact"
                >
                  <Link to="/contact">Contact Sales</Link>
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
