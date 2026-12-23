import { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Send, Check, Loader2, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import SEO from '../components/seo/SEO';
import { trackEvent } from '../utils/analytics';
import FlipText from '../components/ui/FlipText';
import SplitTextReveal from '../components/ui/SplitTextReveal';

interface WebsiteBriefState {
    websiteBrief?: {
        websiteType?: string;
        existingWebsite?: string;
        features?: string[];
        location?: string;
    };
}

const CONSULTING_SERVICE_OPTIONS = [
    'AI Opportunity Assessment',
    'AI Strategy & Implementation Roadmap',
    'AI Pilot Planning',
    'AI Implementation Support',
    'Not Sure Yet',
] as const;

const ContactPage = () => {
    const [searchParams] = useSearchParams();
    const location = useLocation();
    const serviceParam = searchParams.get('service');
    const isWebsiteDev = serviceParam === 'website-development';
    const isAiConsulting = serviceParam === 'ai-consulting';
    const brief = isWebsiteDev ? (location.state as WebsiteBriefState | null)?.websiteBrief : undefined;

    const formContextKey = `${serviceParam || 'default'}:${location.key}:${brief ? JSON.stringify(brief) : ''}`;

    const localBusinessSchema = JSON.stringify([
        {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": "https://www.frostrek.com/#organization",
            "name": "Frostrek AI (HQ)",
            "image": "https://www.frostrek.com/logonew.png",
            "url": "https://www.frostrek.com/contact",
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
            "priceRange": "₹₹₹"
        },
        {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": "https://www.frostrek.com/#us-office",
            "name": "Frostrek AI (USA)",
            "image": "https://www.frostrek.com/logonew.png",
            "url": "https://www.frostrek.com/contact",
            "telephone": "+17574722491",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "701 Tillery Street Unit 12-3227",
                "addressLocality": "Austin",
                "addressRegion": "Texas",
                "postalCode": "78702",
                "addressCountry": "US"
            },
            "priceRange": "$$$"
        },
        {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": "https://www.frostrek.com/#uk-office",
            "name": "Frostrek AI (UK)",
            "image": "https://www.frostrek.com/logonew.png",
            "url": "https://www.frostrek.com/contact",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "24-26 Arcadia Avenue, Fin009/8701",
                "addressLocality": "London",
                "postalCode": "N3 2JU",
                "addressCountry": "GB"
            },
            "priceRange": "£££"
        }
    ]);

    return (
        <div className="min-h-screen pt-20 sm:pt-28 lg:pt-32 pb-28 sm:pb-24 lg:pb-16 bg-gradient-to-b from-white via-[#FAFCFB] to-white relative font-body overflow-hidden">
            <SEO
                title="Contact Us | Frostrek AI"
                description="Get in touch with the Frostrek AI team in Gurugram to explore how production-grade AI can transform your enterprise operations."
                path="/contact"
                schema={[localBusinessSchema]}
            />

            {/* Decorative Background Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] bg-[#E8F5EE]/40" />
                <div className="absolute bottom-1/4 right-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] bg-[#E8F5EE]/40" />
                <div className="absolute inset-0 opacity-[0.015]"
                    style={{
                        backgroundImage: 'linear-gradient(#2d6a4f 1px, transparent 1px), linear-gradient(90deg, #2d6a4f 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                    }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">

                    {/* Left Side: Information & Branding */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6 sm:space-y-8 lg:sticky lg:top-28"
                    >
                        <div>
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-3 sm:mb-6 bg-[#E8F5EE] border border-[#2D6A4F]/20 text-[#2D6A4F] font-bold text-[11px] uppercase tracking-wider">
                                <Sparkles size={12} className="animate-pulse" />
                                <span>Get In Touch</span>
                            </div>

                            <div className="flex flex-col">
                                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#2D6A4F] leading-[1.1] tracking-[-0.01em]">
                                    <SplitTextReveal as="span" type="words" stagger={0.03} once={false} trigger="load">
                                        Let's Start a Conversation
                                    </SplitTextReveal>
                                </h1>
                            </div>
                            <SplitTextReveal
                                as="p"
                                className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-lg mt-2.5 sm:mt-4"
                                type="words"
                                stagger={0.015}
                                once={false}
                                delay={0.6}
                                trigger="load"
                            >
                                Have a project in mind or want to explore how AI can transform your business? We're here to help.
                            </SplitTextReveal>
                        </div>

                        {/* Contact Methods Container */}
                        <div className="space-y-5 sm:space-y-6 max-w-xl">
                            {/* Call & Direct Contact Details */}
                            <div className="p-3.5 sm:p-6 rounded-3xl bg-white border border-[#2D6A4F]/10 shadow-xl shadow-gray-100/50 space-y-3.5 sm:space-y-4">
                                <div className="border-b border-gray-100 pb-2.5 sm:pb-3">
                                    <h2 className="text-lg sm:text-2xl font-serif font-semibold text-gray-900">Direct Connect</h2>
                                </div>

                                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                                    {/* CALL US */}
                                    <a
                                        href="tel:+916399999955"
                                        className="flex flex-col items-center justify-center text-center gap-1.5 sm:gap-2 p-2.5 sm:p-4 rounded-2xl bg-[#FFF7ED] border border-[#FFEDD5] hover:border-[#EA580C]/35 shadow-sm hover:shadow-md transition-all duration-300 group"
                                    >
                                        <div className="p-1.5 sm:p-2 rounded-xl bg-white/40 border border-white/60 flex items-center justify-center shadow-sm backdrop-blur-[2px] transition-all duration-300 group-hover:scale-110">
                                            <img src="/icons/phone-call.png" alt="Phone" className="w-4 h-4 sm:w-5 sm:h-5 object-contain" loading="lazy" width={512} height={512} />
                                        </div>
                                        <div className="w-full">
                                            <h3 className="font-bold text-[9px] sm:text-xs text-[#EA580C] uppercase tracking-wider font-body leading-none mb-1 sm:mb-1.5 truncate">Call Us</h3>
                                            <p className="font-serif font-bold text-[10px] sm:text-sm md:text-base text-gray-900 tracking-wide w-full truncate">+91 6399999955</p>
                                        </div>
                                    </a>

                                    {/* WHATSAPP */}
                                    <a
                                        href="https://wa.me/918882527839"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex flex-col items-center justify-center text-center gap-1.5 sm:gap-2 p-2.5 sm:p-4 rounded-2xl bg-[#F0FDF4] border border-[#E8F5EE] hover:border-[#2D6A4F]/35 shadow-sm hover:shadow-md transition-all duration-300 group"
                                    >
                                        <div className="p-1.5 sm:p-2 rounded-xl bg-white/40 border border-white/60 flex items-center justify-center shadow-sm backdrop-blur-[2px] transition-all duration-300 group-hover:scale-110">
                                            <img src="/icons/chat.png" alt="Chat" className="w-4 h-4 sm:w-5 sm:h-5 object-contain" loading="lazy" width={512} height={512} />
                                        </div>
                                        <div className="w-full">
                                            <h3 className="font-bold text-[9px] sm:text-xs text-[#2D6A4F] uppercase tracking-wider font-body leading-none mb-1 sm:mb-1.5 truncate">WhatsApp</h3>
                                            <p className="font-serif font-bold text-[10px] sm:text-sm md:text-base text-gray-900 tracking-wide w-full truncate">+91 88825 27839</p>
                                        </div>
                                    </a>

                                    {/* EMAIL US */}
                                    <a
                                        href="mailto:contact@frostrek.com"
                                        className="col-span-2 flex flex-row sm:flex-col items-center justify-start sm:justify-center text-left sm:text-center gap-3 sm:gap-2 p-2.5 sm:p-4 rounded-2xl bg-[#F0F9FF] border border-[#E0F2FE] hover:border-[#0284C7]/35 shadow-sm hover:shadow-md transition-all duration-300 group"
                                    >
                                        <div className="p-1.5 sm:p-2 rounded-xl bg-white/40 border border-white/60 flex items-center justify-center shadow-sm backdrop-blur-[2px] transition-all duration-300 group-hover:scale-110 shrink-0">
                                            <img src="/icons/email.png" alt="Email" className="w-4 h-4 sm:w-5 sm:h-5 object-contain" loading="lazy" width={512} height={512} />
                                        </div>
                                        <div className="w-full min-w-0">
                                            <h3 className="font-bold text-[9px] sm:text-xs text-[#0284C7] uppercase tracking-wider font-body leading-none mb-0.5 sm:mb-1.5 truncate">Email Us</h3>
                                            <p className="font-serif font-bold text-[11px] sm:text-sm md:text-base text-gray-900 tracking-wide truncate">contact@frostrek.com</p>
                                        </div>
                                    </a>
                                </div>
                            </div>

                            {/* GLOBAL OFFICES Section */}
                            <div className="p-5 sm:p-8 rounded-3xl bg-white border border-[#2D6A4F]/10 shadow-xl shadow-gray-100/50">
                                <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-4">
                                    <h2 className="text-2xl font-serif font-semibold text-gray-900">
                                        Global Offices
                                    </h2>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        {
                                            title: 'India (HQ)',
                                            address: '4th Floor, Unit No. 455, JMD Empire, Sector 62, Gurugram',
                                            mapUrl: 'https://www.google.com/maps/search/?api=1&query=4th+Floor+Unit+No+455+JMD+Empire+Sector+62+Gurugram+India',
                                            isHQ: true,
                                            bgClass: 'bg-white border-[#BBF7D0] hover:border-[#2D6A4F]/35 hover:shadow-[0_15px_30px_rgba(45,106,79,0.04)]',
                                            accentText: 'text-[#2D6A4F]',
                                            arrowText: 'text-[#2D6A4F]',
                                            hqBadgeBg: 'bg-[#E8F5EE] text-[#2D6A4F] border-[#2D6A4F]/10'
                                        },
                                        {
                                            title: 'USA',
                                            address: '701 Tillery Street Unit 12-3227, Austin, Texas 78702, United States',
                                            isHQ: false,
                                            bgClass: 'bg-white border-[#BAE6FD] hover:border-[#0284C7]/35 hover:shadow-[0_15px_30px_rgba(2,132,199,0.04)]',
                                            accentText: 'text-[#0284C7]',
                                            arrowText: 'text-[#0284C7]'
                                        },
                                        {
                                            title: 'UK',
                                            address: '24–26 Arcadia Avenue, Fin009/8701, London, United Kingdom, N3 2JU',
                                            isHQ: false,
                                            bgClass: 'bg-white border-[#FECDD3] hover:border-[#E11D48]/35 hover:shadow-[0_15px_30px_rgba(225,29,72,0.04)]',
                                            accentText: 'text-[#E11D48]',
                                            arrowText: 'text-[#E11D48]'
                                        }
                                    ].map((office, i) => {
                                        const content = (
                                            <>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <h3 className={`font-serif font-bold text-base tracking-tight ${office.accentText} transition-colors`}>
                                                            {office.title}
                                                        </h3>
                                                        {office.isHQ && (
                                                            <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${office.hqBadgeBg} border`}>
                                                                HQ
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-xs text-slate-500 leading-relaxed">
                                                        {office.address}
                                                    </p>
                                                </div>
                                                {office.mapUrl && (
                                                    <div className={`opacity-0 group-hover:opacity-100 transition-all shrink-0 ${office.arrowText}`}>
                                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                    </div>
                                                )}
                                            </>
                                        );

                                        const className = `flex items-center gap-4 p-4 rounded-2xl border ${office.bgClass} transition-all duration-300 group`;

                                        return office.mapUrl ? (
                                            <a
                                                key={i}
                                                href={office.mapUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={className}
                                            >
                                                {content}
                                            </a>
                                        ) : (
                                            <div
                                                key={i}
                                                className={className}
                                            >
                                                {content}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side: Message Form */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <ContactFormCard
                            key={formContextKey}
                            isWebsiteDev={isWebsiteDev}
                            isAiConsulting={isAiConsulting}
                            serviceParam={serviceParam}
                            brief={brief}
                        />
                    </motion.div>

                </div>
            </div>
        </div>
    );
};

interface ContactFormCardProps {
    isWebsiteDev: boolean;
    isAiConsulting: boolean;
    serviceParam: string | null;
    brief?: WebsiteBriefState['websiteBrief'];
}

const ContactFormCard = ({
    isWebsiteDev,
    isAiConsulting,
    serviceParam,
    brief,
}: ContactFormCardProps) => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        company: '',
        jobTitle: '',
        workEmail: '',
        reachType: 'Sales Enquiry',
        projectDetails: '',
    });

    // SVC-01 3A optional fields (initialised from optional brief state if provided, always editable)
    const [websiteType, setWebsiteType] = useState(brief?.websiteType ?? '');
    const [existingWebsiteUrl, setExistingWebsiteUrl] = useState('');
    const [requiredFeatures, setRequiredFeatures] = useState(
        brief?.features && brief.features.length > 0 ? brief.features.join(', ') : ''
    );
    const [businessLocation, setBusinessLocation] = useState(brief?.location ?? '');
    const [preferredLaunchPeriod, setPreferredLaunchPeriod] = useState('');

    // SVC-05 2A optional selection (initially empty, optional)
    const [consultingOption, setConsultingOption] = useState('');

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState('');

    const validateForm = () => {
        if (!formData.firstName.trim()) {
            setError("First name is required");
            return false;
        }

        if (!formData.lastName.trim()) {
            setError("Last name is required");
            return false;
        }

        if (!formData.workEmail.trim()) {
            setError("Work email is required");
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.workEmail)) {
            setError("Please enter a valid email address");
            return false;
        }

        if (!formData.projectDetails.trim()) {
            setError("Project description is required");
            return false;
        }

        const wordCount = formData.projectDetails.trim().split(/\s+/).length;
        if (wordCount < 3) {
            setError("Please provide a bit more detail regarding your enquiry");
            return false;
        }

        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting) return;
        setError('');

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            const payload = {
                ...formData,
                ...(isWebsiteDev
                    ? {
                        serviceContext: serviceParam,
                        websiteType,
                        existingWebsiteUrl,
                        requiredFeatures,
                        businessLocation,
                        preferredLaunchPeriod,
                    }
                    : {}),
                ...(isAiConsulting
                    ? {
                        serviceContext: serviceParam,
                        consultingOption,
                    }
                    : {}),
            };

            const response = await fetch('/api/contact.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json();
            if (!response.ok || !data.success) {
                throw new Error(data.error || 'Failed to send message.');
            }

            setIsSuccess(true);

            // Push accurate generate_lead event to GTM
            trackEvent('generate_lead', {
                source: 'contact_page',
                reach_type: formData.reachType
            });
            setFormData({
                firstName: '',
                lastName: '',
                company: '',
                jobTitle: '',
                workEmail: '',
                reachType: 'Sales Enquiry',
                projectDetails: ''
            });
            setWebsiteType('');
            setExistingWebsiteUrl('');
            setRequiredFeatures('');
            setBusinessLocation('');
            setPreferredLaunchPeriod('');
            setConsultingOption('');
            setTimeout(() => setIsSuccess(false), 5000);
        } catch (err) {
            console.error('EmailJS Error:', err);
            setError('Failed to send message. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const formHeading = isWebsiteDev
        ? 'Discuss Your Website Development Project'
        : isAiConsulting
            ? 'Discuss Your AI Consulting Requirements'
            : 'Send Us a Message';

    const formSupportingText = isWebsiteDev
        ? 'Share your website goals, required features and existing website details so we can understand your project and discuss a suitable development approach.'
        : isAiConsulting
            ? 'Tell us which business process you want to improve, what systems you currently use and whether you need an AI roadmap, a pilot or implementation support.'
            : "Please fill in the form below and we'll connect shortly.";

    return (
                        <div className="p-5 sm:p-8 md:p-10 rounded-3xl border shadow-2xl bg-white border-[#2D6A4F]/10 shadow-[#2D6A4F]/5">

                            {!isSuccess ? (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="border-b border-gray-100 pb-4">
                                        <h2 className="text-2xl font-serif font-semibold text-gray-900">{formHeading}</h2>
                                        <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">{formSupportingText}</p>
                                    </div>

                                    {/* Name Row */}
                                    <div className="grid grid-cols-2 gap-4 sm:gap-5">
                                        <InputGroup
                                            label="First name*"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            placeholder="John"
                                        />
                                        <InputGroup
                                            label="Last name*"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            placeholder="Doe"
                                        />
                                    </div>

                                    {/* Company Details Row */}
                                    <div className="grid grid-cols-2 gap-4 sm:gap-5">
                                        <InputGroup
                                            label="Company name"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleChange}
                                            placeholder="Acme Corp"
                                            required={false}
                                        />
                                        <InputGroup
                                            label="Job title"
                                            name="jobTitle"
                                            value={formData.jobTitle}
                                            onChange={handleChange}
                                            placeholder="Director of Operations"
                                            required={false}
                                        />
                                    </div>

                                    {/* Work Email */}
                                    <InputGroup
                                        label="Work email*"
                                        name="workEmail"
                                        type="email"
                                        value={formData.workEmail}
                                        onChange={handleChange}
                                        placeholder="john.doe@company.com"
                                    />

                                    {/* Enquiry Reach Selection */}
                                    <div className="space-y-3">
                                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 font-body">
                                            Who are you trying to reach?<span className="text-red-500">*</span>
                                        </label>

                                        <div className="grid grid-cols-2 gap-3.5">
                                            {[
                                                { label: "Sales Enquiry", activeClass: "bg-[#F0F9FF]/50 border-[#0284C7] shadow-sm", defaultBorder: "border-[#0284C7]/15", hoverClass: "hover:border-[#0284C7]/35 hover:bg-[#F0F9FF]/10", dotClass: "border-[#0284C7]", innerDotClass: "bg-[#0284C7]" },
                                                { label: "Project Enquiry", activeClass: "bg-[#F0FDF4]/50 border-[#2D6A4F] shadow-sm", defaultBorder: "border-[#2D6A4F]/15", hoverClass: "hover:border-[#2D6A4F]/35 hover:bg-[#F0FDF4]/10", dotClass: "border-[#2D6A4F]", innerDotClass: "bg-[#2D6A4F]" },
                                                { label: "Partnerships", activeClass: "bg-[#FFF7ED]/50 border-[#EA580C] shadow-sm", defaultBorder: "border-[#EA580C]/15", hoverClass: "hover:border-[#EA580C]/35 hover:bg-[#FFF7ED]/10", dotClass: "border-[#EA580C]", innerDotClass: "bg-[#EA580C]" },
                                                { label: "Support", activeClass: "bg-[#FFF5F5]/50 border-[#E11D48] shadow-sm", defaultBorder: "border-[#E11D48]/15", hoverClass: "hover:border-[#E11D48]/35 hover:bg-[#FFF5F5]/10", dotClass: "border-[#E11D48]", innerDotClass: "bg-[#E11D48]" },
                                                { label: "Careers", activeClass: "bg-[#F5F3FF]/50 border-[#6366F1] shadow-sm", defaultBorder: "border-[#6366F1]/15", hoverClass: "hover:border-[#6366F1]/35 hover:bg-[#F5F3FF]/10", dotClass: "border-[#6366F1]", innerDotClass: "bg-[#6366F1]" },
                                                { label: "Other", activeClass: "bg-[#F0FDFA]/50 border-[#0D9488] shadow-sm", defaultBorder: "border-[#0D9488]/15", hoverClass: "hover:border-[#0D9488]/35 hover:bg-[#F0FDFA]/10", dotClass: "border-[#0D9488]", innerDotClass: "bg-[#0D9488]" }
                                            ].map((option) => {
                                                const isSelected = formData.reachType === option.label;
                                                return (
                                                    <label
                                                        key={option.label}
                                                        className={`
                                                            flex items-center gap-2 sm:gap-3 p-3 sm:p-3.5 rounded-2xl border-2 cursor-pointer transition-all duration-300
                                                            ${isSelected
                                                                ? option.activeClass
                                                                : `bg-[#FAFCFB] ${option.defaultBorder} ${option.hoverClass}`}
                                                        `}
                                                    >
                                                        <input
                                                            type="radio"
                                                            name="reachType"
                                                            value={option.label}
                                                            checked={isSelected}
                                                            onChange={handleChange}
                                                            className="sr-only"
                                                        />
                                                        <div className={`
                                                            w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors
                                                            ${isSelected ? option.dotClass : 'border-slate-300'}
                                                        `}>
                                                            {isSelected && <div className={`w-1.5 h-1.5 rounded-full ${option.innerDotClass}`} />}
                                                        </div>
                                                        <span className={`text-xs font-semibold ${isSelected ? 'text-gray-950 font-bold' : 'text-slate-600'}`}>
                                                            {option.label}
                                                        </span>
                                                    </label>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* SVC-01 3A Optional Website Development Fields (above projectDetails) */}
                                    {isWebsiteDev && (
                                        <div className="rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/70 p-4 sm:p-5 space-y-4">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <span className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                                                    Optional website project details
                                                </span>
                                                {brief?.existingWebsite && (
                                                    <span className="text-[11px] font-medium text-[#1B4332]">
                                                        Existing website: {brief.existingWebsite}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                                <InputGroup
                                                    label="Website Type"
                                                    name="websiteType"
                                                    value={websiteType}
                                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setWebsiteType(e.target.value)}
                                                    placeholder="e.g. B2B Ordering Portal"
                                                    required={false}
                                                />
                                                <InputGroup
                                                    label="Existing Website URL"
                                                    name="existingWebsiteUrl"
                                                    value={existingWebsiteUrl}
                                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setExistingWebsiteUrl(e.target.value)}
                                                    placeholder={brief?.existingWebsite === 'No' ? 'No existing website (optional)' : 'https://example.com'}
                                                    required={false}
                                                />
                                                <InputGroup
                                                    label="Business Location"
                                                    name="businessLocation"
                                                    value={businessLocation}
                                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBusinessLocation(e.target.value)}
                                                    placeholder="e.g. Gurgaon"
                                                    required={false}
                                                />
                                                <InputGroup
                                                    label="Preferred Launch Period"
                                                    name="preferredLaunchPeriod"
                                                    value={preferredLaunchPeriod}
                                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPreferredLaunchPeriod(e.target.value)}
                                                    placeholder="e.g. Next 2 months"
                                                    required={false}
                                                />
                                            </div>
                                            <InputGroup
                                                label="Required Features"
                                                name="requiredFeatures"
                                                value={requiredFeatures}
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRequiredFeatures(e.target.value)}
                                                placeholder="e.g. Product Catalogue, Online Payments, CRM Integration"
                                                required={false}
                                            />
                                        </div>
                                    )}

                                    {/* SVC-05 2A Optional AI Consulting Selection (above projectDetails) */}
                                    {isAiConsulting && (
                                        <div className="rounded-2xl border border-[#C8E6DA] bg-[#F4FAF7]/70 p-4 sm:p-5 space-y-3">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <span className="text-xs font-bold uppercase tracking-wider text-[#2D6A4F]">
                                                    AI consulting focus (optional)
                                                </span>
                                                {consultingOption && (
                                                    <button
                                                        type="button"
                                                        onClick={() => setConsultingOption('')}
                                                        className="text-[11px] font-semibold text-[#2D6A4F] underline hover:text-[#1B4332]"
                                                    >
                                                        Clear selection
                                                    </button>
                                                )}
                                            </div>
                                            <div className="flex flex-wrap gap-2" role="group" aria-label="AI consulting focus options">
                                                {CONSULTING_SERVICE_OPTIONS.map((opt) => {
                                                    const selected = consultingOption === opt;
                                                    return (
                                                        <button
                                                            key={opt}
                                                            type="button"
                                                            aria-pressed={selected}
                                                            onClick={() => setConsultingOption((prev) => (prev === opt ? '' : opt))}
                                                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                                                                selected
                                                                    ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]'
                                                                    : 'bg-white text-gray-700 border-gray-200 hover:border-[#2D6A4F]/50'
                                                            }`}
                                                        >
                                                            {opt}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}

                                    {/* Message Textarea */}
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 font-body">
                                            Please provide details regarding your enquiry.<span className="text-red-500">*</span>
                                        </label>
                                        <textarea
                                            name="projectDetails"
                                            value={formData.projectDetails}
                                            onChange={handleChange}
                                            rows={4}
                                            required
                                            placeholder="Tell us a bit more about what you're looking for..."
                                            className="w-full px-4 py-3.5 rounded-2xl outline-none border transition-all duration-300 resize-none text-sm bg-white border-gray-200 focus:border-[#2D6A4F] focus:ring-4 focus:ring-[#E8F5EE]/50 text-gray-900 placeholder-slate-400"
                                        />
                                    </div>

                                    {/* Privacy Agreement Text */}
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        By submitting this form, your information will be processed securely and in strict accordance with our{' '}
                                        <Link to="/privacy-policy" className="underline hover:text-[#2D6A4F] text-slate-500 font-medium transition-colors">
                                            Privacy Policy
                                        </Link>.
                                    </p>

                                    {/* Error Display */}
                                    {error && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-semibold"
                                        >
                                            {error}
                                        </motion.div>
                                    )}

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="group w-full py-4 rounded-2xl font-medium text-sm text-white shadow-lg shadow-[#2D6A4F]/10 bg-[#2D6A4F] hover:bg-[#1B4332] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                                    >
                                        <FlipText>
                                            {isSubmitting ? (
                                                <>
                                                    <Loader2 className="w-4 h-4 animate-spin" /> Sending Message...
                                                </>
                                            ) : (
                                                <>
                                                    Send Message <Send className="w-4 h-4" />
                                                </>
                                            )}
                                        </FlipText>
                                    </button>

                                </form>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="py-16 flex flex-col items-center text-center"
                                >
                                    <div className="w-20 h-20 rounded-full bg-[#E8F5EE] border border-[#2D6A4F]/20 flex items-center justify-center mb-6">
                                        <Check className="w-9 h-9 text-[#2D6A4F]" />
                                    </div>
                                    <h2 className="text-2xl font-serif font-bold text-gray-900">Message Sent!</h2>
                                    <p className="text-slate-500 text-sm max-w-xs mt-2.5">
                                        Thanks for reaching out! We have received your inquiry and will get back to you within 24 hours.
                                    </p>
                                    <button
                                        onClick={() => setIsSuccess(false)}
                                        className="mt-8 px-6 py-2.5 rounded-xl text-xs font-bold bg-[#E8F5EE] border border-[#2D6A4F]/15 text-[#2D6A4F] hover:bg-[#2D6A4F] hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
                                    >
                                        Send another message <ArrowRight className="w-3.5 h-3.5" />
                                    </button>
                                </motion.div>
                            )}
                        </div>
    );
};

const InputGroup = ({
    label,
    name,
    type = "text",
    value,
    onChange,
    placeholder,
    required = true
}: any) => (
    <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 font-body">
            {typeof label === 'string' && label.endsWith('*') ? (
                <>
                    {label.slice(0, -1)}<span className="text-red-500">*</span>
                </>
            ) : (
                label
            )}
        </label>
        <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            placeholder={placeholder}
            className="w-full px-4 py-3.5 rounded-2xl outline-none border transition-all duration-300 text-sm bg-white border-gray-200 focus:border-[#2D6A4F] focus:ring-4 focus:ring-[#E8F5EE]/50 text-gray-900 placeholder-slate-400 font-medium"
        />
    </div>
);

export default ContactPage;