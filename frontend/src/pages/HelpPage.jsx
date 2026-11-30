import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Send,
  Headphones,
  Wrench,
  Code2,
  Users,
  Bug,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  LifeBuoy,
  Clock,
  Sparkles,
  ArrowRight,
  MessageSquare,
  HelpCircle,
  Zap,
  Activity,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { sendContactEmail } from '../utils/emailService';

// Custom Intersection Observer Hook for smooth scroll reveal
function useScrollReveal(options = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (domRef.current) {
          observer.unobserve(domRef.current);
        }
      }
    }, options);

    const currentTarget = domRef.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, []);

  return [domRef, isVisible];
}

// Reusable Animated Container Component
function Reveal({ children, delay = 0, direction = 'up', style = {}, className = '' }) {
  const [ref, isVisible] = useScrollReveal();

  const getTransform = () => {
    if (isVisible) return 'translate3d(0, 0, 0) scale(1)';
    switch (direction) {
      case 'up': return 'translate3d(0, 36px, 0)';
      case 'down': return 'translate3d(0, -36px, 0)';
      case 'left': return 'translate3d(36px, 0, 0)';
      case 'right': return 'translate3d(-36px, 0, 0)';
      case 'scale': return 'scale(0.92) translate3d(0, 20px, 0)';
      default: return 'translate3d(0, 30px, 0)';
    }
  };

  return (
    <div
      ref={ref}
      className={`reveal-box ${isVisible ? 'revealed' : ''} ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: getTransform(),
        transition: `opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.75s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: 'opacity, transform',
        ...style
      }}
    >
      {children}
    </div>
  );
}

