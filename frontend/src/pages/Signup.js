import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { ArrowRight, Check } from 'lucide-react';
import { toast } from 'sonner';
import { useTheme } from '../context/ThemeContext';

const LOGO_URL = 'https://dqm77x662xl91.cloudfront.net/vitelcom-static/assets/images/logo.svg';

const features = [
  'Full platform access',
  'AI digital employees',
  'Business phone system',
  'Video conferencing',
  'Team messaging',
  '14-day free trial'
];

export default function Signup() {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    password: '',
    agreeTerms: false
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.agreeTerms) {
      toast.error('Please agree to the terms and conditions');
      return;
    }
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success('Account created! Check your email to verify.');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex" data-testid="signup-page">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <Link to="/" className="inline-block mb-8" data-testid="signup-logo">
            <img src={LOGO_URL} alt="VitelGlobal" className="h-12 w-auto min-w-[140px]" />
          </Link>

          <h1 className="text-3xl font-bold text-foreground mb-2">Start your free trial</h1>
          <p className="text-muted-foreground mb-8">
            No credit card required. Get started in minutes.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  required
                  data-testid="signup-firstname"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  required
                  data-testid="signup-lastname"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Work Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
                data-testid="signup-email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company Name</Label>
              <Input
                id="company"
                value={formData.company}
                onChange={(e) => setFormData({...formData, company: e.target.value})}
                required
                data-testid="signup-company"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
                minLength={8}
                data-testid="signup-password"
              />
              <p className="text-xs text-muted-foreground">Minimum 8 characters</p>
            </div>
            <div className="flex items-start space-x-2">
              <Checkbox
                id="terms"
                checked={formData.agreeTerms}
                onCheckedChange={(checked) => setFormData({...formData, agreeTerms: checked})}
                data-testid="signup-terms"
              />
              <Label htmlFor="terms" className="text-sm text-muted-foreground leading-tight">
                I agree to the{' '}
                <Link to="/terms" className="text-violet-400 hover:underline">Terms of Service</Link>
                {' '}and{' '}
                <Link to="/privacy" className="text-violet-400 hover:underline">Privacy Policy</Link>
              </Label>
            </div>
            <Button
              type="submit"
              className="w-full rounded-full bg-violet-600 hover:bg-violet-700"
              disabled={loading}
              data-testid="signup-submit"
            >
              {loading ? 'Creating Account...' : 'Create Free Account'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login" className="text-violet-400 hover:underline" data-testid="login-link">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>

      {/* Right Side - Features */}
      <div className="hidden lg:flex flex-1 items-center justify-center bg-gradient-to-br from-violet-600/10 via-background to-cyan-500/10 p-8">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-md"
        >
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Everything you need to run your business
          </h2>
          <ul className="space-y-4">
            {features.map((feature, idx) => (
              <motion.li
                key={feature}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                className="flex items-center space-x-3"
              >
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <Check className="h-4 w-4 text-emerald-500" />
                </div>
                <span className="text-foreground">{feature}</span>
              </motion.li>
            ))}
          </ul>

          <div className="mt-12 p-6 rounded-xl border border-border/50 bg-card/30 backdrop-blur">
            <p className="text-foreground mb-2">
              "We onboarded our entire team in a day. The AI agents started handling calls immediately."
            </p>
            <p className="text-sm text-muted-foreground">
              — Sarah Chen, CTO at TechCorp
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
