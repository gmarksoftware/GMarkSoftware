import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import logoBlack from '../assets/G Mark-black.png';
import {
  Wrench,
  Radio,
  Sprout,
  Menu,
  X,
  ArrowLeft,
  ArrowRight,
  Cpu,
  Layers,
  Activity,
  ShieldCheck,
  Server,
  Cloud,
  FileText,
  ExternalLink,
  Droplets,
  Gauge,
  Workflow,
  Zap,
  BarChart3,
  Factory,
  Car,
  Warehouse,
  Building2,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  Users,
  Settings,
  ClipboardList,
  Package,
  TrendingUp,
  Leaf,
  ShoppingCart,
  Truck,
  Store,
  Globe,
  UserCheck,
  HelpCircle,
  BookOpen,
  Headphones,
  LifeBuoy,
  MessageSquareQuote,
  Video,
  SlidersHorizontal,
  Edit3,
  ChevronDown,
  ChevronUp,
  ChevronRight
} from 'lucide-react';
import { APPLICATIONS, findAppOrModule } from './ApplicationsGridSection';
import { getModuleById } from '../data/modulesRegistry';

const SOLUTION_CATEGORIES = [
  {
    title: 'CORE ERP & FINANCE',
    items: [
      { name: 'Enterprise ERP Core', appId: 'erp-core' },
      { name: 'Double-Entry Accounting', appId: 'double-entry-accounting' },
      { name: 'GST & E-Way Invoicing', appId: 'gst-eway-invoicing' },
      { name: 'Sales & Purchase Orders', appId: 'sales-purchase-orders' },
      { name: 'Multi-Warehouse Inventory', appId: 'multi-warehouse-inventory' },
      { name: 'Branch Ledger & Cashflow', appId: 'branch-ledger-cashflow' }
    ]
  },
  {
    title: '4M SMART MAINTENANCE',
    items: [
      { name: '4M Smart CMMS Suite', appId: 'cmms-suite' },
      { name: 'Machine Health & Uptime', appId: 'machine-health-mtbf' },
      { name: 'Preventive Maintenance', appId: 'preventive-maintenance' },
      { name: 'Digital SOPs & Checklists', appId: 'digital-sops-checklists' },
      { name: 'Spare Parts & Inventory', appId: 'spare-parts-inventory' },
      { name: 'Downtime Reduction Engine', appId: 'downtime-reduction-engine' }
    ]
  },
  {
    title: 'G-NOVA SMART IOT',
    items: [
      { name: 'G-Nova IoT Dashboard', appId: 'g-nova-iot-dashboard' },
      { name: 'Live 50Hz Sensor Monitoring', appId: 'sub-second-telemetry' },
      { name: 'Terrace Booster Automation', appId: 'terrace-booster-automation' },
      { name: 'Fire Hydrant Safety Monitor', appId: 'fire-hydrant-safety' },
      { name: 'STP & Water Automation', appId: 'stp-water-automation' },
      { name: 'Smart Vibration Diagnostics', appId: 'ai-vibration-diagnostics' }
    ]
  },
  {
    title: 'SUPPLY CHAIN & LOGISTICS',
    items: [
      { name: 'Transporter Fleet Control', appId: 'transporter-middle-mile' },
      { name: 'Rural Delivery Network', appId: 'shg-rural-delivery' },
      { name: 'QR & Barcode Scan Tracking', appId: 'qr-barcode-scan-ingest' },
      { name: 'Cluster Batch Routing', appId: 'cluster-batch-routing' },
      { name: 'Collection Center Sync', appId: 'village-node-ingestion' },
      { name: 'Doorstep Buyer OTP Handover', appId: 'doorstep-buyer-otp-handover' }
    ]
  },
  {
    title: 'FIELD & FLEET TRACKING',
    items: [
      { name: 'G Track Field Operations', appId: 'g-track-field-operations' },
      { name: 'Live GPS Route Tracking', appId: 'live-gps-telemetry-trails' },
      { name: 'Geo-Fenced Staff Attendance', appId: 'geofenced-mobile-attendance' },
      { name: 'Beat & Route Planning', appId: 'beat-route-planning' },
      { name: 'On-Field Digital Order Booking', appId: 'on-field-order-booking' },
      { name: 'Client Visit Verification', appId: 'client-visit-verification' }
    ]
  },
  {
    title: 'AGRI-COMMERCE & RURAL',
    items: [
      { name: 'GramUnnati Marketplace', appId: 'gram-unnati-marketplace' },
      { name: 'Farmer & FPO Producer App', appId: 'farmer-fpo-producer-app' },
      { name: 'B2B Bulk Buyer Platform', appId: 'b2b-bulk-buyer-platform' },
      { name: 'Digital Mandi Price Discovery', appId: 'digital-mandi-price-discovery' },
      { name: 'Master Product Catalog', appId: 'master-product-catalog' },
      { name: 'Direct Bank Settlement', appId: 't1-direct-bank-payouts' }
    ]
  },
  {
    title: 'TASK & PROJECT SUITE',
    items: [
      { name: 'SynkroBoard Workspace', appId: 'synkroboard-workspace' },
      { name: 'Interactive Kanban & Sprints', appId: 'interactive-kanban-sprints' },
      { name: 'Role & Approval Matrix', appId: 'raci-governance-matrix' },
      { name: 'Gantt Timelines & Calendar', appId: 'gantt-timelines-calendar' },
      { name: 'Leave & Shift Scheduling Sync', appId: 'absence-leave-scheduling' },
      { name: 'Role-Based Dashboards', appId: 'role-based-dashboards' }
    ]
  },
  {
    title: 'CLOUD & INTEGRATIONS',
    items: [
      { name: 'Real-Time Live Data Sync', appId: 'real-time-websocket-bus' },
      { name: 'Multi-Channel Alert Engine', appId: 'multichannel-alert-engine' },
      { name: 'High-Speed Historical Logs', appId: 'timescaledb-timeseries' },
      { name: 'Digital Document Vault', appId: 'digital-document-vault' },
      { name: 'Enterprise REST & Webhook APIs', appId: 'enterprise-rest-webhook-apis' },
      { name: 'Cloud & Edge Gateways', appId: 'edge-microservice-gateways' }
    ]
  }
];

const TECHNOLOGY_CATEGORIES = [
  {
    title: 'CORE STACK & CLOUD PLATFORM',
    items: [
      { label: 'Modern Fast Web Interface', desc: 'Fast, responsive web interface with smooth real-time interactions', appId: 'tech-react-vite' },
      { label: 'Modular Enterprise Cloud Backend', desc: 'Scalable cloud architecture built for high reliability', appId: 'tech-nestjs-backend' },
      { label: 'Dual Financial & Sensor Databases', desc: 'Secure financial database paired with high-speed sensor logs', appId: 'tech-postgresql-timescaledb' },
      { label: 'High-Speed Live Cache & Alerts', desc: 'Instant live notifications and ultra-fast data caching', appId: 'tech-redis-streaming' },
      { label: 'Isolated Multi-Company Data Security', desc: 'Strict company-level data isolation and safe data access', appId: 'tech-prisma-multitenancy' }
    ]
  },
  {
    title: 'EDGE IOT & CONNECTIVITY',
    items: [
      { label: 'Real-Time Sensor Messaging Hub', desc: 'Reliable live sensor messaging for pumps, tanks & fire lines', appId: 'tech-mqtt-broker' },
      { label: 'Direct PLC & Machine Connectivity', desc: 'Direct plug-and-play connection to shop-floor machines and meters', appId: 'tech-modbus-fieldbus' },
      { label: 'Live Two-Way Dashboard Sync', desc: 'Instant live dashboard updates without refreshing the page', appId: 'tech-websocket-engine' },
      { label: 'Smart On-Site Edge Gateways', desc: 'Local hardware capture with automatic motor protection relays', appId: 'tech-aipcu-hardware' },
      { label: 'Live GPS & Location Verification', desc: 'Accurate vehicle route tracking and location-verified check-ins', appId: 'tech-gps-telemetry' }
    ]
  },
  {
    title: 'ENTERPRISE LOGIC & GOVERNANCE',
    items: [
      { label: 'Role-Based Task & Project Engine', desc: 'Structured team ownership, task boards & timeline sync', appId: 'tech-raci-governance' },
      { label: '4M Maintenance & Asset Framework', desc: 'Connected Man, Machine, Material & Method maintenance tracking', appId: 'tech-4m-asset-framework' },
      { label: 'QR Code Scanning & OTP Delivery', desc: 'Verified package tracking and secure doorstep customer handover', appId: 'tech-qrcode-otp-dispatch' },
      { label: 'Automated GST & Invoicing Engine', desc: 'Automated tax calculation, E-Way bills & live financial accounts', appId: 'tech-double-entry-gst' },
      { label: 'Open ERP & Third-Party Integrations', desc: 'Seamless connections with SAP, Tally & external business software', appId: 'tech-restful-webhooks' }
    ]
  }
];

const INDUSTRY_CATEGORIES = [
  {
    title: 'FACILITIES & INFRASTRUCTURE',
    items: [
      { label: 'Residential Societies & Townships', desc: 'Automated water booster pumps, sewage treatment & tank monitoring', appId: 'g-nova-iot' },
      { label: 'Commercial Complexes & IT Parks', desc: '24/7 energy monitoring, cooling optimization & multi-building dashboards', appId: 'g-nova-iot' },
      { label: 'Life Safety & Fire Protection', desc: 'Live fire hydrant pressure monitoring, backup pump checks & instant alerts', appId: 'g-nova-iot' },
      { label: 'Water & Sewage Treatment (STP)', desc: 'Live tank level monitoring, automated pump cycling & water quality logs', appId: 'g-nova-iot' }
    ]
  },
  {
    title: 'RURAL COMMERCE & AGRI-SUPPLY',
    items: [
      { label: 'Farmers & Producer Groups (FPOs)', desc: 'Direct market price discovery, bundled products & bulk crop trade', appId: 'gram-unnati' },
      { label: 'Self-Help Groups (SHG Networks)', desc: 'Order collection & doorstep delivery powered by rural women entrepreneurs', appId: 'shg-app' },
      { label: 'Agri-Inputs & Rural Distribution', desc: 'Verified supplier onboarding, bulk purchasing & next-day direct bank payouts', appId: 'gram-unnati' },
      { label: 'Cold Chain & Perishables Storage', desc: 'Live temperature & humidity tracking during farm-to-market transit', appId: 'g-track' }
    ]
  },
  {
    title: 'MANUFACTURING & FLEET',
    items: [
      { label: 'Industrial Manufacturing Plants', desc: 'Preventive maintenance scheduling, faster repair tracking & less downtime', appId: 'cmms' },
      { label: 'Middle-Mile Transporter Fleets', desc: 'Smart batch routing, full vehicle load planning & barcode dispatch lists', appId: 'transporter-app' },
      { label: 'Field Force & Sales Operations', desc: 'Location-verified staff attendance, daily route planning & on-site order booking', appId: 'g-track' },
      { label: 'Multi-Branch Corporate Enterprises', desc: 'Unified company accounting, branch financial reports & team task boards', appId: 'erp' }
    ]
  }
];