export default function HelpPage({ onOpenExpertModal }) {
  const [heroMounted, setHeroMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('advisor'); // 'advisor' | 'developments' | 'partner' | 'bug'
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isFormHighlighted, setIsFormHighlighted] = useState(false);

  const formRef = useRef(null);
  const highlightTimerRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHeroMounted(true);
    }, 60);
    return () => {
      clearTimeout(timer);
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
    };
  }, []);

  const handleCardSelect = (cardId) => {
    setActiveTab(cardId);
    setIsFormHighlighted(true);
    if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
    highlightTimerRef.current = setTimeout(() => {
      setIsFormHighlighted(false);
    }, 900);

    setTimeout(() => {
      if (formRef.current) {
        formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const handleScrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      const el = document.getElementById('inquiry-form-section') || document.getElementById('contact-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name) {
      setErrorMessage('Please enter your name.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setErrorMessage('Please enter a valid work email address.');
      return;
    }
    if (!message) {
      setErrorMessage('Please enter your message details.');
      return;
    }

    setSubmitting(true);

    const tabTitles = {
      advisor: 'Schedule Consultation with an Advisor',
      developments: 'Request Custom Features & Development',
      partner: 'Inquire About Partner Network',
      bug: 'Submit a Priority Support Ticket'
    };
    const title = formData.subject.trim() || tabTitles[activeTab] || 'Website Support Inquiry';
    const time = new Date().toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    const res = await sendContactEmail({
      name,
      email,
      title,
      subject: title,
      time,
      phone: formData.phone.trim(),
      message,
      activeTab
    });

    setSubmitting(false);

    if (res.success) {
      setSubmitted(true);
      setErrorMessage('');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } else {
      setErrorMessage(res.error || 'Failed to dispatch inquiry. Please try again.');
    }
  };

  const contactCards = [
    {
      id: 'advisor',
      title: 'Meet an advisor',
      desc: 'Schedule a friendly walkthrough with a senior product specialist.',
      icon: Users,
      badge: 'Consultation',
      theme: {
        color: '#F45D5D',
        textColor: 'text-[#F45D5D]',
        borderColor: 'border-[#F45D5D]',
        bgSoft: 'bg-rose-50',
        borderSoft: 'border-rose-200/80',
        hoverBorder: 'hover:border-rose-300',
        shadow: 'shadow-rose-100/60',
        activeBg: 'bg-[#F45D5D]',
        topBar: 'border-t-[#F45D5D]',
        focusRing: 'focus:border-[#F45D5D] focus:ring-rose-500/10'
      }
    },
    {
      id: 'developments',
      title: 'Request custom features',
      desc: 'Request custom workflows, machine connections, or new ERP modules.',
      icon: Code2,
      badge: 'Custom Solutions',
      theme: {
        color: '#3B82F6',
        textColor: 'text-blue-600',
        borderColor: 'border-blue-500',
        bgSoft: 'bg-blue-50',
        borderSoft: 'border-blue-200/80',
        hoverBorder: 'hover:border-blue-300',
        shadow: 'shadow-blue-100/60',
        activeBg: 'bg-blue-500',
        topBar: 'border-t-blue-500',
        focusRing: 'focus:border-blue-500 focus:ring-blue-500/10'
      }
    },
    {
      id: 'partner',
      title: 'Become a partner',
      desc: 'Join the G-Mark business, agritech, or industrial automation partner network.',
      icon: Sparkles,
      badge: 'Partnership',
      theme: {
        color: '#10B981',
        textColor: 'text-emerald-600',
        borderColor: 'border-emerald-500',
        bgSoft: 'bg-emerald-50',
        borderSoft: 'border-emerald-200/80',
        hoverBorder: 'hover:border-emerald-300',
        shadow: 'shadow-emerald-100/60',
        activeBg: 'bg-emerald-500',
        topBar: 'border-t-emerald-500',
        focusRing: 'focus:border-emerald-500 focus:ring-emerald-500/10'
      }
    },
    {
      id: 'bug',
      title: 'Report an issue',
      desc: 'Submit a support ticket for quick troubleshooting and technical help.',
      icon: Bug,
      badge: 'Priority Support',
      theme: {
        color: '#F59E0B',
        textColor: 'text-amber-600',
        borderColor: 'border-amber-500',
        bgSoft: 'bg-amber-50',
        borderSoft: 'border-amber-200/80',
        hoverBorder: 'hover:border-amber-300',
        shadow: 'shadow-amber-100/60',
        activeBg: 'bg-amber-500',
        topBar: 'border-t-amber-500',
        focusRing: 'focus:border-amber-500 focus:ring-amber-500/10'
      }
    }
  ];

  const currentTheme = contactCards.find(c => c.id === activeTab)?.theme || contactCards[0].theme;

  const supportPills = [
    {
      label: '< 15 Mins',
      sub: 'Fast Response Time',
      icon: Clock,
      color: 'text-[#F45D5D]',
      bg: 'bg-rose-50',
      border: 'border-rose-100'
    },
    {
      label: '24/7 Support',
      sub: 'Always-On Help Desk',
      icon: Activity,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-100'
    },
    {
      label: 'Dedicated',
      sub: 'Product Specialists',
      icon: LifeBuoy,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      border: 'border-blue-100'
    },
    {
      label: 'Direct Desk',
      sub: 'Pune Support Center',
      icon: Zap,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      border: 'border-amber-100'
    }
  ];

  return (
    <div
      className="w-full max-w-full flex flex-col bg-white text-slate-900 overflow-x-clip"
      style={{
        backgroundColor: '#FFFFFF',
        minHeight: '100vh',
        paddingTop: '5rem',
        paddingBottom: '4rem',
        overflowX: 'clip',
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
    >

      {/* ========================================================================= */}
      {/* 1. HERO HEADER WITH SMOOTH ENTRANCE MOTION */}
      {/* ========================================================================= */}
      <section style={{ textAlign: 'center', padding: '2.5rem 1.5rem 2.75rem', maxWidth: '900px', margin: '0 auto', position: 'relative' }}>

        {/* Soft multi-tone ambient radial glow */}
        <div
          style={{
            position: 'absolute',
            top: '-25%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '850px',
            height: '420px',
            background: 'radial-gradient(ellipse 80% 60% at 50% 10%, rgba(254, 205, 211, 0.45) 0%, rgba(254, 243, 199, 0.3) 45%, rgba(255, 255, 255, 0) 75%)',
            pointerEvents: 'none',
            zIndex: 0
          }}
          aria-hidden="true"
        />

        {/* Headline with pure-CSS SVG brush underline */}
        <h1
          style={{
            fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            fontSize: 'clamp(2.35rem, 4.8vw, 3.85rem)',
            fontWeight: 800,
            letterSpacing: '-0.025em',
            color: '#1E293B',
            lineHeight: 1.16,
            marginBottom: '1.25rem',
            opacity: heroMounted ? 1 : 0,
            transform: heroMounted ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.75s ease-out 0.25s, transform 0.75s cubic-bezier(0.16, 1, 0.3, 1) 0.25s',
            position: 'relative',
            zIndex: 1
          }}
        >
          <span>How can we </span>
          <span className="relative inline-block text-[#FC787D]">
            <span>help you?</span>
            {/* Hand-drawn pure-CSS stroke animated curved underline */}
            <svg
              className="absolute -bottom-2 sm:-bottom-2.5 left-0 w-full h-3 sm:h-3.5 overflow-visible pointer-events-none z-0"
              viewBox="0 0 220 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 4 12 C 55 3, 140 2, 216 10 C 150 14, 80 16, 25 15"
                stroke="#F45D5D"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-svg-draw opacity-90"
              />
            </svg>
          </span>
        </h1>

        <p
          style={{
            fontSize: 'clamp(0.95rem, 1.8vw, 1.15rem)',
            lineHeight: '1.7',
            color: '#4B5563',
            maxWidth: '720px',
            margin: '0 auto 1.85rem',
            opacity: heroMounted ? 1 : 0,
            transform: heroMounted ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.8s ease-out 0.35s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.35s',
            position: 'relative',
            zIndex: 1,
            fontFamily: "'Plus Jakarta Sans', sans-serif"
          }}
        >
          Get fast answers, request custom features, or connect directly with our product and support specialists.
        </p>

        {/* Search Bar + Ask a Human CTA */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.85rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            opacity: heroMounted ? 1 : 0,
            transform: heroMounted ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.97)',
            transition: 'opacity 0.85s ease-out 0.45s, transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.45s',
            position: 'relative',
            zIndex: 1
          }}
        >
          <div
            className="help-search-input-box"
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#FFFFFF',
              border: '1.5px solid #CBD5E1',
              borderRadius: '12px',
              padding: '0.75rem 1.25rem',
              width: '100%',
              maxWidth: '480px',
              boxShadow: '0 2px 10px rgba(15, 23, 42, 0.04)',
              transition: 'all 0.25s ease'
            }}
          >
            <Search size={18} style={{ color: '#64748B', marginRight: '10px', flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Ask G-Mark AI or search guides..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                border: 'none',
                outline: 'none',
                width: '100%',
                fontSize: '0.92rem',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                color: '#1E293B',
                backgroundColor: 'transparent'
              }}
            />
            <button
              type="button"
              style={{
                background: 'rgba(252, 120, 125, 0.08)',
                border: 'none',
                color: '#FC787D',
                cursor: 'pointer',
                padding: '7px 11px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background-color 0.2s ease'
              }}
              aria-label="Search"
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(252, 120, 125, 0.16)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(252, 120, 125, 0.08)'}
            >
              <Send size={15} />
            </button>
          </div>

          <span style={{ fontSize: '0.92rem', color: '#64748B', fontWeight: '600', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>or</span>

          <button
            onClick={handleScrollToForm}
            className="group inline-flex items-center justify-center gap-2 text-white font-bold transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] select-none text-center"
            style={{
              backgroundColor: '#FC787D',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              padding: '0.8rem 1.75rem',
              borderRadius: '12px',
              fontSize: '0.95rem',
              border: 'none',
              boxShadow: '0 2px 6px rgba(252, 120, 125, 0.25)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E86368'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#FC787D'}
          >
            <span>Ask a Human</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>

        {/* Support Highlights Ribbon (4 Color-Coded Badges) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '0.85rem',
            maxWidth: '820px',
            margin: '2rem auto 0',
            opacity: heroMounted ? 1 : 0,
            transform: heroMounted ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.85s ease-out 0.55s, transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.55s',
            position: 'relative',
            zIndex: 1
          }}
        >
          {supportPills.map((pill, idx) => {
            const IconC = pill.icon;
            return (
              <div
                key={idx}
                className="support-pill bg-white border border-slate-200/80 rounded-2xl p-3 sm:p-3.5 flex items-center gap-3 justify-center shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-default select-none"
              >
                <div className={`w-9 h-9 rounded-xl ${pill.bg} ${pill.color} border ${pill.border} flex items-center justify-center shrink-0`}>
                  <IconC size={18} />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '0.86rem', fontWeight: '800', color: '#1E293B', lineHeight: 1.15, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {pill.label}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#64748B', fontFamily: "'Plus Jakarta Sans', sans-serif", marginTop: '2px' }}>
                    {pill.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </section>

      {/* ========================================================================= */}
      {/* 2. ACTION TILES & EMERGENCY LINES WITH SCROLL REVEAL */}
      {/* ========================================================================= */}
      <section
        id="contact-section"
        style={{
          backgroundColor: '#F8FAFC',
          borderTop: '1px solid #E2E8F0',
          borderBottom: '1px solid #E2E8F0',
          padding: '2.5rem 0 3.5rem'
        }}
      >
        <div className="container-enterprise">

          <Reveal direction="up" delay={0}>
            <div style={{ marginBottom: '1.75rem' }}>

              <h2 style={{
                fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(1.85rem, 3.2vw, 2.45rem)',
                fontWeight: 800,
                color: '#1E293B',
                letterSpacing: '-0.025em',
                lineHeight: 1.2,
                marginTop: '4px',
                marginBottom: '0.4rem'
              }}>
                <span>Contact Us &amp; </span>
                <span style={{ color: '#FC787D' }}>Inquiries</span>
              </h2>
              <p style={{
                fontSize: 'clamp(0.88rem, 1.5vw, 1rem)',
                color: '#4B5563',
                lineHeight: '1.6',
                maxWidth: '650px',
                marginBottom: '0',
                fontFamily: "'Plus Jakarta Sans', sans-serif"
              }}>
                Choose a topic below to connect with the right team or schedule a walkthrough.
              </p>
            </div>
          </Reveal>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '1.75rem',
              alignItems: 'start'
            }}
            className="help-layout-grid"
          >
            {/* Left: 4 Multi-Color Inquiry Action Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }} className="help-action-cards">
              {contactCards.map((card, i) => {
                const isSelected = activeTab === card.id;
                const IconComp = card.icon;
                return (
                  <Reveal key={card.id} direction="up" delay={i * 100}>
                    <div
                      onClick={() => handleCardSelect(card.id)}
                      className={`help-select-card group/card flex flex-col justify-between h-full p-5 sm:p-6 rounded-2xl cursor-pointer transition-all duration-200 bg-white border-2 hover:-translate-y-1 hover:shadow-md select-none ${isSelected
                        ? `${card.theme.borderColor} shadow-lg ${card.theme.shadow}`
                        : `border-slate-200/80 ${card.theme.hoverBorder}`
                        }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div
                            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 ${isSelected
                              ? `${card.theme.activeBg} text-white shadow-sm`
                              : `${card.theme.bgSoft} ${card.theme.textColor} group-hover/card:scale-105`
                              }`}
                          >
                            <IconComp size={22} />
                          </div>

                          <span
                            className={`text-xs font-bold px-2.5 py-1 rounded-full border transition-colors ${isSelected
                              ? `${card.theme.bgSoft} ${card.theme.textColor} ${card.theme.borderSoft}`
                              : `${card.theme.bgSoft}/70 ${card.theme.textColor} border-slate-200/70`
                              }`}
                          >
                            {card.badge}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight mb-1.5 font-sans">
                          {card.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-sans">
                          {card.desc}
                        </p>
                      </div>

                      <div className={`mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold font-sans transition-colors ${isSelected ? card.theme.textColor : 'text-slate-400 group-hover/card:text-slate-700'
                        }`}>
                        <span>{isSelected ? 'Active Selection ✓' : 'Select category'}</span>
                        <ArrowRight size={14} className={`transition-transform duration-200 ${isSelected ? 'translate-x-0' : 'group-hover/card:translate-x-1'}`} />
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* Right: Emergency Lines Box with Top Accent Strip */}
            <Reveal direction="scale" delay={150}>
              <div
                className="emergency-lines-box bg-white rounded-3xl border border-slate-200/80 border-t-4 border-t-emerald-500 p-6 sm:p-7 shadow-lg shadow-slate-200/40 relative font-sans"
              >
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                  <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center shadow-2xs">
                      <Headphones size={20} />
                    </div>
                    <span>Support &amp; Emergency Lines</span>
                  </h3>
                </div>

                <div className="space-y-3 mb-6 pb-5 border-b border-slate-100">

                  <div className="flex justify-between items-center text-sm p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                    <span className="text-slate-500 font-medium">Direct Helpline</span>
                    <a href="tel:+919657363967" className="text-[#F45D5D] hover:text-[#E86368] font-bold text-sm no-underline hover:underline transition-colors">
                      +91 9657363967
                    </a>
                  </div>

                  <div className="flex justify-between items-center text-sm p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                    <span className="text-slate-500 font-medium">Technical Desk</span>
                    <a href="mailto:gmarksoftware@gmail.com" className="text-[#F45D5D] hover:text-[#E86368] font-bold text-sm no-underline hover:underline transition-colors">
                      gmarksoftware@gmail.com
                    </a>
                  </div>

                  <div className="flex justify-between items-center text-sm p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                    <span className="text-slate-500 font-medium">Operating Hours</span>
                    <span className="text-slate-800 font-semibold">Mon – Sat (9am – 7pm IST)</span>
                  </div>

                  <div className="flex justify-between items-center text-sm p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                    <span className="text-slate-500 font-medium">Priority Support</span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Available 24/7
                    </span>
                  </div>

                </div>

                <div className="flex items-start gap-3 text-xs sm:text-[13px] text-slate-600 bg-slate-50/80 p-3.5 rounded-2xl border border-slate-200/70">
                  <MapPin size={18} className="text-[#F45D5D] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block font-bold">G Mark Software Private Limited</strong>
                    <div className="text-slate-500 mt-0.5">Moshi, Pune, Maharashtra, India - 412105</div>
                  </div>
                </div>

              </div>
            </Reveal>

          </div>

          {/* Direct Ticket / Message Submission Form with Dynamic Accent */}
          <Reveal direction="up" delay={200}>
            <div
              ref={formRef}
              id="inquiry-form-section"
              className={`scroll-mt-28 sm:scroll-mt-32 mt-10 bg-white rounded-3xl border border-slate-200/80 border-t-4 ${currentTheme.topBar} p-6 sm:p-8 lg:p-10 shadow-xl shadow-slate-200/50 transition-all duration-300 font-sans ${isFormHighlighted ? 'ring-4 ring-offset-2 ring-offset-white' : ''
                }`}
              style={{
                boxShadow: isFormHighlighted
                  ? `0 0 0 4px ${currentTheme.color}35, 0 20px 40px -10px rgba(15, 23, 42, 0.12)`
                  : undefined
              }}
            >
              <div className="mb-6">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-sans">
                  <span>
                    {activeTab === 'advisor' && 'Schedule Consultation with an '}
                    {activeTab === 'developments' && 'Request Custom Features & '}
                    {activeTab === 'partner' && 'Inquire About Partner '}
                    {activeTab === 'bug' && 'Submit a Priority Support '}
                  </span>
                  <span style={{ color: currentTheme.color }}>
                    {activeTab === 'advisor' && 'Advisor'}
                    {activeTab === 'developments' && 'Development'}
                    {activeTab === 'partner' && 'Network'}
                    {activeTab === 'bug' && 'Ticket'}
                  </span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 font-sans">
                  <strong className="text-slate-700 font-semibold">Simple, efficient, yet fully integrated.</strong>{' '}
                  Connect directly with our engineering specialists.
                </p>
              </div>

              {submitted ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem', animation: 'fadeInUp 0.5s ease-out' }}>
                  <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'rgba(252, 120, 125, 0.12)', color: '#FC787D', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', boxShadow: '0 6px 18px rgba(252, 120, 125, 0.2)' }}>
                    <CheckCircle2 size={36} />
                  </div>
                  <h4 style={{ fontSize: '1.45rem', fontWeight: '800', color: '#1E293B', marginBottom: '0.5rem', fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '-0.02em' }}>
                    <span>Inquiry Dispatched </span>
                    <span style={{ color: currentTheme.color }}>Successfully!</span>
                  </h4>
                  <p style={{ color: '#4B5563', maxWidth: '460px', margin: '0 auto', lineHeight: '1.6', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    A G-Mark systems specialist will review your ticket and connect with you within 2-4 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {errorMessage && (
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-2.5 font-sans">
                      <AlertCircle size={18} className="text-rose-600 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5 font-sans">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Anand Sharma"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-sans text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 transition-all duration-200 ${currentTheme.focusRing}`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5 font-sans">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="anand@company.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-sans text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 transition-all duration-200 ${currentTheme.focusRing}`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5 font-sans">
                        Contact Number
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-sans text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 transition-all duration-200 ${currentTheme.focusRing}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5 font-sans">
                      Subject / Project Reference
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 4M CMMS Implementation or GramUnnati Mandi Integration"
                      value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-sans text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 transition-all duration-200 ${currentTheme.focusRing}`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-1.5 font-sans">
                      Message Details *
                    </label>
                    <textarea
                      rows="4"
                      required
                      placeholder="Describe your inquiry, technical objectives, or issue description..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-sans text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 transition-all duration-200 resize-y ${currentTheme.focusRing}`}
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2 flex-wrap gap-4">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600">
                      <ShieldCheck size={18} className="text-emerald-500 shrink-0" />
                      <span>100% Confidential • Guaranteed response within 24 hours</span>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex items-center justify-center gap-2 text-white font-bold transition-all duration-200 cursor-pointer shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] select-none rounded-xl px-8 py-3.5 text-sm sm:text-base disabled:opacity-75 disabled:cursor-not-allowed"
                      style={{
                        backgroundColor: currentTheme.color,
                        boxShadow: `0 4px 14px ${currentTheme.color}35`
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.filter = 'brightness(0.92)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.filter = 'none';
                      }}
                    >
                      {submitting ? (
                        <>
                          <span>Sending Ticket...</span>
                          <Loader2 size={18} className="animate-spin" />
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}

            </div>
          </Reveal>

        </div>
      </section>

      {/* COMPONENT ANIMATIONS & STYLES */}
      <style>{`
        .help-search-input-box:focus-within {
          border-color: #FC787D !important;
          box-shadow: 0 0 0 3px rgba(252, 120, 125, 0.12), 0 4px 16px rgba(252, 120, 125, 0.08) !important;
        }

        @media (min-width: 992px) {
          .help-layout-grid {
            grid-template-columns: 1.25fr 1fr !important;
          }
        }
        @media (max-width: 640px) {
          .help-action-cards {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

    </div>
  );
}
