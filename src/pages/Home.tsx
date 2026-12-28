import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bot, CheckCircle2, Code2, Compass, Globe, Scale, Sparkles } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import SplitTextReveal from '../components/ui/SplitTextReveal';
import SpotlightCard from '../components/ui/SpotlightCard';
const OurProductsSection = lazy(() => import('../components/home/OurProductsSection'));
const AISolutionsShowcase = lazy(() => import('../components/home/AISolutionsShowcase'));
const WhatWeDoSection = lazy(() => import('../components/home/WhatWeDoSection'));
const FeaturedCaseStudiesSection = lazy(() => import('../components/home/FeaturedCaseStudiesSection'));
const ImpactComparison = lazy(() => import('../components/home/ImpactComparison'));
const TestimonialsSection = lazy(() => import('../components/home/TestimonialsSection'));
const FeaturesSection = lazy(() => import('../components/home/FeaturesSection'));

import SEO from '../components/seo/SEO';


const websiteSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.frostrek.com/#website",
  "name": "Frostrek AI",
  "url": "https://www.frostrek.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://www.frostrek.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
});

const localBusinessSchema = JSON.stringify([
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.frostrek.com/#hq-office",
    "name": "Frostrek AI (HQ)",
    "image": "https://www.frostrek.com/logonew.png",
    "url": "https://www.frostrek.com",
    "telephone": "+916399999955",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "4th Floor, Jmd Empire, 455, Golf Course Ext Rd, Sector 62",
      "addressLocality": "Gurugram",
      "addressRegion": "Haryana",
      "postalCode": "122098",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 28.4595,
      "longitude": 77.0266
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "18:00"
    },
    "priceRange": "₹₹₹",
    "parentOrganization": {
      "@type": "Organization",
      "@id": "https://www.frostrek.com/#organization"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.frostrek.com/#us-office",
    "name": "Frostrek AI (USA)",
    "image": "https://www.frostrek.com/logonew.png",
    "url": "https://www.frostrek.com",
    "telephone": "+17574722491",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "701 Tillery Street Unit 12-3227",
      "addressLocality": "Austin",
      "addressRegion": "Texas",
      "postalCode": "78702",
      "addressCountry": "US"
    },
    "priceRange": "$$$",
    "parentOrganization": {
      "@type": "Organization",
      "@id": "https://www.frostrek.com/#organization"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.frostrek.com/#uk-office",
    "name": "Frostrek AI (UK)",
    "image": "https://www.frostrek.com/logonew.png",
    "url": "https://www.frostrek.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "24-26 Arcadia Avenue, Fin009/8701",
      "addressLocality": "London",
      "postalCode": "N3 2JU",
      "addressCountry": "GB"
    },
    "priceRange": "£££",
    "parentOrganization": {
      "@type": "Organization",
      "@id": "https://www.frostrek.com/#organization"
    }
  }
]);

const faqSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.frostrek.com/#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Where is Frostrek AI located?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Frostrek AI is headquartered in Gurugram, India, with global offices in Austin, Texas (USA) and London (UK)."
      }
    },
    {
      "@type": "Question",
      "name": "What services does Frostrek AI provide?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We build enterprise AI agents, conversational AI platforms, and provide custom LLM fine-tuning and workflow automation solutions."
      }
    }
  ]
});

const personSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.frostrek.com/#akash-mittal",
  "name": "Akash Mittal",
  "jobTitle": "Founder & CEO",
  "worksFor": {
    "@type": "Organization",
    "@id": "https://www.frostrek.com/#organization",
    "name": "Frostrek AI"
  },
  "url": "https://www.linkedin.com/in/akash-mittal/"
});

