import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { UserPlus, Search, Calendar, Brain, MessageSquare, FileText } from 'lucide-react';

const features = [
  { icon: Search, title: 'AI Sourcing', description: 'Find passive candidates across multiple platforms.' },
  { icon: Brain, title: 'Resume Screening', description: 'AI ranks candidates based on job requirements.' },
  { icon: MessageSquare, title: 'Candidate Engagement', description: 'Automated outreach and follow-up sequences.' },
  { icon: Calendar, title: 'Interview Scheduling', description: 'Self-service scheduling with calendar integration.' },
  { icon: FileText, title: 'Skills Assessment', description: 'Automated testing and evaluation.' },
  { icon: UserPlus, title: 'Offer Management', description: 'Digital offers and e-signature collection.' }
];

export default function RecruitmentAutomation() {
  return (
    <PageLayout
      badge="Solution"
      title="Recruitment Automation"
      subtitle="Hire faster and smarter with AI-powered recruiting workflows."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="recruitment-automation-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Recruiting Features</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>
      </div>
    </PageLayout>
  );
}
