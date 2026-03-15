import { useState } from 'react';
import PageLayout from '../components/PageLayout';
import AnimatedSection from '../components/AnimatedSection';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success('Thank you! Our team will contact you shortly.');
    setFormData({ name: '', email: '', company: '', phone: '', message: '' });
    setLoading(false);
  };

  return (
    <PageLayout
      badge="Contact"
      title="Get in Touch"
      subtitle="Talk to our team about how VitelGlobal can transform your business."
      showCTA={false}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-testid="contact-page">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <AnimatedSection>
            <div className="p-8 rounded-2xl border border-border/50 bg-card/50">
              <h2 className="text-2xl font-bold text-foreground mb-6">Send us a message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                      data-testid="contact-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Work Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                      data-testid="contact-email"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="company">Company Name *</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      required
                      data-testid="contact-company"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      data-testid="contact-phone"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">How can we help? *</Label>
                  <Textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                    data-testid="contact-message"
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full rounded-full bg-violet-600 hover:bg-violet-700"
                  disabled={loading}
                  data-testid="contact-submit"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </div>
          </AnimatedSection>

          {/* Contact Info */}
          <AnimatedSection delay={0.2}>
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-violet-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Sales</p>
                      <p className="text-muted-foreground">1-800-VITEL-GL</p>
                      <p className="text-sm text-muted-foreground">Mon-Fri 9am-6pm PST</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-cyan-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Email</p>
                      <p className="text-muted-foreground">sales@vitelglobal.com</p>
                      <p className="text-muted-foreground">support@vitelglobal.com</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-emerald-500" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Headquarters</p>
                      <p className="text-muted-foreground">101 California Street</p>
                      <p className="text-muted-foreground">San Francisco, CA 94111</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Support Options */}
              <div className="p-6 rounded-xl border border-border/50 bg-card/50">
                <div className="flex items-center space-x-3 mb-4">
                  <MessageSquare className="h-5 w-5 text-violet-500" />
                  <p className="font-semibold text-foreground">Need immediate help?</p>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Our AI support agent is available 24/7 to answer your questions.
                </p>
                <Button variant="outline" className="w-full rounded-full" data-testid="start-chat">
                  Start Live Chat
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </PageLayout>
  );
}
