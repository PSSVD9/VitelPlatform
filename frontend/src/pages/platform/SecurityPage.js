import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import FeatureGrid from '../../components/FeatureGrid';
import { Shield, Lock, Eye, FileCheck, Server, Users, Globe, Key } from 'lucide-react';

const securityFeatures = [
  { icon: Lock, title: 'End-to-End Encryption', description: 'All data encrypted in transit (TLS 1.3) and at rest (AES-256).' },
  { icon: Users, title: 'Identity & Access', description: 'SSO, MFA, RBAC, and SCIM provisioning support.' },
  { icon: Eye, title: 'AI Governance', description: 'Full audit trails, explainability, and human oversight controls.' },
  { icon: Server, title: 'Data Residency', description: 'Choose where your data lives with regional deployment options.' },
  { icon: Key, title: 'API Security', description: 'OAuth 2.0, API keys, rate limiting, and IP allowlisting.' },
  { icon: Globe, title: 'DDoS Protection', description: 'Enterprise-grade protection against distributed attacks.' }
];

const certifications = [
  { name: 'SOC 2 Type II', description: 'Audited security controls' },
  { name: 'ISO 27001', description: 'Information security management' },
  { name: 'GDPR', description: 'European data protection' },
  { name: 'HIPAA', description: 'Healthcare data compliance' },
  { name: 'PCI DSS', description: 'Payment card security' },
  { name: 'CCPA', description: 'California privacy law' }
];

export default function SecurityPage() {
  return (
    <PageLayout
      badge="Security"
      badgeColor="green"
      title="Enterprise Security"
      subtitle="Bank-grade security, comprehensive compliance, and transparent AI governance."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24" data-testid="security-page">
        {/* Security Features */}
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Security Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive security built into every layer of the platform
            </p>
          </AnimatedSection>
          <FeatureGrid features={securityFeatures} />
        </section>

        {/* Certifications */}
        <section>
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Certifications & Compliance</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Independently audited and certified for enterprise requirements
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="p-6 rounded-xl border border-border/50 bg-card/50 text-center hover:border-emerald-500/50 transition-colors"
                data-testid={`cert-${cert.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-3">
                  <Shield className="h-6 w-6 text-emerald-500" />
                </div>
                <p className="font-semibold text-foreground text-sm">{cert.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{cert.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Security Stats */}
        <section className="py-16 rounded-3xl bg-emerald-500/5 border border-emerald-500/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '0', label: 'Security Breaches' },
              { value: '24/7', label: 'Security Monitoring' },
              { value: '<1hr', label: 'Incident Response' },
              { value: '100%', label: 'Audit Pass Rate' }
            ].map((stat) => (
              <div key={stat.label} data-testid={`security-stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <p className="text-3xl md:text-4xl font-bold text-emerald-400">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
