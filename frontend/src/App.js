import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import { Toaster } from "./components/ui/sonner";

// Pages
import HomePage from "./pages/HomePage";
import PlatformOverview from "./pages/platform/PlatformOverview";
import PlatformArchitecturePage from "./pages/platform/PlatformArchitecturePage";
import IntegrationsPage from "./pages/platform/IntegrationsPage";
import SecurityPage from "./pages/platform/SecurityPage";

import CommunicationCloud from "./pages/products/CommunicationCloud";
import AIWorkforceCloud from "./pages/products/AIWorkforceCloud";
import GrowthCloud from "./pages/products/GrowthCloud";
import HRPayrollCloud from "./pages/products/HRPayrollCloud";
import TalentCloud from "./pages/products/TalentCloud";
import DevelopmentCloud from "./pages/products/DevelopmentCloud";

import CustomerExperience from "./pages/solutions/CustomerExperience";
import SalesAutomation from "./pages/solutions/SalesAutomation";
import RecruitmentAutomation from "./pages/solutions/RecruitmentAutomation";
import MarketingAutomation from "./pages/solutions/MarketingAutomation";
import WorkforceAutomation from "./pages/solutions/WorkforceAutomation";

import Healthcare from "./pages/industries/Healthcare";
import ITStaffing from "./pages/industries/ITStaffing";
import Telecom from "./pages/industries/Telecom";
import SaaS from "./pages/industries/SaaS";
import Education from "./pages/industries/Education";
import Legal from "./pages/industries/Legal";

import APIPlatform from "./pages/developers/APIPlatform";
import SDKs from "./pages/developers/SDKs";
import Documentation from "./pages/developers/Documentation";
import AIAgentFramework from "./pages/developers/AIAgentFramework";

import ChannelPartners from "./pages/partners/ChannelPartners";
import TechnologyPartners from "./pages/partners/TechnologyPartners";
import Resellers from "./pages/partners/Resellers";

import CaseStudies from "./pages/customers/CaseStudies";
import CustomerStories from "./pages/customers/CustomerStories";

import Blog from "./pages/resources/Blog";
import Webinars from "./pages/resources/Webinars";
import Whitepapers from "./pages/resources/Whitepapers";
import Reports from "./pages/resources/Reports";

import About from "./pages/company/About";
import Leadership from "./pages/company/Leadership";
import Careers from "./pages/company/Careers";
import Press from "./pages/company/Press";
import Investors from "./pages/company/Investors";

import Contact from "./pages/Contact";
import Signup from "./pages/Signup";

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="App">
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<HomePage />} />
              
              {/* Platform */}
              <Route path="/platform/overview" element={<PlatformOverview />} />
              <Route path="/platform/architecture" element={<PlatformArchitecturePage />} />
              <Route path="/platform/integrations" element={<IntegrationsPage />} />
              <Route path="/platform/security" element={<SecurityPage />} />
              
              {/* Products */}
              <Route path="/products/communication-cloud" element={<CommunicationCloud />} />
              <Route path="/products/ai-workforce-cloud" element={<AIWorkforceCloud />} />
              <Route path="/products/growth-cloud" element={<GrowthCloud />} />
              <Route path="/products/hr-payroll-cloud" element={<HRPayrollCloud />} />
              <Route path="/products/talent-cloud" element={<TalentCloud />} />
              <Route path="/products/development-cloud" element={<DevelopmentCloud />} />
              
              {/* Solutions */}
              <Route path="/solutions/customer-experience" element={<CustomerExperience />} />
              <Route path="/solutions/sales-automation" element={<SalesAutomation />} />
              <Route path="/solutions/recruitment-automation" element={<RecruitmentAutomation />} />
              <Route path="/solutions/marketing-automation" element={<MarketingAutomation />} />
              <Route path="/solutions/workforce-automation" element={<WorkforceAutomation />} />
              
              {/* Industries */}
              <Route path="/industries/healthcare" element={<Healthcare />} />
              <Route path="/industries/it-staffing" element={<ITStaffing />} />
              <Route path="/industries/telecom" element={<Telecom />} />
              <Route path="/industries/saas" element={<SaaS />} />
              <Route path="/industries/education" element={<Education />} />
              <Route path="/industries/legal" element={<Legal />} />
              
              {/* Developers */}
              <Route path="/developers/api-platform" element={<APIPlatform />} />
              <Route path="/developers/sdks" element={<SDKs />} />
              <Route path="/developers/documentation" element={<Documentation />} />
              <Route path="/developers/ai-agent-framework" element={<AIAgentFramework />} />
              
              {/* Partners */}
              <Route path="/partners/channel-partners" element={<ChannelPartners />} />
              <Route path="/partners/technology-partners" element={<TechnologyPartners />} />
              <Route path="/partners/resellers" element={<Resellers />} />
              
              {/* Customers */}
              <Route path="/customers/case-studies" element={<CaseStudies />} />
              <Route path="/customers/customer-stories" element={<CustomerStories />} />
              
              {/* Resources */}
              <Route path="/resources/blog" element={<Blog />} />
              <Route path="/resources/webinars" element={<Webinars />} />
              <Route path="/resources/whitepapers" element={<Whitepapers />} />
              <Route path="/resources/reports" element={<Reports />} />
              
              {/* Company */}
              <Route path="/company/about" element={<About />} />
              <Route path="/company/leadership" element={<Leadership />} />
              <Route path="/company/careers" element={<Careers />} />
              <Route path="/company/press" element={<Press />} />
              <Route path="/company/investors" element={<Investors />} />
              
              {/* Other */}
              <Route path="/contact" element={<Contact />} />
              <Route path="/signup" element={<Signup />} />
            </Routes>
          </BrowserRouter>
          <Toaster />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
