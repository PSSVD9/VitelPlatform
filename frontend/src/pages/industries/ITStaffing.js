import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { Building2, UserPlus, Search, Phone, FileText, BarChart } from 'lucide-react';

const features = [
  { icon: Search, title: 'AI Sourcing', description: 'Find qualified IT talent across multiple channels.' },
  { icon: UserPlus, title: 'Candidate Matching', description: 'AI-powered matching for technical roles.' },
  { icon: Phone, title: 'Screening Calls', description: 'AI conducts initial candidate screenings.' },
  { icon: FileText, title: 'Skills Assessment', description: 'Technical assessments and coding tests.' },
  { icon: Building2, title: 'Client Management', description: 'Manage client relationships and requirements.' },
  { icon: BarChart, title: 'Placement Analytics', description: 'Track placements, margins, and performance.' }
];

export default function ITStaffing() {
  return (
    <PageLayout
      badge="IT Staffing"
      badgeColor="blue"
      title="IT Staffing Solutions"
      subtitle="AI-powered recruiting and placement for IT staffing firms."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="it-staffing-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Staffing Features</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>
      </div>
    </PageLayout>
  );
}