const Home = () => {
  return (
    <div className="min-h-screen relative bg-brand-light-bg">
      <SEO
        title="AI Development & Software Company in Gurgaon | Frostrek AI"
        description="Frostrek AI is a Gurgaon-based AI development company building AI agents, custom software and business automation solutions for businesses across Delhi NCR."
        path="/"
        keywords="enterprise AI agents, conversational AI platform, custom LLM fine-tuning, workflow automation solutions, Retrieval Augmented Generation, RAG implementation, AI data annotation services"
        schema={[websiteSchema, localBusinessSchema, personSchema, faqSchema]}
      />
      <HeroSection />

      <Suspense fallback={null}>
        {/* Our Products Section */}
        <OurProductsSection />


        {/* 2. Product Features / Deep Dive */}
        <AISolutionsShowcase />

        {/* 2.5 Explore more Frostrek services (LINK-01) */}
        <section aria-label="Explore more Frostrek services" className="py-16 md:py-24 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 md:px-6 max-w-7xl">
            <div className="text-center mb-12 md:mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-badge-bg text-brand-badge-text text-xs font-bold uppercase tracking-wide mb-5 border border-[#c4e0d4]/50">
                <Sparkles className="w-3.5 h-3.5 text-[#2D6A4F]" />
                <span className="text-[#2D6A4F]">More Services</span>
              </div>
              <div className="flex justify-center">
                <SplitTextReveal
                  as="h2"
                  className="font-serif text-3xl md:text-5xl lg:text-6xl text-[#2D6A4F] leading-[1.1] tracking-[-0.025em]"
                  type="chars"
                  stagger={0.02}
                  once={false}
                >
                  Explore more Frostrek services
                </SplitTextReveal>
              </div>
            </div>

            <nav aria-label="More Frostrek services" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 md:gap-6">
              {[
                {
                  name: 'Website & Shopify Development',
                  shortTitle: 'Website & Shopify',
                  description: 'Business websites, Shopify storefronts and B2B ordering portals built for clarity, mobile speed and search visibility.',
                  highlights: ['Business & B2B ordering sites', 'Shopify design & customisation'],
                  path: '/solutions/website-development',
                  icon: Globe,
                  colSpan: 'lg:col-span-2',
                  bgClass: 'bg-white',
                  borderClass: 'border-[#BAE6FD]',
                  shadowClass: 'hover:shadow-[0_18px_45px_rgba(14,165,233,0.12)]',
                  titleClass: 'text-[#0284C7]',
                  badgeClass: 'bg-[#F0F9FF] text-[#0284C7] border-[#BAE6FD]',
                  checkBgClass: 'bg-[#F0F9FF]',
                  checkIconClass: 'text-[#0284C7]',
                  spotlight: 'rgba(14, 165, 233, 0.14)',
                  focusClass: 'focus-visible:ring-[#0284C7]',
                },
                {
                  name: 'Custom Software & ERP Integration',
                  shortTitle: 'Custom Software & ERP',
                  description: 'Tailored internal platforms, dashboards and CRM/ERP integrations built around your existing business processes.',
                  highlights: ['ERP, CRM & workflow integrations', 'Phased modernisation & handover'],
                  path: '/solutions/custom-software-ai-integration',
                  icon: Code2,
                  colSpan: 'lg:col-span-2',
                  bgClass: 'bg-white',
                  borderClass: 'border-[#FED7AA]',
                  shadowClass: 'hover:shadow-[0_18px_45px_rgba(249,115,22,0.12)]',
                  titleClass: 'text-[#C2410C]',
                  badgeClass: 'bg-[#FFF7ED] text-[#C2410C] border-[#FED7AA]',
                  checkBgClass: 'bg-[#FFF7ED]',
                  checkIconClass: 'text-[#C2410C]',
                  spotlight: 'rgba(249, 115, 22, 0.14)',
                  focusClass: 'focus-visible:ring-[#C2410C]',
                },
                {
                  name: 'AI Consulting & Implementation Roadmaps',
                  shortTitle: 'AI Consulting & Roadmaps',
                  description: 'Workflow discovery, readiness checks and scoped AI implementation roadmaps tailored for your team.',
                  highlights: ['AI readiness & ROI planning', 'Controlled pilot & governance'],
                  path: '/solutions/ai-consulting',
                  icon: Compass,
                  colSpan: 'lg:col-span-2',
                  bgClass: 'bg-white',
                  borderClass: 'border-[#BBF7D0]',
                  shadowClass: 'hover:shadow-[0_18px_45px_rgba(45,106,79,0.12)]',
                  titleClass: 'text-[#2D6A4F]',
                  badgeClass: 'bg-[#F0FDF4] text-[#2D6A4F] border-[#BBF7D0]',
                  checkBgClass: 'bg-[#F0FDF4]',
                  checkIconClass: 'text-[#2D6A4F]',
                  spotlight: 'rgba(45, 106, 79, 0.14)',
                  focusClass: 'focus-visible:ring-[#2D6A4F]',
                },
                {
                  name: 'AI Agents',
                  shortTitle: 'AI Agents',
                  description: 'Customer support, sales qualification and workflow automation agents with CRM access and clear human handoff.',
                  highlights: ['WhatsApp & web support flows', 'Rule-based escalation & safety'],
                  path: '/solutions/ai-agents',
                  icon: Bot,
                  colSpan: 'lg:col-span-3',
                  bgClass: 'bg-white',
                  borderClass: 'border-[#FECDD3]',
                  shadowClass: 'hover:shadow-[0_18px_45px_rgba(225,29,72,0.12)]',
                  titleClass: 'text-[#E11D48]',
                  badgeClass: 'bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3]',
                  checkBgClass: 'bg-[#FFF1F2]',
                  checkIconClass: 'text-[#E11D48]',
                  spotlight: 'rgba(225, 29, 72, 0.14)',
                  focusClass: 'focus-visible:ring-[#E11D48]',
                },
                {
                  name: 'LLM Evaluation & RLHF',
                  shortTitle: 'LLM Evaluation & RLHF',
                  description: 'Domain-expert answer review, pairwise preference comparisons, RAG grounding checks and policy evaluation.',
                  highlights: ['Rubric-based human review', 'Policy & RAG accuracy audits'],
                  path: '/solutions/llm-evaluation-rlhf',
                  icon: Scale,
                  colSpan: 'lg:col-span-3',
                  bgClass: 'bg-white',
                  borderClass: 'border-[#C7D2FE]',
                  shadowClass: 'hover:shadow-[0_18px_45px_rgba(79,70,229,0.12)]',
                  titleClass: 'text-[#4338CA]',
                  badgeClass: 'bg-[#EEF2FF] text-[#4338CA] border-[#C7D2FE]',
                  checkBgClass: 'bg-[#EEF2FF]',
                  checkIconClass: 'text-[#4338CA]',
                  spotlight: 'rgba(79, 70, 229, 0.14)',
                  focusClass: 'focus-visible:ring-[#4338CA]',
                },
              ].map((service) => {
                const IconComponent = service.icon;
                return (
                  <SpotlightCard
                    key={service.path}
                    spotlightColor={service.spotlight}
                    className={`${service.colSpan} group relative rounded-2xl md:rounded-[2rem] border ${service.borderClass} ${service.bgClass} p-6 md:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-sm ${service.shadowClass}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-5">
                        <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${service.badgeClass}`}>
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <ArrowUpRight className={`w-6 h-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${service.titleClass}`} aria-hidden="true" />
                      </div>

                      <h3 className={`font-serif text-xl md:text-2xl font-bold mb-2.5 leading-tight tracking-[-0.02em] ${service.titleClass}`}>
                        {service.shortTitle}
                      </h3>

                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                        {service.description}
                      </p>

                      <div className="space-y-2 mb-6">
                        {service.highlights.map((item) => (
                          <div key={item} className="flex items-center gap-2">
                            <CheckCircle2 className={`w-4 h-4 rounded-full p-0.5 shrink-0 ${service.checkBgClass} ${service.checkIconClass}`} aria-hidden="true" />
                            <span className="text-xs sm:text-[13px] text-gray-600">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-gray-100">
                      <Link
                        to={service.path}
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-all hover:underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rounded-xs ${service.titleClass} ${service.focusClass}`}
                      >
                        {service.name} <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </div>
                  </SpotlightCard>
                );
              })}
            </nav>
          </div>
        </section>

        {/* 3. What We Do */}
        <WhatWeDoSection />

        {/* 3.5. Real Projects. Real Business Challenges. (WEB-03) */}
        <FeaturedCaseStudiesSection />

        {/* 4. What our customers says (Testimonials) */}
        <TestimonialsSection />

        {/* 5. Impact Comparison (AI-Driven Outcomes We Deliver) */}
        <ImpactComparison />

        {/* Answer Alignment / Visually Hidden FAQ for SEO */}
        <div className="sr-only">
          <h2>Frequently Asked Questions</h2>
          <dl>
            <dt>Where is Frostrek AI located?</dt>
            <dd>Frostrek AI is headquartered in Gurugram, India, with global offices in Austin, Texas (USA) and London (UK).</dd>
            <dt>What services does Frostrek AI provide?</dt>
            <dd>We build <Link to="/solutions/ai-agents">enterprise AI agents</Link>, conversational AI platforms, and provide custom LLM fine-tuning and workflow automation solutions.</dd>
          </dl>
        </div>

        {/* 6. Why Choose Frostrek */}
        <FeaturesSection />
      </Suspense>
    </div>
  );
};

export default Home;