const SOLUTION_CATEGORY_CONFIG = {
  'CORE ERP & FINANCE': {
    icon: Layers,
    color: 'text-teal-600',
    dotColor: 'bg-teal-500',
    topBar: 'border-t-teal-500',
    badgeRing: 'ring-teal-200/80',
    bg: 'bg-teal-50 border-teal-200/70',
    headerBg: 'bg-teal-50/40',
    arrowColor: 'text-teal-500',
    hoverBorder: 'hover:border-teal-200'
  },
  '4M SMART MAINTENANCE': {
    icon: Settings,
    color: 'text-amber-600',
    dotColor: 'bg-amber-500',
    topBar: 'border-t-amber-500',
    badgeRing: 'ring-amber-200/80',
    bg: 'bg-amber-50 border-amber-200/70',
    headerBg: 'bg-amber-50/40',
    arrowColor: 'text-amber-500',
    hoverBorder: 'hover:border-amber-200'
  },
  'G-NOVA SMART IOT': {
    icon: Activity,
    color: 'text-blue-600',
    dotColor: 'bg-blue-500',
    topBar: 'border-t-blue-500',
    badgeRing: 'ring-blue-200/80',
    bg: 'bg-blue-50 border-blue-200/70',
    headerBg: 'bg-blue-50/40',
    arrowColor: 'text-blue-500',
    hoverBorder: 'hover:border-blue-200'
  },
  'SUPPLY CHAIN & LOGISTICS': {
    icon: Truck,
    color: 'text-sky-600',
    dotColor: 'bg-sky-500',
    topBar: 'border-t-sky-500',
    badgeRing: 'ring-sky-200/80',
    bg: 'bg-sky-50 border-sky-200/70',
    headerBg: 'bg-sky-50/40',
    arrowColor: 'text-sky-500',
    hoverBorder: 'hover:border-sky-200'
  },
  'FIELD & FLEET TRACKING': {
    icon: MapPin,
    color: 'text-violet-600',
    dotColor: 'bg-violet-500',
    topBar: 'border-t-violet-500',
    badgeRing: 'ring-violet-200/80',
    bg: 'bg-violet-50 border-violet-200/70',
    headerBg: 'bg-violet-50/40',
    arrowColor: 'text-violet-500',
    hoverBorder: 'hover:border-violet-200'
  },
  'AGRI-COMMERCE & RURAL': {
    icon: Sprout,
    color: 'text-emerald-600',
    dotColor: 'bg-emerald-500',
    topBar: 'border-t-emerald-500',
    badgeRing: 'ring-emerald-200/80',
    bg: 'bg-emerald-50 border-emerald-200/70',
    headerBg: 'bg-emerald-50/40',
    arrowColor: 'text-emerald-500',
    hoverBorder: 'hover:border-emerald-200'
  },
  'TASK & PROJECT SUITE': {
    icon: ClipboardList,
    color: 'text-rose-600',
    dotColor: 'bg-rose-500',
    topBar: 'border-t-rose-500',
    badgeRing: 'ring-rose-200/80',
    bg: 'bg-rose-50 border-rose-200/70',
    headerBg: 'bg-rose-50/40',
    arrowColor: 'text-rose-500',
    hoverBorder: 'hover:border-rose-200'
  },
  'CLOUD & INTEGRATIONS': {
    icon: Server,
    color: 'text-indigo-600',
    dotColor: 'bg-indigo-500',
    topBar: 'border-t-indigo-500',
    badgeRing: 'ring-indigo-200/80',
    bg: 'bg-indigo-50 border-indigo-200/70',
    headerBg: 'bg-indigo-50/40',
    arrowColor: 'text-indigo-500',
    hoverBorder: 'hover:border-indigo-200'
  }
};

const TECH_CATEGORY_CONFIG = {
  'CORE STACK & CLOUD PLATFORM': {
    icon: Server,
    color: 'text-blue-600',
    dotColor: 'bg-blue-500',
    topBar: 'border-t-blue-500',
    badgeRing: 'ring-blue-200/80',
    bg: 'bg-blue-50 border-blue-200/70',
    headerBg: 'bg-blue-50/40',
    arrowColor: 'text-blue-600',
    hoverBorder: 'hover:border-blue-200'
  },
  'EDGE IOT & CONNECTIVITY': {
    icon: Zap,
    color: 'text-amber-600',
    dotColor: 'bg-amber-500',
    topBar: 'border-t-amber-500',
    badgeRing: 'ring-amber-200/80',
    bg: 'bg-amber-50 border-amber-200/70',
    headerBg: 'bg-amber-50/40',
    arrowColor: 'text-amber-600',
    hoverBorder: 'hover:border-amber-200'
  },
  'EDGE TELEMETRY & PROTOCOLS': {
    icon: Zap,
    color: 'text-amber-600',
    dotColor: 'bg-amber-500',
    topBar: 'border-t-amber-500',
    badgeRing: 'ring-amber-200/80',
    bg: 'bg-amber-50 border-amber-200/70',
    headerBg: 'bg-amber-50/40',
    arrowColor: 'text-amber-600',
    hoverBorder: 'hover:border-amber-200'
  },
  'ENTERPRISE LOGIC & GOVERNANCE': {
    icon: ShieldCheck,
    color: 'text-emerald-600',
    dotColor: 'bg-emerald-500',
    topBar: 'border-t-emerald-500',
    badgeRing: 'ring-emerald-200/80',
    bg: 'bg-emerald-50 border-emerald-200/70',
    headerBg: 'bg-emerald-50/40',
    arrowColor: 'text-emerald-600',
    hoverBorder: 'hover:border-emerald-200'
  }
};

const INDUSTRY_CATEGORY_CONFIG = {
  'FACILITIES & INFRASTRUCTURE': {
    icon: Building2,
    color: 'text-sky-600',
    dotColor: 'bg-sky-500',
    topBar: 'border-t-sky-500',
    badgeRing: 'ring-sky-200/80',
    bg: 'bg-sky-50 border-sky-200/70',
    headerBg: 'bg-sky-50/40',
    arrowColor: 'text-sky-600',
    hoverBorder: 'hover:border-sky-200'
  },
  'RURAL COMMERCE & AGRI-SUPPLY': {
    icon: Sprout,
    color: 'text-emerald-600',
    dotColor: 'bg-emerald-500',
    topBar: 'border-t-emerald-500',
    badgeRing: 'ring-emerald-200/80',
    bg: 'bg-emerald-50 border-emerald-200/70',
    headerBg: 'bg-emerald-50/40',
    arrowColor: 'text-emerald-600',
    hoverBorder: 'hover:border-emerald-200'
  },
  'MANUFACTURING & FLEET': {
    icon: Factory,
    color: 'text-blue-600',
    dotColor: 'bg-blue-500',
    topBar: 'border-t-blue-500',
    badgeRing: 'ring-blue-200/80',
    bg: 'bg-blue-50 border-blue-200/70',
    headerBg: 'bg-blue-50/40',
    arrowColor: 'text-blue-600',
    hoverBorder: 'hover:border-blue-200'
  },
  'MANUFACTURING & FLEET OPERATIONS': {
    icon: Factory,
    color: 'text-blue-600',
    dotColor: 'bg-blue-500',
    topBar: 'border-t-blue-500',
    badgeRing: 'ring-blue-200/80',
    bg: 'bg-blue-50 border-blue-200/70',
    headerBg: 'bg-blue-50/40',
    arrowColor: 'text-blue-600',
    hoverBorder: 'hover:border-blue-200'
  }
};

