import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { Users, DollarSign, Calendar, FileText, Clock, Shield } from 'lucide-react';

const features = [
  { icon: Users, title: 'Employee Management', description: 'Complete employee lifecycle from onboarding to offboarding.' },
  { icon: DollarSign, title: 'Global Payroll', description: 'Process payroll in 100+ countries with local compliance.' },
  { icon: Calendar, title: 'Time & Attendance', description: 'Smart time tracking, scheduling, and PTO management.' },
  { icon: FileText, title: 'Benefits Administration', description: 'Health, retirement, and voluntary benefits management.' },
  { icon: Clock, title: 'Performance Management', description: 'Goals, reviews, and continuous feedback tools.' },
  { icon: Shield, title: 'Compliance Engine', description: 'Automated compliance with labor laws and tax regulations.' }
];

export default function HRPayrollCloud() {
  return (
    <PageLayout
      badge="HR & Payroll Cloud"
      badgeColor="orange"
      title="HR & Payroll Management"
      subtitle="Complete workforce management from hire to retire with global payroll capabilities."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="hr-payroll-cloud-page">
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">HR & Payroll Features</h2>
          </AnimatedSection>
          <FeatureGrid features={features} />
        </section>

        <section className="py-16 rounded-3xl bg-orange-500/5 border border-orange-500/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '100+', label: 'Countries' },
              { value: '99.9%', label: 'Payroll Accuracy' },
              { value: '50%', label: 'Admin Time Saved' },
              { value: '24/7', label: 'Employee Self-Service' }
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl md:text-4xl font-bold text-orange-400">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
