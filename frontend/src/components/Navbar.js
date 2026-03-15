import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Sun, Moon, Globe } from 'lucide-react';
import { Button } from './ui/button';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

const LOGO_URL = 'https://dqm77x662xl91.cloudfront.net/vitelcom-static/assets/images/logo.svg';

const navItems = [
  {
    key: 'platform',
    links: [
      { to: '/platform/overview', label: 'Platform Overview' },
      { to: '/platform/architecture', label: 'Platform Architecture' },
      { to: '/platform/integrations', label: 'Integrations' },
      { to: '/platform/security', label: 'Security' }
    ]
  },
  {
    key: 'products',
    links: [
      { to: '/products/communication-cloud', label: 'Communication Cloud' },
      { to: '/products/ai-workforce-cloud', label: 'AI Workforce Cloud' },
      { to: '/products/growth-cloud', label: 'Growth Cloud' },
      { to: '/products/hr-payroll-cloud', label: 'HR & Payroll Cloud' },
      { to: '/products/talent-cloud', label: 'Talent Cloud' },
      { to: '/products/development-cloud', label: 'Development Cloud' }
    ]
  },
  {
    key: 'solutions',
    links: [
      { to: '/solutions/customer-experience', label: 'Customer Experience' },
      { to: '/solutions/sales-automation', label: 'Sales Automation' },
      { to: '/solutions/recruitment-automation', label: 'Recruitment Automation' },
      { to: '/solutions/marketing-automation', label: 'Marketing Automation' },
      { to: '/solutions/workforce-automation', label: 'Workforce Automation' }
    ]
  },
  {
    key: 'industries',
    links: [
      { to: '/industries/healthcare', label: 'Healthcare' },
      { to: '/industries/it-staffing', label: 'IT Staffing' },
      { to: '/industries/telecom', label: 'Telecom' },
      { to: '/industries/saas', label: 'SaaS' },
      { to: '/industries/education', label: 'Education' },
      { to: '/industries/legal', label: 'Legal' }
    ]
  },
  {
    key: 'developers',
    links: [
      { to: '/developers/api-platform', label: 'API Platform' },
      { to: '/developers/sdks', label: 'SDKs' },
      { to: '/developers/documentation', label: 'Documentation' },
      { to: '/developers/ai-agent-framework', label: 'AI Agent Framework' }
    ]
  },
  {
    key: 'partners',
    links: [
      { to: '/partners/channel-partners', label: 'Channel Partners' },
      { to: '/partners/technology-partners', label: 'Technology Partners' },
      { to: '/partners/resellers', label: 'Resellers' }
    ]
  },
  {
    key: 'resources',
    links: [
      { to: '/resources/blog', label: 'Blog' },
      { to: '/resources/webinars', label: 'Webinars' },
      { to: '/resources/whitepapers', label: 'Whitepapers' },
      { to: '/resources/reports', label: 'Reports' }
    ]
  },
  {
    key: 'company',
    links: [
      { to: '/company/about', label: 'About' },
      { to: '/company/leadership', label: 'Leadership' },
      { to: '/company/careers', label: 'Careers' },
      { to: '/company/press', label: 'Press' },
      { to: '/company/investors', label: 'Investors' }
    ]
  }
];

const languageLabels = { en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch' };

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const { theme, toggleTheme } = useTheme();
  const { language, changeLanguage, t, languages } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'backdrop-blur-xl bg-background/80 border-b border-border/40 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2" data-testid="logo-link">
            <img src={LOGO_URL} alt="VitelGlobal" className="h-10 w-auto min-w-[120px] lg:h-12 lg:min-w-[140px]" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <div
                key={item.key}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.key)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  className="flex items-center px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  data-testid={`nav-${item.key}`}
                >
                  {t(`nav.${item.key}`)}
                  <ChevronDown className="ml-1 h-4 w-4" />
                </button>
                <AnimatePresence>
                  {openDropdown === item.key && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-1 w-56 py-2 backdrop-blur-xl bg-card/95 border border-border rounded-xl shadow-xl"
                    >
                      {item.links.map((link) => (
                        <Link
                          key={link.to}
                          to={link.to}
                          className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
                          data-testid={`nav-link-${link.to.replace(/\//g, '-')}`}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-2">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hidden sm:flex" data-testid="language-selector">
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang}
                    onClick={() => changeLanguage(lang)}
                    className={language === lang ? 'bg-accent' : ''}
                    data-testid={`lang-${lang}`}
                  >
                    {languageLabels[lang]}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="theme-toggle"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            {/* CTAs */}
            <div className="hidden md:flex items-center space-x-2">
              <Button variant="ghost" asChild data-testid="book-demo-btn">
                <Link to="/contact">{t('nav.bookDemo')}</Link>
              </Button>
              <Button className="rounded-full bg-violet-600 hover:bg-violet-700" asChild data-testid="start-free-btn">
                <Link to="/signup">{t('nav.startFree')}</Link>
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-testid="mobile-menu-toggle"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden backdrop-blur-xl bg-background/95 border-b border-border"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
              {navItems.map((item) => (
                <div key={item.key} className="space-y-2">
                  <p className="text-sm font-semibold text-foreground">{t(`nav.${item.key}`)}</p>
                  <div className="pl-4 space-y-1">
                    {item.links.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="block py-1 text-sm text-muted-foreground hover:text-foreground"
                        data-testid={`mobile-nav-${link.to.replace(/\//g, '-')}`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <div className="pt-4 flex flex-col space-y-2">
                <Button variant="outline" asChild data-testid="mobile-book-demo">
                  <Link to="/contact">{t('nav.bookDemo')}</Link>
                </Button>
                <Button className="bg-violet-600 hover:bg-violet-700" asChild data-testid="mobile-start-free">
                  <Link to="/signup">{t('nav.startFree')}</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