export default function Navbar({ currentPage = 'home', onNavigate, onOpenExpertModal, onScrollToSection, onSelectApp }) {
  const [activeMenu, setActiveMenu] = useState(null); // 'solutions' | 'technology' | 'industries' | null
  const [isClosing, setIsClosing] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const navRef = useRef(null);
  const scrollPosRef = useRef(0);
  const isLockedRef = useRef(false);
  const navigatingRef = useRef(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-nav-hidden', isVisible ? 'false' : 'true');
    }
  }, [isVisible]);

  useEffect(() => {
    setActiveCategoryIndex(null);
  }, [activeMenu]);

  const closeMenu = () => {
    if (activeMenu) {
      setIsClosing(true);
      setActiveCategoryIndex(null);
      setTimeout(() => {
        setActiveMenu(null);
        setIsClosing(false);
      }, 320);
    }
  };

  const closeAllMenus = () => {
    closeMenu();
    setMobileMenuOpen(false);
    setActiveCategoryIndex(null);
  };

  const handleAppItemClick = (appId, origin = 'solutions') => {
    navigatingRef.current = true;
    closeMenu();
    setMobileMenuOpen(false);
    setIsVisible(true);
    lastScrollYRef.current = 0;
    if (onSelectApp) {
      const found = getModuleById(appId) || findAppOrModule(appId) || APPLICATIONS.find(a => a.id === appId) || { id: appId };
      onSelectApp({ ...found, navigationOrigin: origin });
    } else {
      window.history.pushState({ page: 'app-detail', appId, navigationOrigin: origin }, '', `/${origin === 'technology' ? 'technology' : 'app'}/${appId}`);
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Lock body scroll on mobile web when mobile nav drawer or mobile mega-menu is active
  useEffect(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
    const shouldLock = isMobile && (mobileMenuOpen || Boolean(activeMenu && !isClosing));

    if (shouldLock && !isLockedRef.current) {
      scrollPosRef.current = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;

      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollPosRef.current}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.width = '100%';
      if (scrollBarWidth > 0) {
        document.body.style.paddingRight = `${scrollBarWidth}px`;
      }
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      isLockedRef.current = true;
    } else if (!shouldLock && isLockedRef.current) {
      const restoreY = scrollPosRef.current;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.width = '';
      document.body.style.paddingRight = '';
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      isLockedRef.current = false;

      if (!navigatingRef.current) {
        window.scrollTo(0, restoreY);
      } else {
        navigatingRef.current = false;
      }
    }

    return () => {
      if (isLockedRef.current) {
        const restoreY = scrollPosRef.current;
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
        document.body.style.width = '';
        document.body.style.paddingRight = '';
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        isLockedRef.current = false;
        if (!navigatingRef.current) {
          window.scrollTo(0, restoreY);
        }
      }
    };
  }, [mobileMenuOpen, activeMenu, isClosing]);

  // Automatically close mobile menu if screen resizes to desktop breakpoint
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY || window.pageYOffset || 0);

    const handleScroll = () => {
      // Don't auto-hide when mobile menu or mega-menu dropdown is open, or scroll is locked
      if (mobileMenuOpen || activeMenu || isLockedRef.current) {
        setIsVisible(true);
        return;
      }

      const currentScrollY = Math.max(0, window.scrollY || window.pageYOffset || 0);
      const isPast = currentScrollY > 20;
      setScrolled((prev) => (prev !== isPast ? isPast : prev));

      // Always visible near the top of the page
      if (currentScrollY <= 40) {
        setIsVisible(true);
        lastScrollYRef.current = currentScrollY;
        return;
      }

      const deltaY = currentScrollY - lastScrollYRef.current;

      // Ignore small movements (threshold of 8px to prevent jitter)
      if (Math.abs(deltaY) < 8) {
        return;
      }

      if (deltaY > 0) {
        // Scrolling DOWN -> hide navigation bar smoothly
        setIsVisible(false);
      } else {
        // Scrolling UP (reverse) -> make navigation bar visible smoothly
        setIsVisible(true);
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen, activeMenu]);

  // Close menu on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        closeAllMenus();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  // Close menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeAllMenus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleMenu = (menuName) => {
    if (activeMenu === menuName) {
      closeMenu();
    } else {
      setIsClosing(false);
      setActiveMenu(menuName);
    }
  };

  const handleBackToMobileMenu = () => {
    setActiveMenu(null);
    setIsClosing(false);
    setMobileMenuOpen(true);
  };

  const handlePageNav = (page) => {
    navigatingRef.current = true;
    closeAllMenus();
    setIsVisible(true);
    lastScrollYRef.current = 0;
    if (onNavigate) {
      onNavigate(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSolutionNav = (sectionId) => {
    navigatingRef.current = true;
    closeAllMenus();
    setIsVisible(true);
    lastScrollYRef.current = 0;
    if (currentPage !== 'home' && onNavigate) {
      onNavigate('home');
      setTimeout(() => {
        if (onScrollToSection) onScrollToSection(sectionId || 'solutions');
      }, 150);
    } else if (onScrollToSection) {
      onScrollToSection(sectionId || 'solutions');
    }
  };

  return (
    <>
      {/* ========================================================================= */}
      {/* ODOO-STYLE GREY BACKDROP OVERLAY (Gentle & Slow Cinematic Fade) */}
      {/* ========================================================================= */}
      <div
        onClick={closeAllMenus}
        className={`backdrop-overlay ${(activeMenu && !isClosing) || mobileMenuOpen ? 'backdrop-visible' : ''}`}
        aria-hidden="true"
      />

      <header
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 max-w-[1440px] mx-auto"
        style={{
          fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          backgroundColor: (activeMenu || mobileMenuOpen)
            ? '#FFFFFF'
            : (scrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent'),
          backdropFilter: (scrolled && !activeMenu && !mobileMenuOpen) ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: (scrolled && !activeMenu && !mobileMenuOpen) ? 'blur(12px)' : 'none',
          borderBottom: (activeMenu || mobileMenuOpen)
            ? '1px solid #E2E8F0'
            : (scrolled ? '1px solid rgba(226, 232, 240, 0.8)' : '1px solid transparent'),
          boxShadow: activeMenu
            ? '0 16px 36px -4px rgba(15, 23, 42, 0.12)'
            : (scrolled ? '0 4px 16px -2px rgba(15, 23, 42, 0.08)' : 'none'),
          transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
          pointerEvents: isVisible ? 'auto' : 'none',
          transition: 'transform 0.32s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
          zIndex: 60
        }}
      >
        <div
          style={{
            backgroundColor: (activeMenu || mobileMenuOpen) ? '#FFFFFF' : 'transparent',
            position: 'relative',
            zIndex: 61,
            transition: 'background-color 0.25s ease'
          }}
        >
          <div className="nav-header-full">
            <div className="nav-header-inner">

              {/* Left Side Brand Logo */}
              <div
                onClick={() => handlePageNav('home')}
                className="nav-logo-wrap"
                title="G Mark Software"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handlePageNav('home'); } }}
              >
                <img
                  src={logoBlack}
                  alt="G Mark Software Pvt. Ltd"
                  className="nav-logo-img"
                  draggable={false}
                />
              </div>

              {/* Center: Odoo-Style Clean Minimalist Navigation Links */}
              <nav className="desktop-nav">
                {/* HOME */}
                <button
                  type="button"
                  onClick={() => handlePageNav('home')}
                  className={`nav-link-odoo ${currentPage === 'home' && !activeMenu ? 'nav-link-odoo-active' : ''}`}
                >
                  <span>Home</span>
                </button>

                {/* SOLUTIONS (Dropdown) */}
                <button
                  type="button"
                  onClick={() => toggleMenu('solutions')}
                  className={`nav-link-odoo ${activeMenu === 'solutions' ? 'nav-link-odoo-active' : ''}`}
                  aria-expanded={activeMenu === 'solutions'}
                >
                  <span>Solutions</span>
                  <ChevronDown
                    size={13}
                    className={`nav-link-chevron ${activeMenu === 'solutions' ? 'nav-link-chevron-open' : ''}`}
                  />
                </button>

                {/* TECHNOLOGY (Dropdown) */}
                <button
                  type="button"
                  onClick={() => toggleMenu('technology')}
                  className={`nav-link-odoo ${activeMenu === 'technology' ? 'nav-link-odoo-active' : ''}`}
                  aria-expanded={activeMenu === 'technology'}
                >
                  <span>Technology</span>
                  <ChevronDown
                    size={13}
                    className={`nav-link-chevron ${activeMenu === 'technology' ? 'nav-link-chevron-open' : ''}`}
                  />
                </button>

                {/* INDUSTRIES (Dropdown) */}
                <button
                  type="button"
                  onClick={() => toggleMenu('industries')}
                  className={`nav-link-odoo ${activeMenu === 'industries' ? 'nav-link-odoo-active' : ''}`}
                  aria-expanded={activeMenu === 'industries'}
                >
                  <span>Industries</span>
                  <ChevronDown
                    size={13}
                    className={`nav-link-chevron ${activeMenu === 'industries' ? 'nav-link-chevron-open' : ''}`}
                  />
                </button>

                {/* ABOUT */}
                <button
                  type="button"
                  onClick={() => handlePageNav('about')}
                  className={`nav-link-odoo ${currentPage === 'about' && !activeMenu ? 'nav-link-odoo-active' : ''}`}
                >
                  <span>About</span>
                </button>

                {/* HELP */}
                <button
                  type="button"
                  onClick={() => handlePageNav('help')}
                  className={`nav-link-odoo ${currentPage === 'help' && !activeMenu ? 'nav-link-odoo-active' : ''}`}
                >
                  <span>Help</span>
                </button>
              </nav>

              {/* Right Side: Contact Us Action Button */}
              <div className="desktop-nav-actions">
                <button
                  type="button"
                  onClick={onOpenExpertModal}
                  className="nav-action-primary-btn"
                >
                  <span>Contact Us</span>
                </button>
              </div>

              {/* Mobile Hamburger Toggle (Clean Flat Minimalist Style) */}
              <div className="mobile-nav-toggle-wrap">
                <button
                  type="button"
                  onClick={() => {
                    if (activeMenu) closeMenu();
                    setMobileMenuOpen(!mobileMenuOpen);
                  }}
                  className="mobile-nav-toggle-odoo text-slate-800 hover:text-slate-950 p-1 border-0 bg-transparent shadow-none ring-0 outline-none focus:outline-none"
                  aria-label="Toggle navigation menu"
                >
                  {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MEGA-MENU EXPANSION CONTAINER (Extra Slow & Smooth Curtain Transition) */}
        {/* ========================================================================= */}
        <div
          className={`mega-menu-wrapper ${activeMenu && !isClosing ? 'mega-menu-expanded' : 'mega-menu-collapsed'}`}
          style={{
            backgroundColor: '#FFFFFF',
            position: 'relative',
            zIndex: 62,
            overflow: 'hidden'
          }}
        >
          <div className="mega-menu-inner">

            {/* 1. SOLUTIONS MEGA-MENU (ODOO STYLE MINIMALIST 8-CATEGORY DIRECTORY FOR MARKG APPS) */}
            {activeMenu === 'solutions' && (
              <div className="mega-menu-content-fade solutions-mega-menu-wrapper w-full max-w-full overflow-x-clip box-border" style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid #F1F5F9', borderBottom: '1px solid #E2E8F0' }}>
                {/* Mobile Navigation Header Bar */}
                <div className="mega-menu-mobile-nav-bar lg:hidden">
                  <button
                    type="button"
                    onClick={handleBackToMobileMenu}
                    className="mega-menu-nav-back-btn"
                    aria-label="Back to main navigation menu"
                  >
                    <ArrowLeft size={16} className="shrink-0 text-slate-600" />
                    <span>Back to Menu</span>
                  </button>
                  <div className="mega-menu-nav-right">
                    <span className="mega-menu-nav-badge">Solutions</span>
                    <button
                      type="button"
                      onClick={closeMenu}
                      className="mega-menu-nav-close-btn"
                      aria-label="Close Solutions Menu"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>

                <div className="solutions-mega-menu-inner w-full box-border" style={{ maxWidth: '1240px', margin: '0 auto', backgroundColor: '#FFFFFF' }}>

                  {/* Desktop Directory Header */}
                  <div className="hidden lg:flex items-center justify-between pb-3.5 mb-5 border-b border-slate-100">
                    <div>
                      <h2 className="text-sm font-bold text-slate-900 tracking-wide uppercase">
                        Solutions & Application Directory
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Explore our complete suite of connected business, industrial, and field operations software
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={closeMenu}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                      aria-label="Close Solutions Menu"
                    >
                      <span>Close</span>
                      <X size={14} />
                    </button>
                  </div>

                  {/* Desktop/Laptop Clean Minimalist 4-Column Directory Grid (4x2 Card Layout) */}
                  <div className="solutions-directory-grid hidden lg:grid lg:grid-cols-4 gap-4 py-1">
                    {SOLUTION_CATEGORIES.map((cat, catIdx) => {
                      const config = SOLUTION_CATEGORY_CONFIG[cat.title] || {
                        icon: Layers,
                        color: 'text-slate-700',
                        dotColor: 'bg-slate-400',
                        topBar: 'border-t-slate-400',
                        badgeRing: 'ring-slate-200/80',
                        bg: 'bg-slate-50 border-slate-200/70',
                        headerBg: 'bg-slate-50/40',
                        arrowColor: 'text-slate-500',
                        hoverBorder: 'hover:border-slate-300'
                      };
                      const CatIcon = config.icon;

                      return (
                        <div
                          key={catIdx}
                          style={{ animationDelay: `${catIdx * 25}ms` }}
                          className={`animate-mega-card flex flex-col group/category min-w-0 rounded-2xl p-4 bg-white border border-slate-100 border-t-2 ${config.topBar} ${config.hoverBorder} hover:shadow-md transition-shadow duration-200`}
                        >
                          {/* Category Header with subtle tint */}
                          <div className={`flex items-center pb-2.5 mb-2.5 border-b border-slate-100/90 gap-2.5 -mx-4 -mt-4 px-4 pt-3.5 rounded-t-2xl ${config.headerBg}`}>
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border ring-1 ${config.badgeRing} ${config.bg} ${config.color} transition-transform duration-200 shadow-2xs`}>
                              <CatIcon className="w-4 h-4" />
                            </div>
                            <h3 className="text-[12.5px] font-extrabold tracking-wide text-slate-900 uppercase font-sans leading-tight">
                              {cat.title}
                            </h3>
                          </div>

                          {/* Associated Apps List with animated subpoints */}
                          <div className="space-y-0.5">
                            {cat.items.map((item, idx) => (
                              <div
                                key={idx}
                                onClick={() => handleAppItemClick(item.appId, 'solutions')}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    handleAppItemClick(item.appId, 'solutions');
                                  }
                                }}
                                className="group/item flex items-center justify-between py-1 px-2 -mx-2 rounded-lg hover:bg-slate-100/80 transition-all duration-200 cursor-pointer select-none min-w-0"
                                role="button"
                                tabIndex={0}
                              >
                                <div className="flex items-center gap-2 min-w-0 flex-1">
                                  <span className={`w-1.5 h-1.5 rounded-full ${config.dotColor || 'bg-slate-300'} group-hover/item:scale-125 transition-transform duration-200 shrink-0`} />
                                  <span className="text-[12.5px] font-medium text-slate-600 group-hover/item:text-slate-900 group-hover/item:translate-x-1.5 transition-all duration-200 truncate leading-tight">
                                    {item.name}
                                  </span>
                                </div>
                                <span className={`text-xs font-bold ${config.arrowColor} opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-200 shrink-0 pl-1`}>
                                  →
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Mobile Interactive Category Accordion (Targeted for mobile screens) */}
                  <div className="lg:hidden category-accordion-container w-full max-w-full min-w-0 box-border flex flex-col gap-2.5 sm:gap-3 py-1 sm:py-2">
                    {SOLUTION_CATEGORIES.map((cat, catIdx) => {
                      const isExpanded = activeCategoryIndex === catIdx;
                      const config = SOLUTION_CATEGORY_CONFIG[cat.title] || {
                        icon: Layers,
                        color: 'text-[#EF3A3E]',
                        bg: 'bg-red-50 border-red-200/70',
                        badgeText: `${cat.items.length} Apps`
                      };
                      const CatIcon = config.icon;

                      return (
                        <div
                          key={catIdx}
                          className={`category-accordion-card w-full max-w-full min-w-0 box-border rounded-xl border transition-all duration-200 overflow-hidden ${isExpanded
                            ? 'border-[#EF3A3E]/50 bg-white shadow-md shadow-[#EF3A3E]/5 ring-1 ring-[#EF3A3E]/20'
                            : 'border-slate-200/80 bg-white hover:border-slate-300 hover:shadow-xs'
                            }`}
                        >
                          {/* Clickable Category Header Trigger */}
                          <button
                            type="button"
                            onClick={() => setActiveCategoryIndex(isExpanded ? null : catIdx)}
                            className={`w-full max-w-full min-w-0 box-border flex items-center justify-between px-3.5 py-3 sm:px-5 sm:py-3.5 text-left cursor-pointer transition-colors select-none ${isExpanded ? 'bg-gradient-to-r from-[#FFF5F5] via-white to-white' : 'bg-white hover:bg-slate-50/70'
                              }`}
                            aria-expanded={isExpanded}
                            aria-controls={`solutions-cat-panel-${catIdx}`}
                          >
                            <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1 overflow-hidden">
                              <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 border ${config.bg} ${config.color} transition-transform duration-200 ${isExpanded ? 'scale-105' : ''}`}>
                                <CatIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </div>
                              <div className="flex flex-col min-w-0 flex-1 overflow-hidden">
                                <span className={`text-[12px] sm:text-[13.5px] font-bold tracking-wide uppercase transition-colors truncate block ${isExpanded ? 'text-[#EF3A3E]' : 'text-slate-900'
                                  }`}>
                                  {cat.title}
                                </span>
                                <span className="text-[10px] sm:text-[11px] text-slate-500 font-normal truncate block mt-0.5">
                                  {cat.title === 'CORE ERP & FINANCE'
                                    ? 'Enterprise Resource Planning, Accounting & Financial Operations'
                                    : `${cat.items.length} integrated modules & features`}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-2">
                              <span className={`text-[10px] sm:text-[11.5px] font-semibold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border transition-colors ${isExpanded
                                ? 'bg-[#EF3A3E] text-white border-[#EF3A3E]'
                                : 'bg-slate-100/80 text-slate-600 border-slate-200/80'
                                }`}>
                                {cat.items.length} Apps
                              </span>
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-200 ${isExpanded ? 'rotate-180 text-[#EF3A3E] bg-[#FFF5F5]' : 'text-slate-400 bg-slate-50'
                                }`}>
                                <ChevronDown size={16} />
                              </div>
                            </div>
                          </button>

                          {/* Expanded 6-Module Display Layout */}
                          {isExpanded && (
                            <div
                              id={`solutions-cat-panel-${catIdx}`}
                              className="w-full max-w-full min-w-0 box-border p-3 sm:p-4 bg-slate-50/60 border-t border-slate-100 animate-fadeIn"
                            >
                              {/* Subtitle / Description header inside expanded view */}
                              <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-slate-200/60 min-w-0">
                                <span className="text-[11px] sm:text-[12px] font-semibold text-slate-600 tracking-wide uppercase truncate min-w-0 flex-1">
                                  {cat.title === 'CORE ERP & FINANCE' ? 'Core ERP & Finance Modules (6 Applications)' : `${cat.title} Applications`}
                                </span>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveCategoryIndex(null);
                                  }}
                                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-[#EF3A3E] transition-colors px-2 py-0.5 rounded hover:bg-slate-200/50 cursor-pointer shrink-0"
                                >
                                  <span>Collapse</span>
                                  <X size={12} />
                                </button>
                              </div>

                              {/* Responsive Grid/List of the 6 Sub-Modules */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-2.5 w-full max-w-full box-border">
                                {cat.items.map((item, idx) => (
                                  <div
                                    key={idx}
                                    onClick={() => handleAppItemClick(item.appId, 'solutions')}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        handleAppItemClick(item.appId, 'solutions');
                                      }
                                    }}
                                    className="group/item flex items-center justify-between p-2.5 sm:p-3 rounded-xl bg-white border border-slate-200/90 hover:border-[#EF3A3E]/60 hover:bg-[#FFF5F5]/50 active:bg-[#FFF5F5] active:border-[#EF3A3E] hover:shadow-xs transition-all duration-150 cursor-pointer select-none active:scale-[0.99] min-w-0 box-border w-full"
                                    role="button"
                                    tabIndex={0}
                                  >
                                    <div className="flex items-center gap-2.5 min-w-0 flex-1 overflow-hidden">
                                      <span className="w-2 h-2 rounded-full bg-[#EF3A3E]/40 group-hover/item:bg-[#EF3A3E] group-hover/item:scale-125 transition-all shrink-0" />
                                      <span className="text-[12.5px] sm:text-[13px] font-medium text-slate-800 group-hover/item:text-[#EF3A3E] transition-colors truncate">
                                        {item.name}
                                      </span>
                                    </div>
                                    <ChevronRight size={14} className="text-slate-300 group-hover/item:text-[#EF3A3E] group-hover/item:translate-x-0.5 transition-all shrink-0 ml-2" />
                                  </div>
                                ))}
                              </div>

                              {/* Footer Action */}
                              <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex justify-end">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveCategoryIndex(null);
                                  }}
                                  className="inline-flex items-center gap-1.5 text-[11px] sm:text-[12px] font-semibold text-slate-500 hover:text-[#EF3A3E] transition-colors cursor-pointer py-1 px-2 rounded hover:bg-white"
                                >
                                  <ChevronUp size={14} />
                                  <span>Collapse Section</span>
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Bottom Utility Row (Exact Odoo Style for MarkG) */}
                  <div className="solutions-bottom-utility stagger-bottom w-full max-w-full min-w-0 box-border">
                    <div
                      onClick={() => { closeMenu(); handleSolutionNav('solutions'); }}
                      className="solutions-utility-link hover:text-slate-900 transition-colors min-w-0 box-border"
                    >
                      <Package size={16} className="solutions-utility-icon shrink-0" />
                      <span className="solutions-utility-text truncate">Connected Ecosystem Apps</span>
                    </div>
                    <div
                      onClick={() => { closeMenu(); onOpenExpertModal?.(); }}
                      className="solutions-utility-link hover:text-slate-900 transition-colors min-w-0 box-border"
                    >
                      <Edit3 size={16} className="solutions-utility-icon shrink-0" />
                      <span className="solutions-utility-text truncate">G Mark Studio & Custom ERP</span>
                    </div>
                    <div
                      onClick={() => { closeMenu(); handleSolutionNav('solutions'); }}
                      className="solutions-utility-link hover:text-slate-900 transition-colors min-w-0 box-border"
                    >
                      <Cloud size={16} className="solutions-utility-icon shrink-0" />
                      <span className="solutions-utility-text truncate">G Mark Edge & Cloud Platform</span>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* 2. TECHNOLOGY MEGA-MENU (AUTHENTIC MARKG ENTERPRISE TECH STACK) */}
            {activeMenu === 'technology' && (
              <div className="mega-menu-content-fade technology-mega-menu-wrapper" style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid #F1F5F9', borderBottom: '1px solid #E2E8F0' }}>
                {/* Mobile Navigation Header Bar */}
                <div className="mega-menu-mobile-nav-bar lg:hidden">
                  <button
                    type="button"
                    onClick={handleBackToMobileMenu}
                    className="mega-menu-nav-back-btn"
                    aria-label="Back to main navigation menu"
                  >
                    <ArrowLeft size={16} className="shrink-0 text-slate-600" />
                    <span>Back to Menu</span>
                  </button>
                  <div className="mega-menu-nav-right">
                    <span className="mega-menu-nav-badge">Technology</span>
                    <button
                      type="button"
                      onClick={closeMenu}
                      className="mega-menu-nav-close-btn"
                      aria-label="Close Technology Menu"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>

                <div className="technology-mega-menu-inner" style={{ maxWidth: '1240px', margin: '0 auto', backgroundColor: '#FFFFFF' }}>

                  {/* Desktop Tech Header */}
                  <div className="hidden lg:flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
                    <div>
                      <h2 className="text-sm font-bold text-slate-900 tracking-wide uppercase">
                        Enterprise Technology &amp; Cloud Stack
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Modern, scalable cloud architecture, real-time IoT connectivity, and enterprise automation engines
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={closeMenu}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                      aria-label="Close Technology Menu"
                    >
                      <span>Close</span>
                      <X size={14} />
                    </button>
                  </div>

                  {/* 3 Color-Coded Stationary Cards Grid (NO movement on hover) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 py-2">
                    {TECHNOLOGY_CATEGORIES.map((cat, catIdx) => {
                      const config = TECH_CATEGORY_CONFIG[cat.title] || {
                        icon: Server,
                        color: 'text-blue-600',
                        dotColor: 'bg-blue-500',
                        topBar: 'border-t-blue-500',
                        badgeRing: 'ring-blue-200/80',
                        bg: 'bg-blue-50 border-blue-200/70',
                        headerBg: 'bg-blue-50/40',
                        arrowColor: 'text-blue-600',
                        hoverBorder: 'hover:border-blue-200'
                      };
                      const CatIcon = config.icon;

                      return (
                        <div
                          key={catIdx}
                          style={{ animationDelay: `${catIdx * 35 + 150}ms` }}
                          className={`animate-mega-card flex flex-col min-w-0 rounded-2xl p-5 bg-white border border-slate-100 border-t-2 ${config.topBar} ${config.hoverBorder} shadow-sm hover:shadow-md transition-shadow duration-200`}
                        >
                          {/* Category Header with subtle pastel tint & NO repetitive pill */}
                          <div className={`flex items-center pb-3 mb-3 border-b border-slate-100/90 gap-2.5 -mx-5 -mt-5 px-5 pt-4 rounded-t-2xl ${config.headerBg}`}>
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border ring-1 ${config.badgeRing} ${config.bg} ${config.color} shadow-2xs`}>
                              <CatIcon className="w-4 h-4" />
                            </div>
                            <h3 className="text-xs sm:text-[13px] font-extrabold tracking-wide text-slate-900 uppercase font-sans leading-tight">
                              {cat.title}
                            </h3>
                          </div>

                          {/* Associated Tech Items (Only the individual subpoints animate on hover) */}
                          <div className="space-y-1">
                            {cat.items.map((item, idx) => (
                              <div
                                key={idx}
                                onClick={() => handleAppItemClick(item.appId, 'technology')}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    handleAppItemClick(item.appId, 'technology');
                                  }
                                }}
                                className="group/tech flex items-start justify-between gap-3 p-2.5 -mx-2.5 rounded-xl hover:bg-slate-50/90 transition-all duration-200 cursor-pointer select-none"
                                role="button"
                                tabIndex={0}
                              >
                                <div className="flex items-start gap-2.5 min-w-0 flex-1">
                                  <span className={`w-1.5 h-1.5 rounded-full ${config.dotColor} group-hover/tech:scale-125 transition-transform duration-200 shrink-0 mt-1.5`} />
                                  <div className="min-w-0 flex-1 group-hover/tech:translate-x-1.5 transition-transform duration-200">
                                    <span className="text-[13px] font-semibold text-slate-800 group-hover/tech:text-slate-950 transition-colors block leading-snug">
                                      {item.label}
                                    </span>
                                    <p className="text-[11.5px] text-slate-500 mt-0.5 line-clamp-2 leading-relaxed">
                                      {item.desc}
                                    </p>
                                  </div>
                                </div>
                                <span className={`text-xs font-bold ${config.arrowColor} opacity-0 -translate-x-1 group-hover/tech:opacity-100 group-hover/tech:translate-x-0 transition-all duration-200 shrink-0 mt-1 pl-1`}>
                                  →
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Bottom Highlight Pills (Interactive Sleek Row) */}
                  <div className="pt-4 mt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <div
                        onClick={() => { closeMenu(); handleSolutionNav('solutions'); }}
                        className="inline-flex items-center gap-2 bg-slate-50 hover:bg-rose-50/60 border border-slate-200/70 rounded-full px-4 py-1.5 transition-colors cursor-pointer text-slate-700 hover:text-slate-900 font-medium"
                      >
                        <Zap size={14} className="text-amber-500 shrink-0" />
                        <span>Live 50Hz Sensor Streams</span>
                      </div>
                      <div
                        onClick={() => { closeMenu(); onOpenExpertModal?.(); }}
                        className="inline-flex items-center gap-2 bg-slate-50 hover:bg-rose-50/60 border border-slate-200/70 rounded-full px-4 py-1.5 transition-colors cursor-pointer text-slate-700 hover:text-slate-900 font-medium"
                      >
                        <ShieldCheck size={14} className="text-emerald-500 shrink-0" />
                        <span>Enterprise Multi-Tenant Security</span>
                      </div>
                      <div
                        onClick={() => { closeMenu(); handleSolutionNav('solutions'); }}
                        className="inline-flex items-center gap-2 bg-slate-50 hover:bg-rose-50/60 border border-slate-200/70 rounded-full px-4 py-1.5 transition-colors cursor-pointer text-slate-700 hover:text-slate-900 font-medium"
                      >
                        <Cloud size={14} className="text-blue-500 shrink-0" />
                        <span>Open Third-Party Integrations</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => { closeMenu(); onOpenExpertModal?.(); }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FC787D] hover:text-[#E86368] transition-colors cursor-pointer"
                    >
                      <span>Explore Technical Architecture</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>

                </div>
              </div>
            )}

            {/* 3. INDUSTRIES MEGA-MENU (AUTHENTIC MARKG ENTERPRISE VERTICALS) */}
            {activeMenu === 'industries' && (
              <div className="mega-menu-content-fade industries-mega-menu-wrapper" style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid #F1F5F9', borderBottom: '1px solid #E2E8F0' }}>
                {/* Mobile Navigation Header Bar */}
                <div className="mega-menu-mobile-nav-bar lg:hidden">
                  <button
                    type="button"
                    onClick={handleBackToMobileMenu}
                    className="mega-menu-nav-back-btn"
                    aria-label="Back to main navigation menu"
                  >
                    <ArrowLeft size={16} className="shrink-0 text-slate-600" />
                    <span>Back to Menu</span>
                  </button>
                  <div className="mega-menu-nav-right">
                    <span className="mega-menu-nav-badge">Industries</span>
                    <button
                      type="button"
                      onClick={closeMenu}
                      className="mega-menu-nav-close-btn"
                      aria-label="Close Industries Menu"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>

                <div className="industries-mega-menu-inner" style={{ maxWidth: '1240px', margin: '0 auto', backgroundColor: '#FFFFFF' }}>

                  {/* Desktop Industry Header */}
                  <div className="hidden lg:flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
                    <div>
                      <h2 className="text-sm font-bold text-slate-900 tracking-wide uppercase">
                        Industry Verticals & Deployments
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Proven software solutions tailored for smart buildings, rural commerce, and manufacturing operations
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={closeMenu}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                      aria-label="Close Industries Menu"
                    >
                      <span>Close</span>
                      <X size={14} />
                    </button>
                  </div>

                  {/* Odoo-Inspired 3-Column Card Layout (Cards stay stationary, only subpoints animate) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 py-2">
                    {INDUSTRY_CATEGORIES.map((cat, catIdx) => {
                      const config = INDUSTRY_CATEGORY_CONFIG[cat.title] || {
                        icon: Building2,
                        color: 'text-sky-600',
                        dotColor: 'bg-sky-500',
                        topBar: 'border-t-sky-500',
                        badgeRing: 'ring-sky-200/80',
                        bg: 'bg-sky-50 border-sky-200/70',
                        headerBg: 'bg-sky-50/40',
                        arrowColor: 'text-sky-600',
                        hoverBorder: 'hover:border-sky-200'
                      };
                      const CatIcon = config.icon;

                      return (
                        <div
                          key={catIdx}
                          style={{ animationDelay: `${catIdx * 35 + 150}ms` }}
                          className={`animate-mega-card flex flex-col min-w-0 rounded-2xl p-5 bg-white border border-slate-100 border-t-2 ${config.topBar} ${config.hoverBorder} shadow-sm hover:shadow-md transition-shadow duration-200`}
                        >
                          {/* Category Header with subtle pastel tint & NO repetitive pill */}
                          <div className={`flex items-center pb-3 mb-3 border-b border-slate-100/90 gap-2.5 -mx-5 -mt-5 px-5 pt-4 rounded-t-2xl ${config.headerBg}`}>
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border ring-1 ${config.badgeRing} ${config.bg} ${config.color} shadow-2xs`}>
                              <CatIcon className="w-4 h-4" />
                            </div>
                            <h3 className="text-xs sm:text-[13px] font-extrabold tracking-wide text-slate-900 uppercase font-sans leading-tight">
                              {cat.title}
                            </h3>
                          </div>

                          {/* Associated Industry Items (Only the individual subpoints animate on hover) */}
                          <div className="space-y-1">
                            {cat.items.map((item, idx) => (
                              <div
                                key={idx}
                                onClick={() => handleAppItemClick(item.appId, 'industries')}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    handleAppItemClick(item.appId, 'industries');
                                  }
                                }}
                                className="group/ind flex items-start justify-between gap-3 p-2.5 -mx-2.5 rounded-xl hover:bg-slate-50/90 transition-all duration-200 cursor-pointer select-none"
                                role="button"
                                tabIndex={0}
                              >
                                <div className="flex items-start gap-2.5 min-w-0 flex-1">
                                  <span className={`w-1.5 h-1.5 rounded-full ${config.dotColor} group-hover/ind:scale-125 transition-transform duration-200 shrink-0 mt-1.5`} />
                                  <div className="min-w-0 flex-1 group-hover/ind:translate-x-1.5 transition-transform duration-200">
                                    <span className="text-[13px] font-semibold text-slate-800 group-hover/ind:text-slate-950 transition-colors block leading-snug">
                                      {item.label}
                                    </span>
                                    <p className="text-[11.5px] text-slate-500 mt-0.5 line-clamp-2 leading-relaxed">
                                      {item.desc}
                                    </p>
                                  </div>
                                </div>
                                <span className={`text-xs font-bold ${config.arrowColor} opacity-0 -translate-x-1 group-hover/ind:opacity-100 group-hover/ind:translate-x-0 transition-all duration-200 shrink-0 mt-1 pl-1`}>
                                  →
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Bottom Highlight Pills (Interactive Sleek Row) */}
                  <div className="pt-4 mt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <div
                        onClick={() => { closeMenu(); handleSolutionNav('solutions'); }}
                        className="inline-flex items-center gap-2 bg-slate-50 hover:bg-rose-50/60 border border-slate-200/70 rounded-full px-4 py-1.5 transition-colors cursor-pointer text-slate-700 hover:text-slate-900 font-medium"
                      >
                        <Building2 size={14} className="text-sky-500 shrink-0" />
                        <span>50+ Smart Facility Deployments</span>
                      </div>
                      <div
                        onClick={() => { closeMenu(); handleAppItemClick('gram-unnati'); }}
                        className="inline-flex items-center gap-2 bg-slate-50 hover:bg-rose-50/60 border border-slate-200/70 rounded-full px-4 py-1.5 transition-colors cursor-pointer text-slate-700 hover:text-slate-900 font-medium"
                      >
                        <Sprout size={14} className="text-emerald-500 shrink-0" />
                        <span>100k+ Farmers & Rural SHGs</span>
                      </div>
                      <div
                        onClick={() => { closeMenu(); handleAppItemClick('g-track'); }}
                        className="inline-flex items-center gap-2 bg-slate-50 hover:bg-rose-50/60 border border-slate-200/70 rounded-full px-4 py-1.5 transition-colors cursor-pointer text-slate-700 hover:text-slate-900 font-medium"
                      >
                        <Truck size={14} className="text-blue-500 shrink-0" />
                        <span>10M+ Live Fleet Trips Tracked</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => { closeMenu(); onOpenExpertModal?.(); }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FC787D] hover:text-[#E86368] transition-colors cursor-pointer"
                    >
                      <span>Explore Industry Deployments</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>

                </div>
              </div>
            )}

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            className="mobile-nav-drawer"
            role="dialog"
            aria-label="Mobile Navigation Menu"
          >
            <button
              type="button"
              onClick={() => handlePageNav('home')}
              className={`mobile-nav-link ${(currentPage === 'home' && !activeMenu) ? 'mobile-nav-link-active' : ''}`}
            >
              <span>Home</span>
            </button>
            <button
              type="button"
              onClick={() => { toggleMenu('solutions'); setMobileMenuOpen(false); }}
              className={`mobile-nav-link ${activeMenu === 'solutions' ? 'mobile-nav-link-active' : ''}`}
            >
              <span>Solutions</span>
              <span className="mobile-nav-badge">Directory →</span>
            </button>
            <button
              type="button"
              onClick={() => { toggleMenu('technology'); setMobileMenuOpen(false); }}
              className={`mobile-nav-link ${activeMenu === 'technology' ? 'mobile-nav-link-active' : ''}`}
            >
              <span>Technology</span>
              <span className="mobile-nav-badge">Stack →</span>
            </button>
            <button
              type="button"
              onClick={() => { toggleMenu('industries'); setMobileMenuOpen(false); }}
              className={`mobile-nav-link ${activeMenu === 'industries' ? 'mobile-nav-link-active' : ''}`}
            >
              <span>Industries</span>
              <span className="mobile-nav-badge">Verticals →</span>
            </button>
            <button
              type="button"
              onClick={() => handlePageNav('about')}
              className={`mobile-nav-link ${currentPage === 'about' ? 'mobile-nav-link-active' : ''}`}
            >
              <span>About</span>
            </button>
            <button
              type="button"
              onClick={() => handlePageNav('help')}
              className={`mobile-nav-link ${currentPage === 'help' ? 'mobile-nav-link-active' : ''}`}
            >
              <span>Help & Support</span>
            </button>
            <div className="mobile-nav-action-wrap space-y-2">
              <button
                type="button"
                onClick={() => { setMobileMenuOpen(false); onOpenExpertModal?.(); }}
                className="mobile-nav-action-btn"
              >
                <span>Contact Us</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <style>{`
        /* Smooth Slow Luxury Curtain Expansion */
        .mega-menu-wrapper {
          display: grid;
          width: 100% !important;
          max-width: 100vw !important;
          min-width: 0 !important;
          box-sizing: border-box !important;
          overflow: hidden !important;
          transition: 
            grid-template-rows 0.58s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.58s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .mega-menu-expanded {
          grid-template-rows: 1fr;
          opacity: 1;
          transform: translateY(0);
        }

        .mega-menu-collapsed {
          grid-template-rows: 0fr;
          opacity: 0;
          transform: translateY(-8px);
        }

        .mega-menu-inner {
          min-height: 0;
          min-width: 0 !important;
          width: 100% !important;
          max-width: 100% !important;
          box-sizing: border-box !important;
        }

        .mega-menu-content-fade {
          animation: contentGentleFade 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes contentGentleFade {
          0% {
            opacity: 0;
            transform: translateY(-12px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Staggered Column Cascade for Luxury Slow Reveal */
        .stagger-col-1 { animation: colGentleFade 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.08s backwards; }
        .stagger-col-2 { animation: colGentleFade 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.14s backwards; }
        .stagger-col-3 { animation: colGentleFade 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.20s backwards; }
        .stagger-bottom { animation: colGentleFade 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.26s backwards; }

        @keyframes colGentleFade {
          0% {
            opacity: 0;
            transform: translateY(-10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Odoo-style Grey Backdrop (Behind Header and Mega Menu) */
        .backdrop-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(15, 23, 42, 0.45);
          backdrop-filter: blur(2.5px);
          -webkit-backdrop-filter: blur(2.5px);
          z-index: 55;
          opacity: 0;
          pointer-events: none;
          touch-action: none;
          transition: opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .backdrop-visible {
          opacity: 1;
          pointer-events: auto;
        }

        /* ========================================================= */
        /* MOBILE NAVIGATION DRAWER RESPONSIVE STYLING */
        /* ========================================================= */
        .mobile-nav-drawer {
          background-color: #FFFFFF;
          border-top: 1px solid #E2E8F0;
          display: flex;
          flex-direction: column;
          position: relative;
          z-index: 62;
          box-shadow: 0 16px 36px -4px rgba(15, 23, 42, 0.12);
          width: 100%;
          box-sizing: border-box;
          max-height: calc(100vh - 64px);
          max-height: calc(100dvh - 64px);
          overflow-y: auto;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
          touch-action: pan-y;
          padding: 0.75rem 1rem max(1.25rem, calc(0.85rem + env(safe-area-inset-bottom, 0px)));
          gap: 0.3rem;
          animation: mobileNavDrawerSlideDown 0.25s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes mobileNavDrawerSlideDown {
          0% {
            opacity: 0;
            transform: translateY(-8px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .mobile-nav-drawer::-webkit-scrollbar {
          width: 4px;
        }
        .mobile-nav-drawer::-webkit-scrollbar-track {
          background: transparent;
        }
        .mobile-nav-drawer::-webkit-scrollbar-thumb {
          background: #CBD5E1;
          border-radius: 4px;
        }

        .mobile-nav-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.5rem 0.8rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.875rem;
          color: #1E293B;
          background-color: transparent;
          border: none;
          cursor: pointer;
          width: 100%;
          text-align: left;
          font-family: inherit;
          transition: background-color 0.15s ease, color 0.15s ease;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
          user-select: none;
        }

        .mobile-nav-link:hover,
        .mobile-nav-link:active {
          background-color: #F8FAFC;
          color: #0F172A;
        }

        .mobile-nav-link-active {
          font-weight: 700;
          color: #EF3A3E;
          background-color: #F1F5F9;
        }

        .mobile-nav-badge {
          font-size: 0.6875rem;
          font-weight: 600;
          padding: 1.5px 7px;
          border-radius: 9999px;
          background-color: #EBF3FC;
          color: #EF3A3E;
          flex-shrink: 0;
        }

        .mobile-nav-action-wrap {
          padding-top: 0.35rem;
          border-top: 1px solid #F1F5F9;
          margin-top: 0.25rem;
        }

        .mobile-nav-action-btn {
          width: 100%;
          padding: 0.55rem 1rem;
          border-radius: 9999px;
          background-color: #FC787D;
          color: #FFFFFF;
          font-weight: 600;
          font-size: 0.875rem;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(123, 88, 114, 0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-family: inherit;
          transition: background-color 0.15s ease, transform 0.1s ease;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
        }

        .mobile-nav-action-btn:hover {
          background-color: #6F4C66;
        }

        .mobile-nav-action-btn:active {
          transform: scale(0.98);
          background-color: #63435B;
        }

        @media (max-height: 680px) {
          .mobile-nav-drawer {
            padding: 0.85rem 1rem max(1.25rem, calc(0.85rem + env(safe-area-inset-bottom, 0px)));
            gap: 0.35rem;
          }
          .mobile-nav-link {
            padding: 0.55rem 0.85rem;
            font-size: 0.92rem;
          }
        }

        /* ========================================================= */
        /* UNIFIED INTERACTIVE CATEGORY ACCORDION (DESKTOP, TABLET & MOBILE) */
        /* ========================================================= */
        .category-accordion-container {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          width: 100%;
          box-sizing: border-box;
          padding: 0.5rem 0 1rem;
        }

        .category-accordion-card {
          background-color: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 10px;
          overflow: hidden;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
          box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);
        }

        .category-accordion-card-active {
          border-color: #CBD5E1;
          box-shadow: 0 4px 16px rgba(15, 23, 42, 0.07);
        }

        .category-accordion-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 0.85rem 1rem;
          background-color: #FFFFFF;
          border: none;
          cursor: pointer;
          font-family: inherit;
          text-align: left;
          user-select: none;
          -webkit-tap-highlight-color: transparent;
          transition: background-color 0.15s ease, color 0.15s ease;
        }

        .category-accordion-header:hover {
          background-color: #F8FAFC;
        }

        .category-accordion-card-active .category-accordion-header {
          background-color: #F8FAFC;
          border-bottom: 1px solid #F1F5F9;
        }

        .category-accordion-header:active {
          background-color: #F1F5F9;
        }

        .category-accordion-header-left {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          min-width: 0;
          flex: 1;
        }

        .category-accordion-accent-pip {
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          flex-shrink: 0;
        }

        .category-accordion-title {
          font-size: 0.82rem;
          font-weight: 700;
          color: #0F172A;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          line-height: 1.3;
          white-space: normal;
          word-break: break-word;
        }

        .category-accordion-header-right {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          flex-shrink: 0;
          margin-left: 0.5rem;
        }

        .category-accordion-count-badge {
          font-size: 0.72rem;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 9999px;
          background-color: #F1F5F9;
          color: #475569;
          border: 1px solid #E2E8F0;
          letter-spacing: 0.02em;
          white-space: nowrap;
        }

        .category-accordion-chevron {
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748B;
          transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .category-accordion-chevron-open {
          transform: rotate(180deg);
          color: #EF3A3E;
        }

        .category-accordion-body {
          background-color: #FFFFFF;
          padding: 0.75rem 1rem 0.85rem;
          animation: accordionContentFade 0.22s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes accordionContentFade {
          0% {
            opacity: 0;
            transform: translateY(-4px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Top header inside expanded body */
        .category-accordion-body-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 0.65rem;
          margin-bottom: 0.65rem;
          border-bottom: 1px solid #F1F5F9;
        }

        .category-accordion-body-subtitle {
          font-size: 0.76rem;
          font-weight: 500;
          color: #64748B;
          letter-spacing: 0.01em;
        }

        .category-close-top-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.74rem;
          font-weight: 600;
          color: #64748B;
          background-color: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 6px;
          padding: 3px 8px;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.15s ease;
          -webkit-tap-highlight-color: transparent;
        }

        .category-close-top-btn:hover {
          background-color: #F1F5F9;
          color: #0F172A;
          border-color: #CBD5E1;
        }

        .category-close-top-btn:active {
          transform: scale(0.96);
        }

        /* Simple App Items Grid (Solutions) */
        .category-items-grid-simple {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.35rem;
        }

        .category-item-simple-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.65rem 0.75rem;
          border-radius: 8px;
          cursor: pointer;
          user-select: none;
          -webkit-tap-highlight-color: transparent;
          background-color: #FFFFFF;
          border: 1px solid transparent;
          transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
        }

        .category-item-simple-row:hover,
        .category-item-simple-row:active {
          background-color: #F8FAFC;
          border-color: #E2E8F0;
        }

        .category-item-simple-name {
          font-size: 0.88rem;
          font-weight: 500;
          color: #334155;
          line-height: 1.4;
          transition: color 0.15s ease;
        }

        .category-item-simple-row:hover .category-item-simple-name {
          color: #EF3A3E;
        }

        .category-item-simple-arrow {
          color: #94A3B8;
          flex-shrink: 0;
          margin-left: 0.5rem;
          transition: transform 0.15s ease, color 0.15s ease;
        }

        .category-item-simple-row:hover .category-item-simple-arrow {
          color: #EF3A3E;
          transform: translateX(2px);
        }

        /* Detailed Items Grid (Technology & Industries) */
        .category-items-grid-detailed {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.45rem;
        }

        .category-item-detailed-row {
          display: flex;
          flex-direction: column;
          padding: 0.65rem 0.75rem;
          border-radius: 8px;
          cursor: pointer;
          user-select: none;
          -webkit-tap-highlight-color: transparent;
          background-color: #FFFFFF;
          border: 1px solid transparent;
          transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
        }

        .category-item-detailed-row:hover,
        .category-item-detailed-row:active {
          background-color: #F8FAFC;
          border-color: #E2E8F0;
        }

        .category-item-detailed-label {
          font-size: 0.88rem;
          font-weight: 600;
          color: #0F172A;
          line-height: 1.35;
          transition: color 0.15s ease;
        }

        .category-item-detailed-row:hover .category-item-detailed-label {
          color: #EF3A3E;
        }

        .category-item-detailed-desc {
          font-size: 0.76rem;
          color: #64748B;
          margin-top: 2px;
          line-height: 1.38;
        }

        /* Accordion Footer & Collapse Button */
        .category-accordion-footer {
          margin-top: 0.65rem;
          padding-top: 0.65rem;
          border-top: 1px dashed #E2E8F0;
          display: flex;
          justify-content: flex-end;
        }

        .category-accordion-close-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.76rem;
          font-weight: 600;
          color: #64748B;
          background-color: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 6px;
          padding: 4px 10px;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.15s ease;
          -webkit-tap-highlight-color: transparent;
        }

        .category-accordion-close-btn:hover {
          background-color: #F1F5F9;
          color: #0F172A;
          border-color: #CBD5E1;
        }

        .category-accordion-close-btn:active {
          transform: scale(0.96);
        }

        /* Mega menu links hover effect */
        .mega-menu-link:hover div:first-child {
          color: #EF3A3E !important;
          transform: translateX(4px);
        }
        .mega-menu-link div:first-child {
          transition: all 0.2s cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* Mobile Mega-Menu Top Navigation Control Bar */
        .mega-menu-mobile-nav-bar {
          display: none;
        }

        @media (max-width: 1023px) {
          .mega-menu-mobile-nav-bar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            position: sticky;
            top: 0;
            z-index: 30;
            background-color: #FFFFFF;
            border-bottom: 1px solid #E2E8F0;
            padding: 0.65rem 1rem;
            min-height: 52px;
            box-sizing: border-box;
            box-shadow: 0 1px 3px rgba(15, 23, 42, 0.03);
          }
          .mega-menu-nav-back-btn {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 0 14px;
            height: 38px;
            border-radius: 8px;
            border: 1px solid #CBD5E1;
            background-color: #FFFFFF;
            color: #1E293B;
            font-size: 0.85rem;
            font-weight: 500;
            white-space: nowrap !important;
            flex-shrink: 0;
            cursor: pointer;
            box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
            transition: all 0.15s ease;
            -webkit-tap-highlight-color: transparent;
            user-select: none;
          }
          .mega-menu-nav-back-btn:hover {
            background-color: #F8FAFC;
            border-color: #94A3B8;
            color: #0F172A;
          }
          .mega-menu-nav-back-btn:active {
            background-color: #F1F5F9;
            transform: scale(0.98);
          }
          .mega-menu-nav-right {
            display: flex;
            align-items: center;
            gap: 8px;
            flex-shrink: 0;
          }
          .mega-menu-nav-badge {
            font-size: 0.72rem;
            font-weight: 600;
            color: #EF3A3E;
            background-color: #F0F6FF;
            border: 1px solid #DBEAFE;
            padding: 3px 10px;
            border-radius: 9999px;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            white-space: nowrap;
          }
          .mega-menu-nav-close-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 34px;
            height: 34px;
            border-radius: 8px;
            border: 1px solid #E2E8F0;
            background-color: #FFFFFF;
            color: #64748B;
            cursor: pointer;
            transition: all 0.15s ease;
            -webkit-tap-highlight-color: transparent;
          }
          .mega-menu-nav-close-btn:hover {
            background-color: #F8FAFC;
            color: #0F172A;
            border-color: #CBD5E1;
          }
          .mega-menu-nav-close-btn:active {
            background-color: #F1F5F9;
            transform: scale(0.96);
          }
        }

        /* Wrappers */
        .solutions-mega-menu-wrapper,
        .technology-mega-menu-wrapper,
        .industries-mega-menu-wrapper {
          width: 100% !important;
          max-width: 100vw !important;
          min-width: 0 !important;
          box-sizing: border-box !important;
          overflow-x: hidden !important;
          background-color: #FFFFFF;
        }

        .solutions-mega-menu-inner,
        .technology-mega-menu-inner,
        .industries-mega-menu-inner {
          width: 100% !important;
          max-width: 1240px !important;
          min-width: 0 !important;
          box-sizing: border-box !important;
        }

        .category-accordion-container {
          width: 100% !important;
          max-width: 100% !important;
          min-width: 0 !important;
          box-sizing: border-box !important;
        }

        .category-accordion-card {
          width: 100% !important;
          max-width: 100% !important;
          min-width: 0 !important;
          box-sizing: border-box !important;
        }

        .solutions-bottom-utility,
        .technology-bottom-utility,
        .industries-bottom-utility {
          box-sizing: border-box !important;
          width: 100% !important;
          max-width: 100% !important;
          min-width: 0 !important;
        }

        .solutions-utility-link,
        .technology-utility-link,
        .industries-utility-link {
          display: flex;
          align-items: center;
          cursor: pointer;
          user-select: none;
          transition: all 0.15s ease;
          -webkit-tap-highlight-color: transparent;
        }

        .solutions-utility-icon,
        .technology-utility-icon,
        .industries-utility-icon {
          color: #475569;
          flex-shrink: 0;
        }

        .solutions-utility-text,
        .technology-utility-text,
        .industries-utility-text {
          font-weight: 500;
        }

        /* ========================================================= */
        /* RESPONSIVE BREAKPOINTS (DESKTOP, TABLET, MOBILE) */
        /* ========================================================= */

        /* Desktop Breakpoint (>= 1024px) */
        @media (min-width: 1024px) {
          .solutions-mega-menu-wrapper,
          .technology-mega-menu-wrapper,
          .industries-mega-menu-wrapper {
            max-height: calc(100vh - 72px);
            max-height: calc(100dvh - 72px);
            overflow-y: auto;
            overscroll-behavior: contain;
          }
          .solutions-mega-menu-wrapper::-webkit-scrollbar,
          .technology-mega-menu-wrapper::-webkit-scrollbar,
          .industries-mega-menu-wrapper::-webkit-scrollbar {
            width: 5px;
          }
          .solutions-mega-menu-wrapper::-webkit-scrollbar-track,
          .technology-mega-menu-wrapper::-webkit-scrollbar-track,
          .industries-mega-menu-wrapper::-webkit-scrollbar-track {
            background: transparent;
          }
          .solutions-mega-menu-wrapper::-webkit-scrollbar-thumb,
          .technology-mega-menu-wrapper::-webkit-scrollbar-thumb,
          .industries-mega-menu-wrapper::-webkit-scrollbar-thumb {
            background: #CBD5E1;
            border-radius: 4px;
          }

          .solutions-mega-menu-inner,
          .technology-mega-menu-inner,
          .industries-mega-menu-inner {
            padding: 1.75rem 2rem 2rem;
            max-width: 1240px !important;
          }

          .solutions-directory-grid {
            display: grid !important;
          }

          .category-accordion-container {
            display: none !important;
          }

          .category-accordion-card {
            border-radius: 10px;
          }

          .category-accordion-header {
            padding: 0.95rem 1.25rem;
          }

          .category-accordion-title {
            font-size: 0.85rem;
            letter-spacing: 0.06em;
          }

          .category-accordion-count-badge {
            font-size: 0.74rem;
            padding: 2px 10px;
          }

          .category-accordion-body {
            padding: 1rem 1.25rem 1.15rem;
          }

          .category-accordion-body-subtitle {
            font-size: 0.8rem;
          }

          .category-close-top-btn {
            font-size: 0.76rem;
            padding: 4px 10px;
          }

          /* Solutions 3 columns on desktop */
          .category-items-grid-simple {
            grid-template-columns: repeat(3, 1fr);
            gap: 0.65rem 0.85rem;
          }

          .category-item-simple-row {
            padding: 0.7rem 0.85rem;
            background-color: #F8FAFC;
            border: 1px solid #F1F5F9;
          }

          .category-item-simple-row:hover {
            background-color: #FFFFFF;
            border-color: #CBD5E1;
            box-shadow: 0 3px 10px rgba(15, 23, 42, 0.05);
            transform: translateY(-1px);
          }

          /* Technology & Industries 2 columns on desktop */
          .category-items-grid-detailed {
            grid-template-columns: repeat(2, 1fr);
            gap: 0.75rem 1rem;
          }

          .category-item-detailed-row {
            padding: 0.8rem 1rem;
            background-color: #F8FAFC;
            border: 1px solid #F1F5F9;
          }

          .category-item-detailed-row:hover {
            background-color: #FFFFFF;
            border-color: #CBD5E1;
            box-shadow: 0 3px 10px rgba(15, 23, 42, 0.05);
            transform: translateY(-1px);
          }

          .category-item-detailed-label {
            font-size: 0.9rem;
          }

          .category-item-detailed-desc {
            font-size: 0.78rem;
          }

          .category-accordion-footer {
            margin-top: 0.85rem;
            padding-top: 0.75rem;
          }

          .category-accordion-close-btn {
            font-size: 0.78rem;
            padding: 5px 12px;
          }

          .solutions-bottom-utility,
          .technology-bottom-utility,
          .industries-bottom-utility {
            margin-top: 1.75rem;
            padding-top: 1.25rem;
            border-top: 1px solid #EDF2F7;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 3.5rem;
            flex-wrap: wrap;
            font-size: 0.88rem;
            color: #475569;
          }

          .solutions-utility-link,
          .technology-utility-link,
          .industries-utility-link {
            gap: 0.45rem;
          }

          .solutions-utility-link:hover,
          .technology-utility-link:hover,
          .industries-utility-link:hover {
            color: #0F172A;
          }
        }

        /* Tablet Breakpoint (640px to 1023px) */
        @media (min-width: 640px) and (max-width: 1023px) {
          .solutions-directory-grid {
            display: none !important;
          }

          .category-accordion-container {
            display: flex !important;
          }
          .solutions-mega-menu-wrapper,
          .technology-mega-menu-wrapper,
          .industries-mega-menu-wrapper {
            max-height: calc(100vh - 64px);
            max-height: calc(100dvh - 64px);
            overflow-y: auto;
            overscroll-behavior: contain;
            -webkit-overflow-scrolling: touch;
          }

          .solutions-mega-menu-inner,
          .technology-mega-menu-inner,
          .industries-mega-menu-inner {
            padding: 1.5rem 1.25rem;
            max-width: 768px !important;
          }

          .category-items-grid-simple {
            grid-template-columns: repeat(2, 1fr);
            gap: 0.5rem;
          }

          .category-items-grid-detailed {
            grid-template-columns: repeat(2, 1fr);
            gap: 0.65rem;
          }

          .solutions-bottom-utility,
          .technology-bottom-utility,
          .industries-bottom-utility {
            margin-top: 1.5rem;
            padding-top: 1.15rem;
            border-top: 1px solid #EDF2F7;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 2rem;
            flex-wrap: wrap;
            font-size: 0.88rem;
            color: #475569;
          }

          .solutions-utility-link,
          .technology-utility-link,
          .industries-utility-link {
            gap: 0.45rem;
          }
        }

        /* Mobile (< 640px) */
        @media (max-width: 639px) {
          .solutions-directory-grid {
            display: none !important;
          }

          .category-accordion-container {
            display: flex !important;
          }
          .solutions-mega-menu-wrapper,
          .technology-mega-menu-wrapper,
          .industries-mega-menu-wrapper {
            max-height: calc(100vh - 64px);
            max-height: calc(100dvh - 64px);
            overflow-y: auto;
            overscroll-behavior: contain;
            -webkit-overflow-scrolling: touch;
          }

          .solutions-mega-menu-wrapper::-webkit-scrollbar,
          .technology-mega-menu-wrapper::-webkit-scrollbar,
          .industries-mega-menu-wrapper::-webkit-scrollbar {
            width: 4px;
          }
          .solutions-mega-menu-wrapper::-webkit-scrollbar-track,
          .technology-mega-menu-wrapper::-webkit-scrollbar-track,
          .industries-mega-menu-wrapper::-webkit-scrollbar-track {
            background: transparent;
          }
          .solutions-mega-menu-wrapper::-webkit-scrollbar-thumb,
          .technology-mega-menu-wrapper::-webkit-scrollbar-thumb,
          .industries-mega-menu-wrapper::-webkit-scrollbar-thumb {
            background: #CBD5E1;
            border-radius: 4px;
          }

          .solutions-mega-menu-inner,
          .technology-mega-menu-inner,
          .industries-mega-menu-inner {
            padding: 0.65rem 0.6rem 1.5rem;
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
          }

          .category-accordion-container {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
            gap: 0.55rem;
          }

          .category-accordion-card {
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
          }

          .category-accordion-container {
            gap: 0.55rem;
          }

          .category-accordion-header {
            padding: 0.8rem 0.85rem;
          }

          .category-accordion-body {
            padding: 0.65rem 0.65rem 0.75rem;
          }

          .category-items-grid-simple {
            grid-template-columns: 1fr;
            gap: 0.25rem;
          }

          .category-items-grid-detailed {
            grid-template-columns: 1fr;
            gap: 0.4rem;
          }

          .solutions-bottom-utility,
          .technology-bottom-utility,
          .industries-bottom-utility {
            margin-top: 1.5rem;
            padding-top: 1.15rem;
            border-top: 1px solid #EDF2F7;
            display: flex;
            flex-direction: column;
            gap: 0.625rem;
            align-items: stretch;
          }

          .solutions-utility-link,
          .technology-utility-link,
          .industries-utility-link {
            gap: 0.625rem;
            padding: 0.65rem 0.85rem;
            border-radius: 8px;
            background-color: #F8FAFC;
            border: 1px solid #F1F5F9;
            color: #334155;
            font-size: 0.86rem;
          }

          .solutions-utility-link:active,
          .solutions-utility-link:hover,
          .technology-utility-link:active,
          .technology-utility-link:hover,
          .industries-utility-link:active,
          .industries-utility-link:hover {
            background-color: #F1F5F9;
            color: #0F172A;
          }

          .solutions-utility-icon,
          .technology-utility-icon,
          .industries-utility-icon {
            color: #EF3A3E;
          }
        }

        @media (max-width: 900px) {
          .mega-menu-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 1.5rem !important;
          }
        }
        @media (max-width: 600px) {
          .mega-menu-grid {
            grid-template-columns: 1fr !important;
          }
        }

        /* Navbar Header & Brand Logo Responsive Styling */
        .nav-header-full {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 1.75rem;
          box-sizing: border-box;
        }

        .nav-header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 62px;
          position: relative;
          width: 100%;
        }

        .nav-logo-wrap {
          display: flex;
          align-items: center;
          cursor: pointer;
          z-index: 10;
          user-select: none;
          padding: 3px 0;
          transition: opacity 0.2s ease, transform 0.15s ease;
        }
        .nav-logo-wrap:hover {
          opacity: 0.88;
        }
        .nav-logo-wrap:active {
          transform: scale(0.98);
        }

        .nav-logo-img {
          height: 27px;
          width: auto;
          max-width: 135px;
          object-fit: contain;
          display: block;
          transition: height 0.2s ease, max-width 0.2s ease;
        }

        /* ========================================================================= */
        /* ODOO-STYLE CLEAN ENTERPRISE HEADER STYLES */
        /* ========================================================================= */

        /* Desktop Nav Link Container */
        .desktop-nav {
          display: none;
          align-items: center;
          gap: 0.25rem;
          margin: 0;
          padding: 0;
        }

        /* Minimalist Nav Links (Clean text, no button box on hover) */
        .nav-link-odoo {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.5rem 0.75rem;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          font-size: 14.5px;
          font-weight: 500;
          letter-spacing: -0.012em;
          color: #475569;
          background: transparent !important;
          border: none;
          outline: none;
          border-radius: 6px;
          cursor: pointer;
          user-select: none;
          transition: color 0.15s ease, background-color 0.15s ease;
          line-height: 1.25;
          -webkit-font-smoothing: antialiased;
        }

        .nav-link-odoo:hover,
        .nav-link-odoo:focus,
        .nav-link-odoo:focus-visible {
          color: #F45D5D;
          background: rgba(244, 93, 93, 0.04) !important;
          outline: none;
        }

        .nav-link-odoo:active {
          color: #E84E4E;
          background: rgba(244, 93, 93, 0.08) !important;
        }

        .nav-link-odoo-active {
          color: #F45D5D !important;
          font-weight: 600 !important;
          letter-spacing: -0.012em;
          background: #FFF1F2 !important; /* bg-rose-50 */
        }

        /* Smooth Rotating Chevron for Dropdown Links */
        .nav-link-chevron {
          color: #94A3B8;
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), color 0.15s ease;
        }

        .nav-link-odoo:hover .nav-link-chevron {
          color: #F45D5D;
        }

        .nav-link-odoo-active .nav-link-chevron {
          color: #F45D5D;
        }

        .nav-link-chevron-open {
          transform: rotate(180deg);
          color: #F45D5D !important;
        }

        /* Odoo Right Actions Group */
        .desktop-nav-actions {
          display: none;
          align-items: center;
          gap: 0.75rem;
        }

        .nav-action-text-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.45rem 0.75rem;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: -0.01em;
          color: #475569;
          background: transparent !important;
          border: none;
          outline: none;
          border-radius: 6px;
          cursor: pointer;
          transition: color 0.15s ease, background-color 0.15s ease;
          -webkit-font-smoothing: antialiased;
        }

        .nav-action-text-btn:hover,
        .nav-action-text-btn:focus,
        .nav-action-text-btn:active {
          color: #F45D5D;
          background: rgba(244, 93, 93, 0.04) !important;
          outline: none;
        }

        .nav-action-primary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.375rem;
          padding: 0.55rem 1.25rem;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: #FFFFFF;
          background-color: #F45D5D; /* G-Mark Reddish Coral */
          border: 1px solid transparent;
          border-radius: 8px;
          cursor: pointer;
          transition: background-color 0.15s ease, transform 0.12s ease, box-shadow 0.15s ease;
          box-shadow: 0 4px 14px rgba(244, 93, 93, 0.25);
          -webkit-font-smoothing: antialiased;
        }

        .nav-action-primary-btn:hover {
          background-color: #E84E4E;
          box-shadow: 0 6px 20px rgba(244, 93, 93, 0.35);
          transform: translateY(-1px);
        }

        .nav-action-primary-btn:active {
          transform: scale(0.98);
        }

        /* Mobile Nav Toggle Button */
        .mobile-nav-toggle-wrap {
          display: flex;
          align-items: center;
        }

        .mobile-nav-toggle-odoo {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
          color: #1E293B;
          background: transparent !important;
          border: none !important;
          border-radius: 0 !important;
          box-shadow: none !important;
          outline: none !important;
          cursor: pointer;
          transition: color 0.15s ease, opacity 0.15s ease;
        }

        .mobile-nav-toggle-odoo:hover {
          background-color: transparent !important;
          color: #0F172A;
          border: none !important;
          box-shadow: none !important;
        }

        .mobile-nav-toggle-odoo:active {
          background-color: transparent !important;
          opacity: 0.7;
          border: none !important;
          box-shadow: none !important;
        }

        /* Desktop Nav Breakpoint (>= 1024px) */
        @media (min-width: 1024px) {
          .desktop-nav {
            display: flex !important;
          }
          .desktop-nav-actions {
            display: flex !important;
          }
          .mobile-nav-toggle-wrap {
            display: none !important;
          }
        }

        /* Tablet Nav Breakpoint (< 1024px) */
        @media (max-width: 1023px) {
          .nav-header-full {
            padding: 0 1.25rem;
          }
          .nav-header-inner {
            min-height: 58px;
          }
          .nav-logo-img {
            height: 24px;
            max-width: 120px;
          }
          .desktop-nav {
            display: none !important;
          }
          .desktop-nav-actions {
            display: none !important;
          }
          .mobile-nav-toggle-wrap {
            display: flex !important;
          }
        }

        /* Mobile Screen Breakpoint (< 640px) */
        @media (max-width: 639px) {
          .nav-header-full {
            padding: 0 1rem;
          }
          .nav-header-inner {
            min-height: 54px;
          }
          .nav-logo-img {
            height: 18px;
            max-width: 90px;
          }
        }

        /* Very Small Screens (< 360px) */
        @media (max-width: 359px) {
          .nav-header-full {
            padding: 0 0.75rem;
          }
          .nav-logo-img {
            height: 16px;
            max-width: 80px;
          }
        }

        /* Adaptive Sticky Sub-Navbars on detail pages when header hides/reveals */
        .sticky-subnav-ribbon {
          transition: top 0.32s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        html[data-nav-hidden="true"] .sticky-subnav-ribbon {
          top: 0px !important;
        }
      `}</style>
    </>
  );
}
