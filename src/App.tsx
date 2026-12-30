import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { captureSessionAttribution } from './utils/attribution';
const ConsentBanner = lazy(() => import('./components/common/ConsentBanner'));
const Header = lazy(() => import('./components/layout/Header'));
const Footer = lazy(() => import('./components/layout/Footer'));
const SmoothScrollProvider = lazy(() => import('./components/providers/SmoothScrollProvider'));
import { ThemeProvider } from './context/ThemeContext';
import ScrollToTop from './components/ScrollToTop';
import { ErrorBoundary } from './components/providers/ErrorBoundary';

// Eagerly load pages so SPA navigation swaps routes on the first click without Suspense stalls
import Home from './pages/Home';
import About from './pages/About';
import ScheduleDemo from './pages/ScheduleDemo';
import HiyringPage from './pages/HiyringPage';
import VedashiPage from './pages/VedashiPage';
import ExperiencePage from './pages/ExperiencePage';
import ResourcesPage from './pages/ResourcesPage';
import ContactPage from './pages/ContactPage';
import FrostyPage from './pages/FrostyPage';
import VettEdgePage from './pages/VettEdgePage';

import BlogPostPage from './pages/BlogPostPage';
import WhyAIAgentsFailPage from './pages/WhyAIAgentsFailPage';
import HowToChooseAICompanyIndiaPage from './pages/HowToChooseAICompanyIndiaPage';
import ShopifyAIVisibilityIndiaPage from './pages/ShopifyAIVisibilityIndiaPage';
import AIDevelopmentCostIndiaPage from './pages/AIDevelopmentCostIndiaPage';
import BlogIndexPage from './pages/BlogIndexPage';
import FAQPage from './pages/FAQPage';
import FintechWalletsPage from './pages/FintechWalletsPage';
import MultivendorDashboardPage from './pages/MultivendorDashboardPage';
import ManufacturingIntelligencePage from './pages/ManufacturingIntelligencePage';
import AIAgentsPage from './pages/AIAgentsPage';
import AIConsultingPage from './pages/AIConsultingPage';
import CustomSoftwarePage from './pages/CustomSoftwarePage';
import ManagedWorkforcePage from './pages/ManagedWorkforcePage';
import VoiceAIPage from './pages/VoiceAIPage';
import LLMModelTrainingPage from './pages/LLMModelTrainingPage';
import LLMEvaluationRLHFPage from './pages/LLMEvaluationRLHFPage';
import AIVisibilityPage from './pages/AIVisibilityPage';
import WebsiteDevelopmentPage from './pages/WebsiteDevelopmentPage';
import AuditPage from './pages/AuditPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsAndConditionsPage from './pages/TermsAndConditionsPage';
import FrostyWidget from './components/chat/FrostyWidget';
import NotFoundPage from './pages/NotFoundPage';

// Loading component for page transitions
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <Loader2 className="w-10 h-10 animate-spin text-[#2D6A4F]" />
  </div>
);

const LegacyBlogRedirect = () => {
  const { slug } = useParams<{ slug: string }>();
  const { search, hash } = useLocation();
  if (!slug) return <Navigate to="/resources/blog" replace />;
  return <Navigate to={`/resources/blog/${slug}${search}${hash}`} replace />;
};

const AttributionTracker = () => {
  const { pathname, search } = useLocation();
  useEffect(() => {
    captureSessionAttribution(search, pathname);
  }, [pathname, search]);
  return null;
};

function App() {
  return (
    <Router>
      <ThemeProvider>
        <div className="min-h-screen text-primary flex flex-col font-body">
          <Suspense fallback={null}>
            <SmoothScrollProvider />
          </Suspense>
          <Suspense fallback={null}>
            <Header />
          </Suspense>
          <main className="flex-grow">
            <ErrorBoundary>
              <Suspense fallback={<PageLoader />}>
                <AttributionTracker />
                <ScrollToTop />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/schedule-demo" element={<ScheduleDemo />} />
                  <Route path="/products/hiyring" element={<HiyringPage />} />
                  <Route path="/products/vedashi-ecommerce" element={<VedashiPage />} />
                  <Route path="/products/tosmi-ai" element={<FrostyPage />} />
                  <Route path="/products/frosty-agent" element={<Navigate to="/products/tosmi-ai" replace />} />
                  <Route path="/products/vettedge" element={<VettEdgePage />} />

                  <Route path="/solutions/ai-consulting" element={<AIConsultingPage />} />
                  <Route path="/solutions/custom-software-ai-integration" element={<CustomSoftwarePage />} />
                  <Route path="/solutions/managed-ai-workforce" element={<ManagedWorkforcePage />} />
                  <Route path="/solutions/fintech-custom-wallets" element={<FintechWalletsPage />} />
                  <Route path="/solutions/multivendor-dashboard" element={<MultivendorDashboardPage />} />
                  <Route path="/solutions/manufacturing-intelligence" element={<ManufacturingIntelligencePage />} />
                  <Route path="/solutions/ai-agents" element={<AIAgentsPage />} />
                  <Route path="/solutions/voice-ai" element={<VoiceAIPage />} />
                  <Route path="/solutions/llm-model-training" element={<LLMModelTrainingPage />} />
                  <Route path="/solutions/llm-evaluation-rlhf" element={<LLMEvaluationRLHFPage />} />
                  <Route path="/solutions/ai-visibility" element={<AIVisibilityPage />} />
                  <Route path="/solutions/website-development" element={<WebsiteDevelopmentPage />} />
                  <Route path="/audit" element={<AuditPage />} />

                  <Route path="/resources/blog/why-ai-agents-fail-in-real-businesses" element={<WhyAIAgentsFailPage />} />
                  <Route path="/resources/blog/how-to-choose-ai-development-company-india" element={<HowToChooseAICompanyIndiaPage />} />
                  <Route path="/resources/blog/shopify-ai-search-visibility-india" element={<ShopifyAIVisibilityIndiaPage />} />
                  <Route path="/resources/blog/ai-development-cost-in-india" element={<AIDevelopmentCostIndiaPage />} />
                  <Route path="/resources/blog/:slug" element={<BlogPostPage />} />
                  <Route path="/blog" element={<Navigate to="/resources/blog" replace />} />
                  <Route path="/blog/:slug" element={<LegacyBlogRedirect />} />
                  <Route path="/resources/case-studies" element={<ResourcesPage />} />
                  <Route path="/resources/blog" element={<BlogIndexPage />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/experience" element={<ExperiencePage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/resources/faq" element={<FAQPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </main>
          <Suspense fallback={null}>
            <Footer />
            <ConsentBanner />
            <FrostyWidget />
          </Suspense>
        </div>
      </ThemeProvider>
    </Router>
  );
}

export default App;