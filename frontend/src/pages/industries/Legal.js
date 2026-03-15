import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { Scale, Phone, Calendar, FileText, Users, Shield } from 'lucide-react';

const features = [
  { icon: Phone, title: 'Client Intake', description: 'AI handles initial client inquiries.' },
  { icon: Calendar, title: 'Consultation Booking', description: 'Automated scheduling for consultations.' },
  { icon: FileText, title: 'Document Management', description: 'Secure client document handling.' },
  { icon: Users, title: 'Case Management', description: 'Track cases and client communications.' },
  { icon: Shield, title: 'Confidentiality', description: 'Attorney-client privilege compliance.' },
  { icon: Scale, title: 'Billing Integration', description: 'Time tracking and invoicing.' }
];

export default function Legal() {
  return (
    <PageLayout
      badge="Legal"
      badgeColor="pink"
      title="Legal Solutions"
      subtitle="Secure communications and AI automation for law firms."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="legal-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Legal Features</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>
      </div>
    </PageLayout>
  );
}
