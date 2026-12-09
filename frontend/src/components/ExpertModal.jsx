import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, Building2, Mail, Phone, ArrowRight, Clock, Loader2, AlertCircle } from 'lucide-react';
import { sendContactEmail } from '../utils/emailService';

export default function ExpertModal({
  isOpen,
  onClose,
  mode = '',
  initialName = '',
  initialWorkEmail = '',
  initialCompany = '',
  initialSolutionArea = 'Smart Maintenance Management',
  initialMessage = '',
}) {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    name: initialName || '',
    workEmail: initialWorkEmail || '',
    phone: '',
    company: initialCompany || '',
    solutionArea: initialSolutionArea || 'SynkroBoard',
    inquiryTopic: 'General Product Inquiry',
    industry: 'Manufacturing & Engineering',
    message: initialMessage || ''
  });

  const isConsultationMode = mode === 'consultation';
  const isDemoMode = mode === 'demo' || (!isConsultationMode && Boolean(
    initialSolutionArea && initialSolutionArea.toLowerCase().includes('demo')
  ));

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setErrorMessage('');
      const cleanSol = (initialSolutionArea || 'SynkroBoard').replace(/\s*-\s*Demo Request$/i, '');
      setFormData({
        name: initialName || '',
        workEmail: initialWorkEmail || '',
        phone: '',
        company: initialCompany || '',
        solutionArea: cleanSol,
        inquiryTopic: 'General Product Inquiry',
        industry: 'Manufacturing & Engineering',
        message: initialMessage || (isDemoMode ? `Requesting a live demo of ${cleanSol}.` : ''),
      });
    }
  }, [isOpen, mode, initialName, initialWorkEmail, initialCompany, initialSolutionArea, initialMessage, isDemoMode]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    const name = formData.name.trim();
    const workEmail = formData.workEmail.trim();
    const phone = formData.phone.trim();
    const message = formData.message.trim();

    if (!name) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (isConsultationMode && !phone) {
      setErrorMessage('Please enter your phone or WhatsApp number.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!workEmail || !emailRegex.test(workEmail)) {
      setErrorMessage('Please enter a valid work email address.');
      return;
    }
    if (!isConsultationMode && !message) {
      setErrorMessage('Please enter your consultation requirements.');
      return;
    }

    setIsSubmitting(true);

    const targetSol = isConsultationMode
      ? formData.industry
      : isDemoMode
        ? formData.solutionArea
        : formData.inquiryTopic;
    const title = isConsultationMode
      ? `[Free Consultation] ${formData.industry}`
      : isDemoMode
        ? `[Schedule Demo] ${targetSol}`
        : `General Inquiry: ${targetSol}`;
    const compiledMessage = isConsultationMode
      ? `Industry / Business Sector: ${formData.industry}\n\nRequirement Notes:\n${message || 'Requested a free business consultation.'}`
      : message;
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
      email: workEmail,
      workEmail,
      mobile: (isConsultationMode || !isDemoMode) ? phone : undefined,
      title,
      subject: title,
      time,
      company: (isDemoMode || isConsultationMode) ? formData.company.trim() : '',
      solutionArea: targetSol,
      targetSolution: targetSol,
      requestType: isConsultationMode ? 'Free Consultation' : isDemoMode ? 'Demo Request' : 'General Inquiry',
      message: compiledMessage,
      category: isConsultationMode ? 'Free Consultation Modal' : isDemoMode ? 'Live Product Demo Modal' : 'Contact Us Query Modal'
    });

    setIsSubmitting(false);

    if (res.success) {
      setSubmitted(true);
      setErrorMessage('');
      setTimeout(() => {
        // Auto close after 3.5 seconds
        setTimeout(() => {
          setSubmitted(false);
          onClose();
        }, 3500);
      }, 400);
    } else {
      setErrorMessage(res.error || 'Failed to submit consultation request. Please try again.');
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.65)',
        backdropFilter: 'blur(4px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[560px] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-y-auto md:overflow-hidden max-h-[95vh] md:max-h-none flex flex-col [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        style={{
          fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          animation: 'scaleUp 0.2s ease-out'
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          className="p-4 sm:p-6 border-b border-slate-100 flex items-start justify-between bg-[#FAFCFE] shrink-0"
        >
          <div>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '0.72rem',
                fontWeight: '700',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#DC2626',
                marginBottom: '0.25rem'
              }}
            >
              {isConsultationMode
                ? 'FREE BUSINESS CONSULTATION'
                : isDemoMode
                  ? 'LIVE PRODUCT DEMO'
                  : 'GET IN TOUCH • DIRECT EMAIL SUPPORT'}
            </div>
            <h3
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '1.35rem',
                fontWeight: '800',
                letterSpacing: '-0.025em',
                lineHeight: '1.2',
                color: '#1E293B',
                margin: 0
              }}
            >
              {isConsultationMode ? (
                <>
                  <span>Book a Free Business </span>
                  <span style={{ color: '#B91C1C' }}>Consultation</span>
                </>
              ) : isDemoMode ? (
                <>
                  <span>Schedule a Live </span>
                  <span style={{ color: '#DC2626' }}>Demo</span>
                </>
              ) : (
                <>
                  <span>Send Us </span>
                  <span style={{ color: '#DC2626' }}>Your Query</span>
                </>
              )}
            </h3>
            {isConsultationMode && (
              <p className="text-xs sm:text-[13px] text-slate-500 mt-1.5 leading-relaxed max-w-md">
                Discuss your operational bottlenecks, workflow automation goals, or custom software requirements with our solution architects.
              </p>
            )}
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '0.825rem',
                color: '#4B5563',
                marginTop: '0.35rem',
                marginBottom: 0,
                lineHeight: '1.45'
              }}
            >
              {isDemoMode
                ? 'See G-Mark Software in action. Tell us which platform you want to explore and our product specialist will schedule a tailored walkthrough.'
                : 'Have a question about pricing, custom integrations, partnerships, or support? Send us a message and our team will reply directly to your inbox within 1 business day.'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors shrink-0 ml-3"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '6px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-7 overflow-y-auto">
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: 'rgba(252, 120, 125, 0.12)', color: '#FC787D', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
                <CheckCircle2 size={32} />
              </div>
              <h4 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.3rem', fontWeight: '800', color: '#1E293B', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>
                <span>Consultation Request </span>
                <span style={{ color: '#FC787D' }}>Received</span>
              </h4>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.9rem', color: '#4B5563', lineHeight: '1.6', maxWidth: '380px', margin: '0 auto' }}>
                Our systems engineering lead will review your operational requirements and connect with you within 4 business hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              {errorMessage && (
                <div style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  backgroundColor: '#FFF1F2',
                  border: '1.5px solid #FDB4B7',
                  color: '#991B1B',
                  fontSize: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontFamily: "'Plus Jakarta Sans', sans-serif"
                }}>
                  <AlertCircle size={16} style={{ color: '#DC2626', flexShrink: 0 }} />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#1E293B', marginBottom: '0.35rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {isDemoMode ? 'Full Name *' : 'Your Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={isDemoMode ? 'e.g. Robert Chen' : 'e.g. Amit Kulkarni'}
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="modal-form-field"
                    style={{
                      width: '100%',
                      padding: '0.68rem 0.85rem',
                      borderRadius: '8px',
                      border: '1.5px solid #CBD5E1',
                      fontSize: '0.88rem',
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      color: '#1E293B',
                      outline: 'none',
                      transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#1E293B', marginBottom: '0.35rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {isDemoMode ? 'Work Email *' : 'Email Address *'}
                  </label>
                  <input
                    type="email"
                    required
                    placeholder={isDemoMode ? 'robert@enterprise.com' : 'amit@company.com'}
                    value={formData.workEmail}
                    onChange={e => setFormData({ ...formData, workEmail: e.target.value })}
                    className="modal-form-field"
                    style={{
                      width: '100%',
                      padding: '0.68rem 0.85rem',
                      borderRadius: '8px',
                      border: '1.5px solid #CBD5E1',
                      fontSize: '0.88rem',
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      color: '#1E293B',
                      outline: 'none',
                      transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {isDemoMode ? (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#1E293B', marginBottom: '0.35rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      Organization / Company *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Industrial Group"
                      value={formData.company}
                      onChange={e => setFormData({ ...formData, company: e.target.value })}
                      className="modal-form-field"
                      style={{
                        width: '100%',
                        padding: '0.68rem 0.85rem',
                        borderRadius: '8px',
                        border: '1.5px solid #CBD5E1',
                        fontSize: '0.88rem',
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        color: '#1E293B',
                        outline: 'none',
                        transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
                      }}
                    />
                  </div>
                ) : (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#1E293B', marginBottom: '0.35rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {isConsultationMode ? 'Phone / WhatsApp *' : 'Phone / WhatsApp (Optional)'}
                    </label>
                    <input
                      type="tel"
                      required={isConsultationMode}
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="modal-form-field"
                      style={{
                        width: '100%',
                        padding: '0.68rem 0.85rem',
                        borderRadius: '8px',
                        border: '1.5px solid #CBD5E1',
                        fontSize: '0.88rem',
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        color: '#1E293B',
                        outline: 'none',
                        transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
                      }}
                    />
                  </div>
                )}

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#1E293B', marginBottom: '0.35rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {isConsultationMode ? 'Industry / Business Sector' : isDemoMode ? 'Select Solution *' : 'Inquiry Topic *'}
                  </label>
                  {isConsultationMode ? (
                    <select
                      value={formData.industry}
                      onChange={e => setFormData({ ...formData, industry: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-800 focus:bg-white focus:border-red-700 focus:ring-4 focus:ring-red-700/10 outline-none transition-all"
                    >
                      <option value="Manufacturing & Engineering">Manufacturing &amp; Engineering</option>
                      <option value="Automotive">Automotive</option>
                      <option value="Agriculture & Agri-Tech">Agriculture &amp; Agri-Tech</option>
                      <option value="Distribution & Retail">Distribution &amp; Retail</option>
                      <option value="Other">Other</option>
                    </select>
                  ) : isDemoMode ? (
                    <select
                      value={formData.solutionArea}
                      onChange={e => {
                        const nextSol = e.target.value;
                        setFormData(prev => ({
                          ...prev,
                          solutionArea: nextSol,
                          message: prev.message.startsWith('Requesting a live demo of')
                            ? `Requesting a live demo of ${nextSol}.`
                            : prev.message
                        }));
                      }}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-800 focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-500/10 outline-none transition-all"
                    >
                      <option value="SynkroBoard">SynkroBoard</option>
                      <option value="BizDrona ERP">BizDrona ERP</option>
                      <option value="4M Smart Maintenance">4M Smart Maintenance</option>
                      <option value="GramUnnati">GramUnnati</option>
                      <option value="Field & Fleet Tracking">Field &amp; Fleet Tracking</option>
                    </select>
                  ) : (
                    <select
                      value={formData.inquiryTopic}
                      onChange={e => setFormData({ ...formData, inquiryTopic: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-800 focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-500/10 outline-none transition-all"
                    >
                      <option value="General Product Inquiry">General Product Inquiry</option>
                      <option value="Pricing & Licensing Plans">Pricing &amp; Licensing Plans</option>
                      <option value="Custom Software / API Integration">Custom Software / API Integration</option>
                      <option value="Technical Support & Onboarding">Technical Support &amp; Onboarding</option>
                      <option value="Partnership & Reseller Inquiry">Partnership &amp; Reseller Inquiry</option>
                    </select>
                  )}
                </div>
              </div>

              {isConsultationMode && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#1E293B', marginBottom: '0.35rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    Company / Organization Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Bharat Precision Works"
                    value={formData.company}
                    onChange={e => setFormData({ ...formData, company: e.target.value })}
                    className="modal-form-field"
                    style={{
                      width: '100%',
                      padding: '0.68rem 0.85rem',
                      borderRadius: '8px',
                      border: '1.5px solid #CBD5E1',
                      fontSize: '0.88rem',
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      color: '#1E293B',
                      outline: 'none',
                      transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
                    }}
                  />
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#1E293B', marginBottom: '0.35rem', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {isDemoMode ? 'Demo Focus / Team Size' : 'Your Message / Query *'}
                </label>
                <textarea
                  rows="3"
                  required={!isDemoMode}
                  placeholder={
                    isDemoMode
                      ? 'Tell us about your team size or specific workflows you want to see...'
                      : 'Write your question, project requirements, or how our team can help you...'
                  }
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-800 focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-500/10 outline-none resize-none transition-all"
                />
              </div>

              {!isDemoMode && (
                <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 border border-slate-200/70 rounded-lg px-3.5 py-2.5">
                  <Mail size={14} className="text-[#DC2626] shrink-0" />
                  <span>
                    Prefer emailing directly? Reach us at{' '}
                    <a
                      href="mailto:gmarksoftware@gmail.com"
                      className="font-semibold text-[#DC2626] hover:underline"
                    >
                      gmarksoftware@gmail.com
                    </a>
                  </span>
                </div>
              )}

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold rounded-xl px-7 py-3.5 shadow-[0_10px_25px_-5px_rgba(220,38,38,0.35)] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed shrink-0"
                >
                  {isSubmitting ? (
                    <>
                      <span>Sending...</span>
                      <Loader2 size={16} className="animate-spin" />
                    </>
                  ) : (
                    <>
                      <span>{isConsultationMode ? 'Request Free Consultation' : isDemoMode ? 'Request Live Demo' : 'Send Query via Email'}</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>

            </form>
          )}
        </div>
      </div>

      <style>{`
        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .modal-form-field:focus {
          border-color: #FC787D !important;
          box-shadow: 0 0 0 3px rgba(252, 120, 125, 0.12) !important;
        }
      `}</style>
    </div>
  );
}
