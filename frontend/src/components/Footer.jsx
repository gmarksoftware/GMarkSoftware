import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowUpRight, MessageCircle } from 'lucide-react';
import logoWhiteImg from '../assets/G Mark-white.png';
import { ENTERPRISE_EASING } from './ui/scroll-reveal';

export default function Footer({ onSelectTab, onNavigate, onOpenExpertModal }) {
  const prefersReduced = useReducedMotion();
  const handleNav = (tabId, sectionId) => {
    if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    if (onSelectTab && tabId) {
      onSelectTab(tabId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (onNavigate && tabId) {
      onNavigate(tabId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleContactAction = () => {
    if (onOpenExpertModal) {
      onOpenExpertModal();
    } else {
      handleNav('help');
    }
  };

  return (
    <footer className="w-full relative bg-[#050505] text-white border-t border-white/10 pt-14 sm:pt-16 pb-8 overflow-hidden flex flex-col items-center justify-center font-['Inter',sans-serif]">
      {/* Soft radial ambient glow at top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[min(900px,100%)] h-40 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0)_70%)]"
      />

      {/* Centered Main Container */}
      <div className="w-full max-w-7xl mx-auto px-6 relative z-10 flex flex-col">
        <motion.div
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: ENTERPRISE_EASING }}
          className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8"
        >

          {/* Col 1: Brand & Contact Info */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img
                src={logoWhiteImg}
                alt="G-Mark Software Logo"
                className="h-7 w-auto object-contain cursor-pointer transition-opacity hover:opacity-85"
                onClick={() => handleNav('home')}
              />
            </div>

            <p className="text-xs sm:text-[13px] text-neutral-400 leading-relaxed max-w-sm font-normal">
              Delivering smart factory operations, 4M maintenance solutions, and connected business software to power modern manufacturing.
            </p>

            {/* Direct Contact Info */}
            <div className="flex flex-col gap-2.5 pt-1 text-xs text-neutral-400">
              <div className="flex items-start gap-2.5 hover:text-white transition-colors">
                <MapPin className="h-4 w-4 text-neutral-400 shrink-0 mt-0.5" />
                <span className="leading-snug break-words">G Mark Software Pvt. Ltd., Moshi, Pune, Maharashtra, India - 412105</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-neutral-400 shrink-0" />
                <a href="tel:+919657363967" className="text-neutral-300 hover:text-white transition-colors font-medium">
                  +91-9657363967
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-neutral-400 shrink-0" />
                <a href="mailto:gmarksoftware@gmail.com" className="text-neutral-300 hover:text-white transition-colors font-medium">
                  gmarksoftware@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Solutions */}
          <div className="lg:col-span-2 flex flex-col">
            <h4 className="text-xs font-semibold tracking-[0.18em] uppercase text-white/90 mb-4">
              Solutions
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-[13px] text-neutral-400">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('4m-platform')}
                  className="text-neutral-400 hover:text-white transition-colors text-left cursor-pointer py-0.5"
                >
                  4M Maintenance CMMS
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('solutions/supply-chain-logistics')}
                  className="text-neutral-400 hover:text-white transition-colors text-left cursor-pointer py-0.5"
                >
                  GramUnnati Smart Agri-Tech
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('solutions/core-erp-finance')}
                  className="text-neutral-400 hover:text-white transition-colors text-left cursor-pointer py-0.5"
                >
                  Cloud ERP & Operations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('solutions/task-project-suite')}
                  className="text-neutral-400 hover:text-white transition-colors text-left cursor-pointer py-0.5"
                >
                  Task & Project Suite (SynkroBoard)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Industries */}
          <div className="lg:col-span-2 flex flex-col">
            <h4 className="text-xs font-semibold tracking-[0.18em] uppercase text-white/90 mb-4">
              Industries
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-[13px] text-neutral-400">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('industries/manufacturing')}
                  className="text-neutral-400 hover:text-white transition-colors text-left cursor-pointer py-0.5"
                >
                  Manufacturing & Plants
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('industries/agri-rural-commerce')}
                  className="text-neutral-400 hover:text-white transition-colors text-left cursor-pointer py-0.5"
                >
                  Agriculture & Agri-Tech
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('industries/retail-distribution')}
                  className="text-neutral-400 hover:text-white transition-colors text-left cursor-pointer py-0.5"
                >
                  Distribution & Operations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('industries/logistics-fleet')}
                  className="text-neutral-400 hover:text-white transition-colors text-left cursor-pointer py-0.5"
                >
                  Logistics & Fleet
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('industries/enterprise-services')}
                  className="text-neutral-400 hover:text-white transition-colors text-left cursor-pointer py-0.5"
                >
                  Enterprise Services
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Company Navigation */}
          <div className="lg:col-span-2 flex flex-col">
            <h4 className="text-xs font-semibold tracking-[0.18em] uppercase text-white/90 mb-4">
              Company
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-[13px] text-neutral-400">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('home')}
                  className="text-neutral-400 hover:text-white transition-colors text-left cursor-pointer py-0.5"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('about')}
                  className="text-neutral-400 hover:text-white transition-colors text-left cursor-pointer py-0.5"
                >
                  About G-Mark
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('help')}
                  className="text-neutral-400 hover:text-white transition-colors text-left cursor-pointer py-0.5"
                >
                  Support
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Connect & Socials */}
          <div className="lg:col-span-2 flex flex-col">
            <h4 className="text-xs font-semibold tracking-[0.18em] uppercase text-white/90 mb-4">
              Connect
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed mb-4">
              Partner with us to build smart manufacturing and business automation solutions.
            </p>
            <div>
              <button
                type="button"
                onClick={handleContactAction}
                className="group inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-neutral-200 text-neutral-950 text-xs font-semibold rounded-full shadow-sm hover:shadow hover:-translate-y-0.5 transition-all cursor-pointer min-h-[36px]"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

            {/* Quick-Contact Icon Buttons */}
            <div className="flex items-center gap-2.5 mt-4">
              <a
                href="https://wa.me/919657363967"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="h-9 w-9 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="mailto:gmarksoftware@gmail.com"
                aria-label="Email G Mark Software"
                className="h-9 w-9 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar: Copyright and Legal */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.15, ease: ENTERPRISE_EASING }}
          className="w-full border-t border-white/10 pt-6 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500"
        >
          <p className="text-center sm:text-left">© 2026 G Mark Software Pvt. Ltd. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-1.5">
            <button
              type="button"
              onClick={() => handleNav('privacy-policy')}
              className="hover:text-white transition-colors cursor-pointer py-0.5"
            >
              Privacy Policy
            </button>
          </div>
        </motion.div>
      </div>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src="https://www.facebook.com/tr?id=2063442634341920&ev=PageView&noscript=1"
          alt=""
        />
      </noscript>
    </footer>
  );
}
