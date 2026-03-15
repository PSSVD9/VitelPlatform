import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { GraduationCap, Phone, Calendar, Users, MessageSquare, BarChart } from 'lucide-react';

const features = [
  { icon: Phone, title: 'Admissions Calling', description: 'AI handles enrollment inquiries 24/7.' },
  { icon: Calendar, title: 'Campus Tours', description: 'Automated scheduling for visits.' },
  { icon: Users, title: 'Student Support', description: 'AI-powered student services.' },
  { icon: MessageSquare, title: 'Parent Communication', description: 'Multi-channel parent outreach.' },
  { icon: BarChart, title: 'Enrollment Analytics', description: 'Track admissions funnel performance.' },
  { icon: GraduationCap, title: 'Alumni Engagement', description: 'Maintain alumni relationships.' }
];

export default function Education() {
  return (
    <PageLayout
      badge="Education"
      badgeColor="orange"
      title="Education Solutions"
      subtitle="AI-powered communications for schools, colleges, and universities."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="education-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Education Features</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>
      </div>
    </PageLayout>
  );
}
