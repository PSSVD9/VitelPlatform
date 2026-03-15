import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Phone, Mail, MapPin, Linkedin, Twitter, Youtube, Github } from 'lucide-react';

const LOGO_URL = 'https://dqm77x662xl91.cloudfront.net/vitelcom-static/assets/images/logo.svg';

const footerLinks = {
  platform: [
    { to: '/platform/overview', label: 'Platform Overview' },
    { to: '/platform/architecture', label: 'Architecture' },
    { to: '/platform/integrations', label: 'Integrations' },
    { to: '/platform/security', label: 'Security' }
  ],
  products: [
    { to: '/products/communication-cloud', label: 'Communication Cloud' },
    { to: '/products/ai-workforce-cloud', label: 'AI Workforce Cloud' },
    { to: '/products/growth-cloud', label: 'Growth Cloud' },
    { to: '/products/hr-payroll-cloud', label: 'HR & Payroll Cloud' },
    { to: '/products/talent-cloud', label: 'Talent Cloud' },
    { to: '/products/development-cloud', label: 'Development Cloud' }
  ],
  solutions: [
    { to: '/solutions/customer-experience', label: 'Customer Experience' },
    { to: '/solutions/sales-automation', label: 'Sales Automation' },
    { to: '/solutions/recruitment-automation', label: 'Recruitment' },
    { to: '/solutions/marketing-automation', label: 'Marketing Automation' },
    { to: '/solutions/workforce-automation', label: 'Workforce Automation' }
  ],
  developers: [
    { to: '/developers/api-platform', label: 'API Platform' },
    { to: '/developers/sdks', label: 'SDKs' },
    { to: '/developers/documentation', label: 'Documentation' },
    { to: '/developers/ai-agent-framework', label: 'AI Agent Framework' }
  ],
  company: [
    { to: '/company/about', label: 'About' },
    { to: '/company/leadership', label: 'Leadership' },
    { to: '/company/careers', label: 'Careers' },
    { to: '/company/press', label: 'Press' },
    { to: '/company/investors', label: 'Investors' },
    { to: '/customers/case-studies', label: 'Case Studies' }
  ]
};

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative bg-slate-950 border-t border-violet-500/20">
      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link to="/" className="inline-block mb-4" data-testid="footer-logo">
              <img src={LOGO_URL} alt="VitelGlobal" className="h-10 w-auto min-w-[120px]" />
            </Link>
            <p className="text-slate-400 text-sm mb-4">{t('footer.tagline')}</p>
            <div className="flex space-x-3">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-slate-800 hover:bg-violet-600 transition-colors" data-testid="social-linkedin">
                <Linkedin className="h-4 w-4 text-slate-300" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-slate-800 hover:bg-violet-600 transition-colors" data-testid="social-twitter">
                <Twitter className="h-4 w-4 text-slate-300" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-slate-800 hover:bg-violet-600 transition-colors" data-testid="social-youtube">
                <Youtube className="h-4 w-4 text-slate-300" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-slate-800 hover:bg-violet-600 transition-colors" data-testid="social-github">
                <Github className="h-4 w-4 text-slate-300" />
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t('nav.platform')}</h4>
            <ul className="space-y-2">
              {footerLinks.platform.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-400 hover:text-white text-sm transition-colors" data-testid={`footer-${link.to.replace(/\//g, '-')}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t('nav.products')}</h4>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-400 hover:text-white text-sm transition-colors" data-testid={`footer-${link.to.replace(/\//g, '-')}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t('nav.solutions')}</h4>
            <ul className="space-y-2">
              {footerLinks.solutions.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-400 hover:text-white text-sm transition-colors" data-testid={`footer-${link.to.replace(/\//g, '-')}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Developers */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t('nav.developers')}</h4>
            <ul className="space-y-2">
              {footerLinks.developers.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-400 hover:text-white text-sm transition-colors" data-testid={`footer-${link.to.replace(/\//g, '-')}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t('nav.company')}</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-400 hover:text-white text-sm transition-colors" data-testid={`footer-${link.to.replace(/\//g, '-')}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-slate-800 pt-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3 text-slate-400">
              <Phone className="h-4 w-4 text-violet-500" />
              <span className="text-sm">1-800-VITEL-GL</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-400">
              <Mail className="h-4 w-4 text-violet-500" />
              <span className="text-sm">contact@vitelglobal.com</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-400">
              <MapPin className="h-4 w-4 text-violet-500" />
              <span className="text-sm">San Francisco, CA | London | Singapore</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-slate-500 text-sm">{t('footer.copyright')}</p>
          <div className="flex space-x-6">
            <Link to="/privacy" className="text-slate-500 hover:text-white text-sm transition-colors" data-testid="footer-privacy">Privacy Policy</Link>
            <Link to="/terms" className="text-slate-500 hover:text-white text-sm transition-colors" data-testid="footer-terms">Terms of Service</Link>
            <Link to="/cookies" className="text-slate-500 hover:text-white text-sm transition-colors" data-testid="footer-cookies">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
