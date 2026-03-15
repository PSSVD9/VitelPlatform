import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { HeartPulse, Phone, Shield, Calendar, FileText, Users } from 'lucide-react';

const features = [
  { icon: HeartPulse, title: 'Patient Engagement', description: 'AI-powered patient communication and follow-ups.' },
  { icon: Phone, title: 'Medical Answering', description: '24/7 HIPAA-compliant call handling.' },
  { icon: Calendar, title: 'Appointment Scheduling', description: 'Smart scheduling with reminder automation.' },
  { icon: Shield, title: 'HIPAA Compliance', description: 'Full compliance with healthcare regulations.' },
  { icon: FileText, title: 'EHR Integration', description: 'Connect with Epic, Cerner, and more.' },
  { icon: Users, title: 'Care Coordination', description: 'Streamline communication between providers.' }
];

export default function Healthcare() {
  return (
    <PageLayout
      badge="Healthcare"
      badgeColor="green"
      title="Healthcare Solutions"
      subtitle="HIPAA-compliant communications and AI automation for healthcare organizations."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="healthcare-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Healthcare Features</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>
      </div>
    </PageLayout>
  );
}
