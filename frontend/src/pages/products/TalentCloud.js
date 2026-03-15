import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { UserPlus, Search, Calendar, Brain, FileText, Users } from 'lucide-react';

const features = [
  { icon: Search, title: 'AI Sourcing', description: 'Find candidates across 50+ job boards and social networks.' },
  { icon: Users, title: 'ATS', description: 'Applicant tracking with customizable pipelines and automation.' },
  { icon: Brain, title: 'AI Screening', description: 'Automated resume screening and candidate ranking.' },
  { icon: Calendar, title: 'Interview Scheduling', description: 'Self-scheduling, reminders, and calendar sync.' },
  { icon: FileText, title: 'Assessment Platform', description: 'Skills tests, video interviews, and scorecards.' },
  { icon: UserPlus, title: 'Onboarding', description: 'Digital onboarding workflows and document collection.' }
];

export default function TalentCloud() {
  return (
    <PageLayout
      badge="Talent Cloud"
      badgeColor="pink"
      title="AI-Powered Recruitment"
      subtitle="Find, screen, and hire top talent faster with AI-powered recruitment automation."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="talent-cloud-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Recruitment Features</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>

        <section className="py-16 rounded-3xl bg-pink-500/5 border border-pink-500/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '60%', label: 'Faster Hiring' },
              { value: '10M+', label: 'Candidates Screened' },
              { value: '85%', label: 'Quality of Hire' },
              { value: '40%', label: 'Cost Reduction' }
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl md:text-4xl font-bold text-pink-400">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
