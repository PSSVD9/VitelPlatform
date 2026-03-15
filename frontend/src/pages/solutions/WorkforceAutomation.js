import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { Users, Calendar, FileText, BarChart, Zap, Clock } from 'lucide-react';

const features = [
  { icon: Users, title: 'Employee Self-Service', description: 'Empower employees with self-service HR portal.' },
  { icon: Calendar, title: 'Shift Scheduling', description: 'AI-optimized scheduling based on demand and availability.' },
  { icon: FileText, title: 'Document Management', description: 'Digital documents with e-signature and compliance.' },
  { icon: BarChart, title: 'Workforce Analytics', description: 'Insights into productivity, engagement, and trends.' },
  { icon: Zap, title: 'Workflow Automation', description: 'Automate approvals, notifications, and tasks.' },
  { icon: Clock, title: 'Time Tracking', description: 'Accurate time capture with mobile and biometric options.' }
];

export default function WorkforceAutomation() {
  return (
    <PageLayout
      badge="Solution"
      title="Workforce Automation"
      subtitle="Streamline HR operations with intelligent automation and self-service tools."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="workforce-automation-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Workforce Features</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>
      </div>
    </PageLayout>
  );
}
