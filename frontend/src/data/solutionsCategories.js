import {
  Building2,
  Wrench,
  Zap,
  BookOpen,
  FileSpreadsheet,
  ShoppingCart,
  Warehouse,
  Landmark,
  Cpu,
  Radio,
  Droplets,
  Flame,
  Waves,
  Activity,
  Truck,
  MapPin,
  QrCode,
  Route,
  Building,
  KeyRound,
  Navigation,
  UserCheck,
  Map,
  ClipboardList,
  ShieldCheck,
  Sprout,
  Store,
  Package,
  BarChart3,
  Layers,
  Wallet,
  Kanban,
  GitBranch,
  Calendar,
  Clock,
  LayoutDashboard,
  RefreshCw,
  BellRing,
  Database,
  FolderLock,
  Webhook,
  Cloud
} from 'lucide-react';

export const SOLUTION_CATEGORIES_DATA = {
  '4m-smart-maintenance': {
    slug: '4m-smart-maintenance',
    badge: '4M SMART MAINTENANCE · INDUSTRIAL CMMS SUITE',
    titlePrefix: 'Unified ',
    highlight: '4M Smart Maintenance',
    titleSuffix: ' Operations',
    subtitle: 'Eliminate unplanned downtime with preventive maintenance schedules, digital SOPs, spare-parts control, and real-time machine health.',
    externalAppUrl: 'https://4mindia.com/login',
    externalAppLabel: 'Get Started with 4M',
    ctaTheme: 'red-crimson',
    demoSolutionArea: 'Smart Maintenance (CMMS) - Demo Request',
    demoMessage: 'Requesting a live demo of Smart Maintenance (CMMS).',
    benefits: [
      {
        pill: 'Uptime Impact',
        title: '42% Less Unplanned Downtime',
        desc: 'Prevent critical breakdowns with runtime-triggered PM schedules.',
        icon: Activity,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80'
      },
      {
        pill: 'Faster MTTR',
        title: '-38% Faster Breakdown Repair',
        desc: 'Dispatch technicians with mobile QR asset history and spare availability.',
        icon: Clock,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80'
      },
      {
        pill: 'Shop-Floor Proof',
        title: '100% Digital SOP & Audit Trail',
        desc: 'Enforce photo-verified checklists and shift handovers on every machine.',
        icon: ClipboardList,
        borderTop: 'border-t-amber-500',
        iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80'
      },
      {
        pill: 'Enterprise Ready',
        title: 'ISO 55000 Maintenance Standards',
        desc: 'Maintain complete asset lifecycle, calibration, and compliance logs.',
        icon: ShieldCheck,
        borderTop: 'border-t-rose-500',
        iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-rose-600 border-rose-200/80'
      }
    ],
    modules: [
      {
        id: 'cmms-suite',
        shortLabel: '4M Smart CMMS Core',
        shortDesc: 'Man, Machine, Material & Method',
        icon: Wrench,
        badge: 'Core CMMS',
        title: '4M Smart CMMS Core',
        description: 'Centralized work orders, QR asset registry, and automated technician dispatch across every plant.',
        workflow: [
          'Scan machine QR code to log breakdown or inspection',
          'Auto-assign work order to certified shift technician',
          'Close ticket with spare-part consumption and sign-off'
        ],
        capabilities: [
          'Unified asset hierarchy & QR equipment tagging',
          'Automated breakdown & preventive work-order routing',
          'Live technician assignment and SLA tracking'
        ],
        metrics: [
          { label: 'Work Order Closure', value: '3.2x Faster' },
          { label: 'Asset Coverage', value: '100%' }
        ]
      },
      {
        id: 'machine-health-mtbf',
        shortLabel: 'Machine Health & MTBF/MTTR',
        shortDesc: 'Live Uptime & Telemetry',
        icon: Activity,
        badge: 'Reliability',
        title: 'Machine Health & MTBF/MTTR',
        description: 'Real-time MTBF, MTTR, and OEE monitoring across production lines with early anomaly alerts.',
        workflow: [
          'Stream runtime & stoppage events from shop-floor machines',
          'Compute live MTBF, MTTR, and shift-wise OEE',
          'Trigger early alerts before critical component failure'
        ],
        capabilities: [
          'Automated MTBF and MTTR calculation per machine',
          'Live shift-wise OEE and downtime reason coding',
          'Early anomaly alerts before critical failures'
        ],
        metrics: [
          { label: 'OEE Gain', value: '+18%' },
          { label: 'Unplanned Stops', value: '-42%' }
        ]
      },
      {
        id: 'preventive-maintenance',
        shortLabel: 'Preventive Maintenance',
        shortDesc: 'Run-Hour Auto-Scheduling',
        icon: Calendar,
        badge: 'Zero Breakdown',
        title: 'Preventive Maintenance',
        description: 'Calendar, meter-based, and runtime-triggered PM schedules with automated spare reservation.',
        workflow: [
          'Define calendar or running-hour PM intervals per asset',
          'Auto-generate PM work orders and reserve required spares',
          'Verify completion with digital sign-off and audit logs'
        ],
        capabilities: [
          'Time-based and running-hour PM triggers',
          'Automated pre-maintenance spare reservation',
          'Compliance audit trail for ISO & safety'
        ],
        metrics: [
          { label: 'PM Compliance', value: '98.4%' },
          { label: 'Schedule Drift', value: '< 2%' }
        ]
      },
      {
        id: 'digital-sops-checklists',
        shortLabel: 'Digital SOPs & Checklists',
        shortDesc: 'Photo-Verified Shop Floor',
        icon: ClipboardList,
        badge: 'Standardized',
        title: 'Digital SOPs & Checklists',
        description: 'Mobile step-by-step inspection checklists with mandatory photo proof and offline support.',
        workflow: [
          'Open shift-handover or safety checklist on mobile',
          'Capture mandatory photos and parameter readings',
          'Sync verified audit trail to plant leadership'
        ],
        capabilities: [
          'Interactive shift-handover & safety checklists',
          'Mandatory photo capture and sign-off stamps',
          'Offline-ready mobile execution on the shop floor'
        ],
        metrics: [
          { label: 'Audit Readiness', value: '100%' },
          { label: 'Paperwork Saved', value: '100%' }
        ]
      },
      {
        id: 'spare-parts-inventory',
        shortLabel: 'Spare Parts & Inventory',
        shortDesc: 'Min-Max Reorder Control',
        icon: Package,
        badge: 'Zero Stockout',
        title: 'Spare Parts & Inventory',
        description: 'Min-max stock alerts, vendor POs, and barcode-tracked part consumption per asset.',
        workflow: [
          'Scan spare part barcode against active work order',
          'Auto-deduct store stock and update asset maintenance cost',
          'Trigger reorder-level alerts when min stock is reached'
        ],
        capabilities: [
          'Barcode/QR issue & return tracking per work order',
          'Automated reorder-level alerts for critical spares',
          'Cost-per-machine spare consumption analytics'
        ],
        metrics: [
          { label: 'Stockout Rate', value: '0.2%' },
          { label: 'Holding Cost', value: '-24%' }
        ]
      },
      {
        id: 'downtime-reduction-engine',
        shortLabel: 'Downtime Reduction Engine',
        shortDesc: 'Root-Cause Pareto Analytics',
        icon: Zap,
        badge: 'Analytics',
        title: 'Downtime Reduction Engine',
        description: 'Root-cause Pareto analysis and recurring failure elimination across shifts and plants.',
        workflow: [
          'Tag every stoppage with standardized 5-Why root causes',
          'Rank top-10 bottleneck machines by downtime hours',
          'Track corrective actions to permanently eliminate repeats'
        ],
        capabilities: [
          '5-Why and root-cause tagging on every breakdown',
          'Top-10 recurring bottleneck machine reports',
          'Shift-level escalation workflows to plant heads'
        ],
        metrics: [
          { label: 'MTTR Drop', value: '-38%' },
          { label: 'ROI Window', value: '< 90 Days' }
        ]
      }
    ]
  },
  'core-erp-finance': {
    slug: 'core-erp-finance',
    badge: 'Core ERP & Finance · Enterprise Suite',
    titlePrefix: 'Unified ',
    highlight: 'Core ERP & Finance',
    titleSuffix: ' Operations',
    subtitle: 'Unified accounting, GST billing, multi-warehouse stock, and automated plant & pump telemetry in one real-time ledger.',
    externalAppUrl: 'https://www.bizdrona.com/landing',
    externalAppLabel: 'Get Started with BizDrona',
    ctaTheme: 'emerald',
    demoSolutionArea: 'Core ERP & Finance Operations (BizDrona) - Demo Request',
    demoMessage: 'Requesting a live demo of Core ERP & Finance Operations (BizDrona).',
    benefits: [
      {
        pill: 'Ledger Accuracy',
        title: '100% Balanced Books',
        desc: 'Automated double-entry posting across every sale, purchase, and journal entry.',
        icon: BookOpen,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80'
      },
      {
        pill: 'Tax Compliance',
        title: '1-Click GST & E-Way',
        desc: 'Generate IRN, QR codes, e-way bills, and GSTR-ready exports without manual entry.',
        icon: FileSpreadsheet,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80'
      },
      {
        pill: 'Stock Control',
        title: 'Multi-Warehouse Sync',
        desc: 'Track batch numbers, expiry dates, and inter-branch stock transfers live.',
        icon: Warehouse,
        borderTop: 'border-t-amber-500',
        iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80'
      },
      {
        pill: 'Cashflow Visibility',
        title: 'Live Branch Cashflow',
        desc: 'Monitor receivables, payables, and bank reconciliations across every branch.',
        icon: Landmark,
        borderTop: 'border-t-rose-500',
        iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/80'
      }
    ],
    modules: [
      {
        id: 'erp-core',
        pill: 'Unified Core',
        title: 'Enterprise ERP Core',
        subtitle: 'Multi-Branch Control',
        summary: 'Connect finance, inventory, procurement, and sales teams on one unified operational backbone.',
        icon: Building2,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
        metrics: [
          { label: 'Month-End Close', value: '3x Faster' },
          { label: 'Branch Sync', value: 'Real-Time' },
          { label: 'Audit Trail', value: '100% Logged' }
        ],
        workflow: [
          'Configure company branches, cost centers, and role-based approval rules.',
          'Auto-sync sales, purchase, and stock movements into central financial reports.',
          'Review consolidated P&L, balance sheet, and cashflow from one dashboard.'
        ],
        capabilities: [
          'Multi-company & multi-branch consolidation with role permissions',
          'Automated approval workflows for POs, discounts, and credit notes',
          'Real-time executive KPIs for revenue, margin, and working capital',
          'Immutable audit logs tracking every document edit and user action'
        ]
      },
      {
        id: 'accounting',
        pill: 'General Ledger',
        title: 'Double-Entry Accounting',
        subtitle: 'Automated Ledgers',
        summary: 'Automate journal entries, trial balances, and bank reconciliations with zero manual spreadsheets.',
        icon: BookOpen,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
        metrics: [
          { label: 'Posting Accuracy', value: '100% Balanced' },
          { label: 'Reconciliation', value: '-70% Time' },
          { label: 'Ledger Depth', value: 'Unlimited' }
        ],
        workflow: [
          'Every invoice, receipt, and expense posts automatically to debit/credit ledgers.',
          'Import bank statements to auto-match customer payments and vendor payouts.',
          'Export CA-ready trial balances, P&L, and balance sheets in one click.'
        ],
        capabilities: [
          'Automated chart of accounts with customizable cost-center tagging',
          'Bank statement import with smart payment-to-invoice matching',
          'Aging analysis for customer receivables and vendor payables',
          'Period-locking controls to protect finalized financial quarters'
        ]
      },
      {
        id: 'gst-eway',
        pill: 'Tax & E-Invoicing',
        title: 'GST & E-Way Invoicing',
        subtitle: 'IRP & Portal Sync',
        summary: 'Generate compliant e-invoices, IRN QR codes, and e-way bills directly from your billing screen.',
        icon: FileSpreadsheet,
        borderTop: 'border-t-amber-500',
        iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80',
        metrics: [
          { label: 'IRN Generation', value: '< 2 Sec' },
          { label: 'GSTR Accuracy', value: '99.9%' },
          { label: 'Manual Re-Entry', value: 'Zero' }
        ],
        workflow: [
          'Create a sales invoice with auto-calculated CGST, SGST, or IGST slabs.',
          'Push directly to the IRP portal to embed the signed IRN and QR code.',
          'Generate matching e-way bills and download GSTR-1 / GSTR-3B summaries.'
        ],
        capabilities: [
          'Direct IRP integration for instant IRN and QR-code generation',
          'One-click e-way bill creation with transporter ID & vehicle details',
          'HSN/SAC code validation and automated tax-slab determination',
          'GSTR-1, GSTR-2B reconciliation, and GSTR-3B summary exports'
        ]
      },
      {
        id: 'sales-purchase',
        pill: 'Order-to-Cash',
        title: 'Sales & Purchase Orders',
        subtitle: 'Quotes to Bills',
        summary: 'Streamline quotations, sales orders, vendor POs, and GRNs with automated price lists.',
        icon: ShoppingCart,
        borderTop: 'border-t-rose-500',
        iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/80',
        metrics: [
          { label: 'Order Cycle', value: '2.5x Faster' },
          { label: 'Pricing Errors', value: '0.0%' },
          { label: 'GRN Matching', value: '3-Way Auto' }
        ],
        workflow: [
          'Convert approved customer quotes into sales orders and dispatch challans.',
          'Raise vendor POs automatically when warehouse stock hits reorder levels.',
          'Perform 3-way matching between PO, Goods Receipt Note (GRN), and vendor bill.'
        ],
        capabilities: [
          'Customer-specific price lists, volume discounts, and credit limits',
          'Partial delivery tracking and backorder management',
          'Vendor rate comparison and automated PO approval routing',
          '3-way invoice verification preventing duplicate or over-billed payouts'
        ]
      },
      {
        id: 'inventory',
        pill: 'Stock Accuracy',
        title: 'Multi-Warehouse Inventory',
        subtitle: 'Batches & Transfers',
        summary: 'Track real-time stock across warehouses, godowns, and retail counters with batch/expiry control.',
        icon: Warehouse,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
        metrics: [
          { label: 'Stock Accuracy', value: '99.5%' },
          { label: 'Dead Stock', value: '-30%' },
          { label: 'Valuation', value: 'FIFO / Weighted' }
        ],
        workflow: [
          'Receive goods with barcode/batch scanning and assign bin locations.',
          'Issue inter-warehouse stock transfers with in-transit tracking.',
          'Run cycle counts on mobile to reconcile physical vs. book stock.'
        ],
        capabilities: [
          'Batch, serial number, and expiry-date tracking (FEFO/FIFO)',
          'Min-max reorder alerts per warehouse and SKU',
          'Inter-branch stock transfer challans with receipt confirmation',
          'Real-time inventory valuation reports for audit and tax filing'
        ]
      },
      {
        id: 'cashflow',
        pill: 'Treasury',
        title: 'Branch Ledger & Cashflow',
        subtitle: 'Payables & Aging',
        summary: 'Monitor daily cash positions, branch expenses, and overdue receivables in real time.',
        icon: Landmark,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
        metrics: [
          { label: 'DSO Reduction', value: '-24%' },
          { label: 'Branch Visibility', value: 'Live' },
          { label: 'Payment Reminders', value: 'Automated' }
        ],
        workflow: [
          'Track daily cash-in-hand and bank balances across all regional offices.',
          'Send automated WhatsApp/email reminders for overdue customer invoices.',
          'Forecast 30/60/90-day cashflow based on open POs and receivables.'
        ],
        capabilities: [
          'Consolidated multi-bank and petty-cash ledger tracking',
          'Automated customer payment reminders with aging buckets',
          'Branch-wise expense budgets and variance alerts',
          '30/60/90-day cashflow projection dashboard for leadership'
        ]
      }
    ]
  },

  'g-nova-smart-iot': {
    slug: 'g-nova-smart-iot',
    badge: 'G-NOVA SMART IOT · EDGE TELEMETRY SUITE',
    titlePrefix: 'Unified ',
    highlight: 'G-Nova Smart IoT',
    titleSuffix: ' Operations',
    subtitle: 'Connect shop-floor machines, booster pump stations, energy meters, and fire safety lines into one real-time edge telemetry dashboard.',
    benefits: [
      {
        pill: 'High-Speed Data',
        title: '50/sec Live Sensor Refresh',
        desc: 'Stream 50 readings per second with sub-second anomaly detection.',
        icon: Radio,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80'
      },
      {
        pill: 'Pump Automation',
        title: '< 200ms Dry-Run Auto Shutoff',
        desc: 'Automate booster and STP pumps based on real-time tank levels and pressure.',
        icon: Droplets,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80'
      },
      {
        pill: 'Cloud Reliability',
        title: '99.99% Encrypted Cloud Uptime',
        desc: 'Enterprise-grade MQTT/TLS telemetry with automatic local edge buffering.',
        icon: ShieldCheck,
        borderTop: 'border-t-amber-500',
        iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80'
      },
      {
        pill: 'Industrial Sync',
        title: '24/7 Direct PLC & Modbus Sync',
        desc: 'Connect Siemens, Allen-Bradley, and Modbus RTU/TCP controllers seamlessly.',
        icon: Cpu,
        borderTop: 'border-t-rose-500',
        iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-rose-600 border-rose-200/80'
      }
    ],
    modules: [
      {
        id: 'iot-dashboard',
        pill: 'Command Center',
        title: 'G-Nova IoT Dashboard',
        subtitle: 'Unified Telemetry',
        summary: 'Monitor all connected pumps, tanks, panels, and industrial sensors from one live screen.',
        icon: Cpu,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
        metrics: [
          { label: 'Active Nodes', value: '10,000+' },
          { label: 'Uptime', value: '99.95%' },
          { label: 'Alert Delivery', value: '< 3 Sec' }
        ],
        workflow: [
          'Connect edge gateways via MQTT, Modbus, or 4G/Wi-Fi in minutes.',
          'Visualize live pressure, flow, level, and power metrics per site.',
          'Trigger instant WhatsApp, SMS, or push alerts when thresholds breach.'
        ],
        capabilities: [
          'Multi-site facility map with live green/amber/red health status',
          'Remote pump and valve override controls with role-based PIN',
          'Automated daily energy and water consumption reports',
          'Offline edge buffering so zero telemetry is lost during network drops'
        ]
      },
      {
        id: '50hz-sensors',
        pill: 'Ultra-Fast Stream',
        title: 'Live 50Hz Sensor Monitoring',
        subtitle: 'Sub-Second Precision',
        summary: 'Capture 50 samples per second for transient spikes, pressure surges, and electrical faults.',
        icon: Radio,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
        metrics: [
          { label: 'Sampling Rate', value: '50 Hz' },
          { label: 'Latency', value: '< 200 ms' },
          { label: 'Data Retention', value: '365 Days' }
        ],
        workflow: [
          'Edge gateway samples analog and digital sensors at 50Hz.',
          'Stream compressed WebSocket packets to the live cloud dashboard.',
          'Inspect millisecond-level waveforms when investigating trips or surges.'
        ],
        capabilities: [
          '50Hz high-frequency waveform capture for pressure and current',
          'Zero-lag WebSocket live charts with zoomable historical playback',
          'Automated anomaly tagging for voltage sags and water-hammer spikes',
          'CSV/JSON export for engineering and compliance audits'
        ]
      },
      {
        id: 'terrace-booster',
        pill: 'Water Supply',
        title: 'Terrace Booster Automation',
        subtitle: 'Pressure & Level',
        summary: 'Maintain steady building water pressure while preventing dry-run motor burnouts.',
        icon: Droplets,
        borderTop: 'border-t-amber-500',
        iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80',
        metrics: [
          { label: 'Energy Saved', value: '28%' },
          { label: 'Dry-Run Trips', value: 'Zero' },
          { label: 'Pump Life', value: '+40%' }
        ],
        workflow: [
          'Ultrasonic/pressure sensors track overhead and underground tank levels.',
          'Controller alternates duty/standby pumps to balance motor wear.',
          'Auto-cutoff protects motors if sump water drops below safe intake.'
        ],
        capabilities: [
          'Automated duty/standby pump rotation for even wear',
          'Dry-run, overload, and phase-failure motor protection',
          'Real-time tank level percentages and daily water-usage logs',
          'Mobile override and schedule control for facility managers'
        ]
      },
      {
        id: 'fire-hydrant',
        pill: 'Safety Compliance',
        title: 'Fire Hydrant Safety Monitor',
        subtitle: 'Line Pressure Watch',
        summary: 'Ensure fire hydrant lines stay pressurized 24/7 with instant drop and pump-run alerts.',
        icon: Flame,
        borderTop: 'border-t-rose-500',
        iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/80',
        metrics: [
          { label: 'Line Readiness', value: '100% 24/7' },
          { label: 'Pressure Alert', value: 'Instant' },
          { label: 'Audit Logs', value: 'Automated' }
        ],
        workflow: [
          'Monitor main, jockey, and diesel fire pump status and line pressure.',
          'Alert safety officers immediately if pressure drops or diesel fuel is low.',
          'Log weekly automated test runs for fire-safety compliance.'
        ],
        capabilities: [
          'Continuous bar/PSI pressure monitoring on hydrant & sprinkler risers',
          'Jockey pump cycle-frequency alerts to spot hidden pipe leaks',
          'Diesel engine battery, fuel level, and auto-start readiness checks',
          'Downloadable monthly fire-safety compliance certificates'
        ]
      },
      {
        id: 'stp-water',
        pill: 'Effluent Control',
        title: 'STP & Water Automation',
        subtitle: 'Treatment & Reuse',
        summary: 'Automate blowers, dosing pumps, and treated-water recycling across residential and industrial STPs.',
        icon: Waves,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
        metrics: [
          { label: 'Water Recycled', value: '+35%' },
          { label: 'Manual Checks', value: '-65%' },
          { label: 'Compliance', value: 'PCB Ready' }
        ],
        workflow: [
          'Track equalization, aeration, and treated-water tank levels live.',
          'Automate blower and recirculation cycles based on inflow volume.',
          'Log pH, turbidity, and flow-meter totals for environmental audits.'
        ],
        capabilities: [
          'Automated blower, sludge, and dosing pump sequencing',
          'Real-time flow meter totals for inlet and recycled-water output',
          'Overflow and high-level sump alarms sent to maintenance teams',
          'Automated daily PCB-compliant treatment logs'
        ]
      },
      {
        id: 'vibration',
        pill: 'Predictive Health',
        title: 'Smart Vibration Diagnostics',
        subtitle: 'Bearing & Motor Care',
        summary: 'Detect early mechanical wear, shaft misalignment, and bearing faults on rotating equipment.',
        icon: Activity,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
        metrics: [
          { label: 'Early Warning', value: '2–4 Weeks' },
          { label: 'Failure Cost', value: '-50%' },
          { label: 'Axes Monitored', value: '3-Axis RMS' }
        ],
        workflow: [
          'Mount wireless tri-axial vibration & temperature sensors on motors.',
          'Establish baseline RMS vibration signatures during normal operation.',
          'Receive early-warning alerts when bearing or imbalance harmonics rise.'
        ],
        capabilities: [
          'Tri-axial RMS velocity, acceleration, and skin temperature tracking',
          'ISO 10816 / 20816 severity zone classification',
          'Automated work-order creation in 4M CMMS on threshold breach',
          'Historical trend comparison across shifts and load conditions'
        ]
      }
    ]
  },

  'supply-chain-logistics': {
    slug: 'supply-chain-logistics',
    badge: 'Supply Chain & Logistics · Fleet & Rural Delivery',
    titlePrefix: 'Connected ',
    highlight: 'Supply Chain & Logistics',
    titleSuffix: ' Network',
    subtitle: 'End-to-end fleet routing, QR scan tracking, rural delivery hubs, and 4-digit buyer OTP verification.',
    externalAppUrl: 'https://gramunnati.com/sign-in',
    externalAppLabel: 'Get Started with GramUnnati',
    ctaTheme: 'crimson',
    demoSolutionArea: 'Supply Chain & Logistics (GramUnnati) - Demo Request',
    demoMessage: 'Requesting a live demo of Supply Chain & Logistics (GramUnnati).',
    benefits: [
      {
        pill: 'Fleet Visibility',
        title: 'Live Dispatch Control',
        desc: 'Track every truck, trip manifest, and delivery milestone in real time.',
        icon: Truck,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80'
      },
      {
        pill: 'Zero Leakage',
        title: 'QR Scan-to-Stock',
        desc: 'Verify every carton from village collection center to regional warehouse.',
        icon: QrCode,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80'
      },
      {
        pill: 'Smart Routing',
        title: 'Cluster Batch Routes',
        desc: 'Group village and town drop-offs into fuel-efficient delivery loops.',
        icon: Route,
        borderTop: 'border-t-amber-500',
        iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80'
      },
      {
        pill: 'Proof of Delivery',
        title: '4-Digit Buyer OTP',
        desc: 'Eliminate fake delivery claims with mandatory doorstep OTP handover.',
        icon: KeyRound,
        borderTop: 'border-t-rose-500',
        iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/80'
      }
    ],
    modules: [
      {
        id: 'transporter',
        pill: 'Fleet Command',
        title: 'Transporter Fleet Control',
        subtitle: 'Trips & Manifests',
        summary: 'Manage vehicles, driver assignments, trip manifests, and freight settlements from one hub.',
        icon: Truck,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
        metrics: [
          { label: 'On-Time Dispatch', value: '96.4%' },
          { label: 'Empty Miles', value: '-28%' },
          { label: 'Trip Settlement', value: 'Same-Day' }
        ],
        workflow: [
          'Assign loads to available trucks and generate digital trip manifests.',
          'Track live vehicle progress, toll stops, and hub arrival times.',
          'Auto-calculate driver allowances and freight bills on trip closure.'
        ],
        capabilities: [
          'Vehicle capacity planning and load-balancing across routes',
          'Digital LR / e-way bill attachment per trip manifest',
          'Fuel, toll, and detention expense logging per vehicle',
          'Automated transporter payout reconciliation'
        ]
      },
      {
        id: 'rural-delivery',
        pill: 'Last-Mile Network',
        title: 'Rural Delivery Network',
        subtitle: 'SHG & Village Hubs',
        summary: 'Empower local SHG partners and village riders to complete fast, reliable last-mile deliveries.',
        icon: MapPin,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
        metrics: [
          { label: 'Village Reach', value: '100% Pin Codes' },
          { label: 'Delivery Cost', value: '-32%' },
          { label: 'Offline Sync', value: 'Supported' }
        ],
        workflow: [
          'Route parcels from district hubs to village-level delivery partners.',
          'Riders view daily drop lists and collect COD or UPI payments.',
          'Confirm every handover with buyer OTP even on 2G networks.'
        ],
        capabilities: [
          'Offline-capable Android app for rural delivery partners',
          'COD cash-collection ledger with daily bank deposit tracking',
          'Local-language voice and map guidance for village addresses',
          'Automated commission calculation per completed drop'
        ]
      },
      {
        id: 'qr-scan',
        pill: 'Scan Ingest',
        title: 'QR & Barcode Scan Tracking',
        subtitle: 'Carton Traceability',
        summary: 'Scan crates, bags, and parcels at every handoff to eliminate missing stock.',
        icon: QrCode,
        borderTop: 'border-t-amber-500',
        iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80',
        metrics: [
          { label: 'Scan Speed', value: '< 0.5 Sec' },
          { label: 'Missing Parcels', value: '< 0.1%' },
          { label: 'Audit Trail', value: 'End-to-End' }
        ],
        workflow: [
          'Print and attach unique QR labels at the collection center or warehouse.',
          'Scan on truck loading, hub sorting, and final rider dispatch.',
          'Spot any short-shipment or damaged crate immediately at handoff.'
        ],
        capabilities: [
          'Camera-based bulk QR/barcode scanning with zero extra hardware',
          'Real-time chain-of-custody timestamping at every hub',
          'Instant mismatch alerts if a carton is loaded on the wrong truck',
          'Batch-level traceability from farm/factory to buyer doorstep'
        ]
      },
      {
        id: 'cluster-routing',
        pill: 'Route Optimization',
        title: 'Cluster Batch Routing',
        subtitle: 'Smart Drop Loops',
        summary: 'Group nearby orders into optimized delivery batches to cut fuel costs and transit time.',
        icon: Route,
        borderTop: 'border-t-rose-500',
        iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/80',
        metrics: [
          { label: 'Fuel Savings', value: '22%' },
          { label: 'Drops Per Trip', value: '+35%' },
          { label: 'Planning Time', value: '< 5 Mins' }
        ],
        workflow: [
          'Auto-cluster pending orders by pin code, village, and vehicle capacity.',
          'Sequence stops in the shortest logical driving order.',
          'Push finalized route sheets directly to the driver mobile app.'
        ],
        capabilities: [
          'Geo-cluster batching by pin code, taluka, and delivery window',
          'Vehicle weight and volume capacity checks before dispatch',
          'Dynamic re-routing when urgent same-day orders arrive',
          'Estimated Time of Arrival (ETA) SMS alerts for buyers'
        ]
      },
      {
        id: 'collection-center',
        pill: 'Village Ingest',
        title: 'Collection Center Sync',
        subtitle: 'Hub Inventory',
        summary: 'Digitize village collection centers with live weight, quality grading, and dispatch sync.',
        icon: Building,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
        metrics: [
          { label: 'Intake Speed', value: '4x Faster' },
          { label: 'Weight Disputes', value: 'Zero' },
          { label: 'Hub Visibility', value: 'Real-Time' }
        ],
        workflow: [
          'Weigh and grade incoming produce or SHG goods at the village center.',
          'Issue instant digital receipts and sync stock to the central hub.',
          'Schedule pickup trucks as soon as hub crates reach full load.'
        ],
        capabilities: [
          'Digital weighing-scale integration and quality-grade tagging',
          'Instant SMS/printed receipt for farmers and village producers',
          'Live hub stock dashboard for central dispatch planners',
          'Automated crate and gunny-bag returnable asset tracking'
        ]
      },
      {
        id: 'otp-handover',
        pill: 'Verified POD',
        title: 'Doorstep Buyer OTP Handover',
        subtitle: 'Zero Fake PODs',
        summary: 'Require a unique 4-digit buyer OTP at the doorstep before any delivery can be closed.',
        icon: KeyRound,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
        metrics: [
          { label: 'Fake PODs', value: '0.0%' },
          { label: 'Dispute Drop', value: '-98%' },
          { label: 'Settlement', value: 'Immediate' }
        ],
        workflow: [
          'Buyer receives a 4-digit OTP via SMS/app when the rider is out for delivery.',
          'Rider enters the buyer OTP at the doorstep to unlock delivery closure.',
          'System records GPS coordinates, timestamp, and payment confirmation.'
        ],
        capabilities: [
          'Mandatory 4-digit OTP verification before order completion',
          'GPS-stamped and timestamped digital Proof of Delivery (POD)',
          'Optional photo capture for damaged or partial-return items',
          'Instant trigger for seller payout release upon verified handover'
        ]
      }
    ]
  },

  'field-fleet-tracking': {
    slug: 'field-fleet-tracking',
    badge: 'FIELD & FLEET TRACKING · MOBILITY SUITE',
    titlePrefix: 'Unified ',
    highlight: 'Field & Fleet Tracking',
    titleSuffix: ' Operations',
    subtitle: 'Live GPS route trails, geo-fenced selfie attendance, beat planning, and on-field digital order booking.',
    benefits: [
      {
        pill: 'Live Visibility',
        title: '±3m GPS Trails',
        desc: 'View real-time field rep locations, travel routes, and idle stops.',
        icon: Navigation,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80'
      },
      {
        pill: 'Zero Proxy',
        title: 'Geo-Fenced Attendance',
        desc: 'Verify shift punch-ins with live selfie and shop/office geo-fence.',
        icon: UserCheck,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80'
      },
      {
        pill: 'Higher Coverage',
        title: '+30% Daily Visits',
        desc: 'Assign structured daily beats so reps cover every assigned territory.',
        icon: Map,
        borderTop: 'border-t-amber-500',
        iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80'
      },
      {
        pill: 'Faster Orders',
        title: '< 60s Order Booking',
        desc: 'Book wholesale & retail orders offline with live scheme pricing.',
        icon: ClipboardList,
        borderTop: 'border-t-rose-500',
        iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/80'
      }
    ],
    modules: [
      {
        id: 'g-track',
        pill: 'Workforce Hub',
        title: 'G Track Field Operations',
        subtitle: 'Team Command',
        summary: 'Monitor field sales, service engineers, and delivery teams from one live operations map.',
        icon: Navigation,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
        metrics: [
          { label: 'Team Productivity', value: '+32%' },
          { label: 'Fuel Claims', value: '100% Verified' },
          { label: 'Battery Impact', value: '< 4% / Day' }
        ],
        workflow: [
          'Reps punch in on the G Track mobile app at the start of their shift.',
          'Managers view live territory coverage, visit counts, and active orders.',
          'Auto-calculate verified kilometer allowances at shift end.'
        ],
        capabilities: [
          'Live team map with active, idle, and offline status indicators',
          'Automated distance-traveled calculation for TA/DA claims',
          'Instant task assignment and territory alerts',
          'Daily shift summary reports emailed to regional managers'
        ]
      },
      {
        id: 'gps-trails',
        pill: 'Live Telemetry',
        title: 'Live GPS Route Tracking',
        subtitle: 'Tamper-Proof Logs',
        summary: 'Record accurate 5–15 second GPS breadcrumbs with mock-location and spoofing protection.',
        icon: MapPin,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
        metrics: [
          { label: 'Accuracy', value: '± 3 Metres' },
          { label: 'Ping Interval', value: '5 – 15 Sec' },
          { label: 'GPS Spoofing', value: '100% Blocked' }
        ],
        workflow: [
          'App captures encrypted GPS coordinates even in low-signal zones.',
          'Play back exact daily travel paths and stop durations on the map.',
          'Flag mock-GPS apps or sudden location jumps automatically.'
        ],
        capabilities: [
          'Historical route playback with timestamped stop markers',
          'Mock-location and developer-mode spoofing detection',
          'Offline coordinate caching with auto-sync on reconnect',
          'Accurate road-distance calculation for travel reimbursement'
        ]
      },
      {
        id: 'attendance',
        pill: 'Anti-Fraud',
        title: 'Geo-Fenced Staff Attendance',
        subtitle: 'Selfie & Radius',
        summary: 'Enforce 25–200m geo-fence boundaries and live selfie capture for genuine shift punch-ins.',
        icon: UserCheck,
        borderTop: 'border-t-amber-500',
        iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80',
        metrics: [
          { label: 'Proxy Punch-Ins', value: '0.0%' },
          { label: 'Geo-Fence', value: '25 – 200m' },
          { label: 'Payroll Sync', value: 'Automated' }
        ],
        workflow: [
          'Rep arrives at the assigned beat start point or branch office.',
          'App verifies GPS radius and captures a live camera selfie.',
          'Attendance syncs directly to monthly payroll and shift rosters.'
        ],
        capabilities: [
          'Configurable 25m to 200m geo-fence radius per site or beat',
          'Live camera selfie capture (gallery uploads blocked)',
          'Late-arrival, half-day, and overtime rule automation',
          'One-click attendance export for HR and payroll systems'
        ]
      },
      {
        id: 'beat-planning',
        pill: 'Territory Growth',
        title: 'Beat & Route Planning',
        subtitle: 'Daily Shop Loops',
        summary: 'Assign structured weekly and daily shop-visit beats so no retailer is ever missed.',
        icon: Map,
        borderTop: 'border-t-rose-500',
        iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/80',
        metrics: [
          { label: 'Beat Adherence', value: '94.5%' },
          { label: 'Shop Coverage', value: '+30%' },
          { label: 'Sales Lift', value: '+22%' }
        ],
        workflow: [
          'Managers assign Monday–Saturday shop beats to each field rep.',
          'Reps see their ordered daily shop list with outstanding balances.',
          'Track planned vs. actual visits and spot unvisited outlets.'
        ],
        capabilities: [
          'Weekly and monthly recurring beat-plan templates',
          'Missed-outlet alerts and manager re-assignment tools',
          'Territory heatmaps showing high-performing vs. under-served zones',
          'New retailer onboarding directly from the field app'
        ]
      },
      {
        id: 'order-booking',
        pill: 'Field Sales',
        title: 'On-Field Digital Order Booking',
        subtitle: 'Offline Catalog',
        summary: 'Book retail and wholesale orders in under 60 seconds with automated schemes and GST.',
        icon: ClipboardList,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
        metrics: [
          { label: 'Booking Time', value: '< 60 Sec' },
          { label: 'Pricing Errors', value: '0.0%' },
          { label: 'Offline Mode', value: '100% Ready' }
        ],
        workflow: [
          'Rep opens the shop profile and browses the visual SKU catalog.',
          'App applies customer-specific rates, freebies, and GST automatically.',
          'Order syncs to the warehouse for immediate picking and dispatch.'
        ],
        capabilities: [
          'Offline-first product catalog with live stock visibility',
          'Automated trade schemes, slab discounts, and credit-limit checks',
          'Instant WhatsApp/PDF order confirmation for the shopkeeper',
          'Direct sync to Core ERP & warehouse dispatch queues'
        ]
      },
      {
        id: 'visit-verification',
        pill: 'Proof of Visit',
        title: 'Client Visit Verification',
        subtitle: 'Photos & Sign-Off',
        summary: 'Verify every store visit with GPS-stamped photos, shelf audits, and shopkeeper signatures.',
        icon: ShieldCheck,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
        metrics: [
          { label: 'Visit Authenticity', value: '100%' },
          { label: 'Audit Trail', value: 'Complete' },
          { label: 'Sync Speed', value: 'Real-Time' }
        ],
        workflow: [
          'Rep checks in at the shop and snaps a watermarked storefront photo.',
          'Log shelf share, competitor prices, and customer feedback.',
          'Capture on-screen shopkeeper signature to close the visit.'
        ],
        capabilities: [
          'GPS & time-stamped camera photos (no gallery uploads)',
          'On-screen digital signature pad for shopkeeper sign-off',
          'Structured competitor pricing and stock-out audit forms',
          'Instant manager review feed for field compliance'
        ]
      }
    ]
  },

  'agri-commerce-rural': {
    slug: 'agri-commerce-rural',
    badge: 'Agri-Commerce & Rural · GramUnnati Platform',
    titlePrefix: 'Direct ',
    highlight: 'Agri-Commerce & Rural',
    titleSuffix: ' Marketplace',
    subtitle: 'Direct farm-to-buyer marketplace with FPO onboarding, live mandi pricing, and T+1 bank payouts.',
    benefits: [
      {
        pill: 'Direct Earnings',
        title: '0% Middlemen',
        desc: 'Connect farmers and SHGs directly with urban and institutional buyers.',
        icon: Sprout,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80'
      },
      {
        pill: 'Fast Settlements',
        title: 'T+1 Bank Payouts',
        desc: 'Automated UPI and bank transfers directly to producer accounts.',
        icon: Wallet,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80'
      },
      {
        pill: 'Fair Pricing',
        title: 'Live Mandi Rates',
        desc: 'Compare daily APMC prices side-by-side before accepting bulk bids.',
        icon: BarChart3,
        borderTop: 'border-t-amber-500',
        iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80'
      },
      {
        pill: 'Verified Quality',
        title: '100% KYC Sellers',
        desc: 'Every FPO, farmer, and SHG storefront is verified with trust badges.',
        icon: ShieldCheck,
        borderTop: 'border-t-rose-500',
        iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/80'
      }
    ],
    modules: [
      {
        id: 'gramunnati-marketplace',
        pill: 'Rural Commerce',
        title: 'GramUnnati Marketplace',
        subtitle: 'Farm-to-Buyer',
        summary: 'Unified B2C and B2B digital marketplace connecting rural producers with city buyers.',
        icon: Store,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
        metrics: [
          { label: 'Farmer Income', value: '+35%' },
          { label: 'Languages', value: '3+ Local' },
          { label: 'Verified Drops', value: '100% OTP' }
        ],
        workflow: [
          'Farmers and SHGs list harvest lots or handmade packs in local languages.',
          'Buyers browse verified storefronts and pay via UPI or COD.',
          'Village delivery partners complete doorstep handover with 4-digit OTP.'
        ],
        capabilities: [
          'Marathi, Hindi, and English interface with voice search',
          'Combined retail (B2C) and wholesale carton (B2B) ordering',
          'Works smoothly on low-bandwidth 2G/3G rural networks',
          'Built-in buyer ratings and verified seller trust badges'
        ]
      },
      {
        id: 'farmer-fpo',
        pill: 'Producer App',
        title: 'Farmer & FPO Producer App',
        subtitle: 'KYC & Storefronts',
        summary: 'Simple OTP onboarding for farmers, FPOs, and Women Self-Help Groups to sell online.',
        icon: Sprout,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
        metrics: [
          { label: 'Onboarding', value: '< 5 Mins' },
          { label: 'SHGs Active', value: '15,000+' },
          { label: 'Payout Speed', value: '< 24 Hrs' }
        ],
        workflow: [
          'Register using mobile OTP and Aadhaar, PAN, GST, or FSSAI details.',
          'Upload produce photos, available quintals, and expected per-kg rate.',
          'Receive instant order alerts and track bank settlements.'
        ],
        capabilities: [
          'Guided KYC verification with automated bank-account check',
          'Simple stock toggle for seasonal harvests and handmade batches',
          'Digital GST and non-GST receipt generation',
          'Direct WhatsApp and SMS order notifications'
        ]
      },
      {
        id: 'b2b-bulk',
        pill: 'Wholesale',
        title: 'B2B Bulk Buyer Platform',
        subtitle: 'Institutional Orders',
        summary: 'Enable processors, hotels, and retailers to source graded farm produce in bulk.',
        icon: Package,
        borderTop: 'border-t-amber-500',
        iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80',
        metrics: [
          { label: 'Sourcing Cost', value: '-18%' },
          { label: 'Lot Traceability', value: '100%' },
          { label: 'Repeat Orders', value: '1-Click' }
        ],
        workflow: [
          'Bulk buyers post quantity requirements or browse FPO harvest lots.',
          'Compare quality grades, moisture specs, and per-quintal quotes.',
          'Confirm bulk dispatch with transporter tracking and GST invoicing.'
        ],
        capabilities: [
          'Minimum Order Quantity (MOQ) and tiered wholesale pricing',
          'Direct request-for-quote (RFQ) workflow with FPOs',
          'Quality-grade certificates attached to every bulk lot',
          'Consolidated monthly GST billing for institutional buyers'
        ]
      },
      {
        id: 'mandi-pricing',
        pill: 'Price Discovery',
        title: 'Digital Mandi Price Discovery',
        subtitle: 'Live APMC Rates',
        summary: 'Display live nearby mandi rates side-by-side so farmers never sell below fair market value.',
        icon: BarChart3,
        borderTop: 'border-t-rose-500',
        iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/80',
        metrics: [
          { label: 'Price Clarity', value: '100% Live' },
          { label: 'Hidden Cuts', value: 'Zero' },
          { label: 'Daily Updates', value: 'Automated' }
        ],
        workflow: [
          'View today’s min, max, and modal mandi prices for your crop.',
          'Set fair asking prices for direct buyer bids.',
          'Accept the highest verified offer without broker commissions.'
        ],
        capabilities: [
          'Daily APMC mandi rate feed by district and commodity',
          'Transparent per-kg and per-quintal price comparison',
          'Direct buyer bidding without middleman deductions',
          'Price-trend alerts when crop rates peak'
        ]
      },
      {
        id: 'master-catalog',
        pill: 'Catalog Engine',
        title: 'Master Product Catalog',
        subtitle: 'Inputs & Produce',
        summary: 'Standardized catalog for seeds, bio-fertilizers, fresh produce, and SHG food packs.',
        icon: Layers,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
        metrics: [
          { label: 'SKU Templates', value: '1,200+' },
          { label: 'Listing Time', value: '< 30 Sec' },
          { label: 'Search Accuracy', value: 'Voice + Text' }
        ],
        workflow: [
          'Sellers pick from pre-filled crop or SHG product templates.',
          'Customize pack sizes, unit prices, and seasonal combo offers.',
          'Publish instantly across buyer search and category feeds.'
        ],
        capabilities: [
          'Pre-verified product taxonomy for agri-inputs and rural goods',
          'Seasonal combo-pack builder for higher basket value',
          'Regional-language product titles and voice-search tags',
          'Automated out-of-stock hiding to prevent failed orders'
        ]
      },
      {
        id: 'bank-settlement',
        pill: 'Direct Payouts',
        title: 'Direct Bank Settlement',
        subtitle: 'T+1 UPI & IMPS',
        summary: 'Split buyer payments automatically and settle earnings into producer bank accounts in 24 hours.',
        icon: Wallet,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
        metrics: [
          { label: 'Settlement', value: 'T+1 Day' },
          { label: 'Split Accuracy', value: '100%' },
          { label: 'Cash Leakage', value: 'Zero' }
        ],
        workflow: [
          'Buyer pays online via UPI/netbanking or COD to the delivery partner.',
          'Upon 4-digit OTP handover, payout is queued for settlement.',
          'Funds transfer directly to the farmer or SHG bank account.'
        ],
        capabilities: [
          'Automated multi-party split settlements (seller, FPO, logistics)',
          'Real-time payout ledger with UTR reference numbers',
          'Instant SMS confirmation when funds hit the producer’s bank',
          'Zero-delay reconciliation for COD and digital payments'
        ]
      }
    ]
  },

  'task-project-suite': {
    slug: 'task-project-suite',
    badge: 'Task & Project Suite (Synkro Board)',
    titlePrefix: 'Task & Project Suite ',
    highlight: '(Synkro Board)',
    titleSuffix: '',
    subtitle: 'Kanban sprints, Gantt timelines, role approval matrices, leave scheduling, and executive dashboards.',
    externalAppUrl: 'https://www.synkroboard.com/auth/login',
    benefits: [
      {
        pill: 'Visual Sprints',
        title: 'Kanban & Gantt Sync',
        desc: 'Switch effortlessly between drag-and-drop boards and timeline views.',
        icon: Kanban,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80'
      },
      {
        pill: 'Clear Governance',
        title: 'Approval Matrices',
        desc: 'Enforce role-based sign-offs before critical tasks move to production.',
        icon: GitBranch,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80'
      },
      {
        pill: 'Capacity Clarity',
        title: 'Leave & Shift Sync',
        desc: 'Spot team availability conflicts before assigning sprint deadlines.',
        icon: Clock,
        borderTop: 'border-t-amber-500',
        iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80'
      },
      {
        pill: 'Executive View',
        title: 'Role Dashboards',
        desc: 'Give every manager live burndown, SLA, and workload metrics.',
        icon: LayoutDashboard,
        borderTop: 'border-t-rose-500',
        iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/80'
      }
    ],
    modules: [
      {
        id: 'synkroboard',
        pill: 'Unified Workspace',
        title: 'Synkro Board Workspace',
        subtitle: 'Projects & Teams',
        summary: 'Unite engineering, operations, and leadership teams on one fast, clutter-free workspace.',
        icon: LayoutDashboard,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
        metrics: [
          { label: 'On-Time Delivery', value: '+38%' },
          { label: 'Status Meetings', value: '-50%' },
          { label: 'Team Adoption', value: '98%' }
        ],
        workflow: [
          'Create project spaces with custom workflows, priorities, and SLAs.',
          'Assign owners, subtasks, and file attachments in seconds.',
          'Track real-time progress across departments without status-check calls.'
        ],
        capabilities: [
          'Multi-project workspaces with private and cross-team boards',
          'Threaded task comments, @mentions, and file previews',
          'Automated recurring tasks for weekly and monthly ops',
          'Instant global search across tasks, comments, and docs'
        ]
      },
      {
        id: 'kanban-sprints',
        pill: 'Agile Execution',
        title: 'Interactive Kanban & Sprints',
        subtitle: 'Drag & Drop',
        summary: 'Run agile sprints with WIP limits, story points, and instant drag-and-drop card updates.',
        icon: Kanban,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
        metrics: [
          { label: 'Sprint Velocity', value: '+28%' },
          { label: 'Blocked Tasks', value: 'Flagged Live' },
          { label: 'Board Latency', value: 'Instant' }
        ],
        workflow: [
          'Plan sprint backlogs and drag cards across To-Do, In Progress, and Review.',
          'Set Work-In-Progress (WIP) limits to prevent team bottlenecks.',
          'Review automated sprint burndown charts at week end.'
        ],
        capabilities: [
          'Customizable Kanban columns with WIP limit warnings',
          'Sprint planning, backlog grooming, and velocity tracking',
          'Subtask checklists and blocker-flagging on every card',
          'Real-time multi-user board updates with zero page refresh'
        ]
      },
      {
        id: 'approval-matrix',
        pill: 'Governance',
        title: 'Role & Approval Matrix',
        subtitle: 'Multi-Stage Sign-Off',
        summary: 'Define who can create, review, and approve tasks across departments and seniority levels.',
        icon: GitBranch,
        borderTop: 'border-t-amber-500',
        iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80',
        metrics: [
          { label: 'Approval Speed', value: '2.4x Faster' },
          { label: 'Unauthorized Edits', value: 'Zero' },
          { label: 'Audit Trail', value: '100% Logged' }
        ],
        workflow: [
          'Configure multi-step approval gates for QA, finance, or client sign-off.',
          'Route completed work automatically to the designated approver.',
          'Lock approved deliverables with timestamped sign-off history.'
        ],
        capabilities: [
          'Granular role-based access control (Admin, Lead, Member, Viewer)',
          'Sequential and parallel approval routing rules',
          'Instant mobile/email notifications for pending approvals',
          'Complete audit log of every approval and rejection reason'
        ]
      },
      {
        id: 'gantt-calendar',
        pill: 'Timeline Planning',
        title: 'Gantt Timelines & Calendar',
        subtitle: 'Dependencies',
        summary: 'Visualize project milestones, task dependencies, and critical paths on interactive timelines.',
        icon: Calendar,
        borderTop: 'border-t-rose-500',
        iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/80',
        metrics: [
          { label: 'Schedule Slip', value: '-40%' },
          { label: 'Dependency Sync', value: 'Auto-Shift' },
          { label: 'Views', value: 'Day / Week / Month' }
        ],
        workflow: [
          'Map project phases and link dependent tasks on the Gantt chart.',
          'Drag any milestone date and watch dependent tasks auto-adjust.',
          'Share clean timeline snapshots with clients and leadership.'
        ],
        capabilities: [
          'Interactive Gantt bars with finish-to-start dependency links',
          'Critical-path highlighting to spot schedule risks early',
          'Unified team calendar for deadlines, releases, and reviews',
          'One-click PDF/image export for stakeholder briefings'
        ]
      },
      {
        id: 'leave-shift-sync',
        pill: 'Resource Capacity',
        title: 'Leave & Shift Scheduling Sync',
        subtitle: 'Workload Balance',
        summary: 'Sync team leaves, holidays, and shift rosters directly into your project capacity planner.',
        icon: Clock,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
        metrics: [
          { label: 'Over-Allocation', value: 'Zero' },
          { label: 'Leave Visibility', value: '100% Live' },
          { label: 'Shift Conflicts', value: 'Auto-Flagged' }
        ],
        workflow: [
          'Employees submit leave requests or shift swaps inside the workspace.',
          'Approved leaves automatically block capacity on sprint boards.',
          'Managers rebalance workloads before deadlines are impacted.'
        ],
        capabilities: [
          'Integrated leave request and manager approval workflow',
          'Real-time team capacity heatmap by week and sprint',
          'Automatic conflict warnings when assigning tasks on leave days',
          'Shift-roster support for 24/7 operations and support teams'
        ]
      },
      {
        id: 'role-dashboards',
        pill: 'Analytics',
        title: 'Role-Based Dashboards',
        subtitle: 'Live KPIs',
        summary: 'Tailored dashboards for executives, project managers, and contributors with live SLA tracking.',
        icon: BarChart3,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
        metrics: [
          { label: 'Report Prep', value: 'Zero Manual' },
          { label: 'SLA Visibility', value: 'Real-Time' },
          { label: 'Data Freshness', value: 'Live' }
        ],
        workflow: [
          'Open role-specific views showing overdue tasks, SLAs, and velocity.',
          'Drill down from department summaries into individual blockers.',
          'Export weekly performance digests automatically.'
        ],
        capabilities: [
          'Executive portfolio overview across all active projects',
          'Team-lead workload, SLA breach, and cycle-time widgets',
          'Contributor "My Focus" view for daily prioritized tasks',
          'Scheduled weekly KPI digest emails'
        ]
      }
    ]
  },

  'cloud-integrations': {
    slug: 'cloud-integrations',
    badge: 'Cloud & Integrations · Enterprise Backbone',
    titlePrefix: 'Scalable ',
    highlight: 'Cloud & Integrations',
    titleSuffix: ' Engine',
    subtitle: 'Real-time WebSocket data sync, multi-channel alerts, historical logs, document vault, and REST APIs.',
    benefits: [
      {
        pill: 'Live Sync',
        title: 'WebSocket Streaming',
        desc: 'Push sub-second updates across web, mobile, and edge devices.',
        icon: RefreshCw,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80'
      },
      {
        pill: 'Instant Alerts',
        title: 'Multi-Channel Engine',
        desc: 'Deliver critical alerts via WhatsApp, SMS, email, and mobile push.',
        icon: BellRing,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80'
      },
      {
        pill: 'Secure Storage',
        title: 'Encrypted Doc Vault',
        desc: 'Store KYC, GST, SOPs, and inspection photos with role-based access.',
        icon: FolderLock,
        borderTop: 'border-t-amber-500',
        iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80'
      },
      {
        pill: 'Open APIs',
        title: 'REST & Webhooks',
        desc: 'Connect Tally, SAP, Zoho, or custom ERPs with documented APIs.',
        icon: Webhook,
        borderTop: 'border-t-rose-500',
        iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/80'
      }
    ],
    modules: [
      {
        id: 'live-sync',
        pill: 'Real-Time Bus',
        title: 'Real-Time Live Data Sync',
        subtitle: 'WebSocket Streams',
        summary: 'Keep every web dashboard, mobile app, and warehouse screen synchronized in real time.',
        icon: RefreshCw,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
        metrics: [
          { label: 'Sync Latency', value: '< 150 ms' },
          { label: 'Uptime SLA', value: '99.95%' },
          { label: 'Offline Queue', value: 'Auto-Replay' }
        ],
        workflow: [
          'Events from field apps, IoT sensors, and ERP modules hit the event bus.',
          'Connected dashboards update live via encrypted WebSockets.',
          'Offline mobile devices queue changes and auto-sync on reconnect.'
        ],
        capabilities: [
          'Bi-directional WebSocket streaming with automatic reconnect',
          'Conflict-free offline queue replay for field and factory apps',
          'Delta-sync compression to minimize mobile data usage',
          'Live connection health and throughput monitoring'
        ]
      },
      {
        id: 'alert-engine',
        pill: 'Notifications',
        title: 'Multi-Channel Alert Engine',
        subtitle: 'WhatsApp, SMS & Push',
        summary: 'Route critical operational alerts to the right person via WhatsApp, SMS, email, or push.',
        icon: BellRing,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
        metrics: [
          { label: 'Delivery Rate', value: '99.8%' },
          { label: 'Channels', value: '4 Integrated' },
          { label: 'Escalation', value: 'Auto-Tiered' }
        ],
        workflow: [
          'Define trigger rules for downtime, low stock, or overdue approvals.',
          'Dispatch instant alerts across WhatsApp, SMS, email, and mobile push.',
          'Escalate unacknowledged critical alerts to supervisors automatically.'
        ],
        capabilities: [
          'Official WhatsApp Business API, SMS, Email, and FCM Push',
          'Role-based quiet hours and severity-level routing',
          'Time-based escalation ladders for unacknowledged alerts',
          'Delivery receipt tracking for every sent notification'
        ]
      },
      {
        id: 'historical-logs',
        pill: 'Time-Series',
        title: 'High-Speed Historical Logs',
        subtitle: 'Audit & Playback',
        summary: 'Query millions of telemetry points, user actions, and transaction logs in milliseconds.',
        icon: Database,
        borderTop: 'border-t-amber-500',
        iconWrap: 'bg-gradient-to-b from-amber-50 to-amber-100/80 text-amber-600 border-amber-200/80',
        metrics: [
          { label: 'Query Speed', value: '< 100 ms' },
          { label: 'Retention', value: 'Up to 7 Yrs' },
          { label: 'Tamper-Proof', value: 'Immutable' }
        ],
        workflow: [
          'Every sensor reading, API call, and user edit is indexed with timestamps.',
          'Filter logs by site, asset, user, or date range in seconds.',
          'Export audit-ready CSV or PDF reports for compliance reviews.'
        ],
        capabilities: [
          'High-speed time-series indexing for IoT and GPS breadcrumbs',
          'Immutable user-activity audit logs for ISO & financial compliance',
          'Instant date-range comparison and anomaly filtering',
          'Automated archival and cold-storage lifecycle policies'
        ]
      },
      {
        id: 'document-vault',
        pill: 'Encrypted Files',
        title: 'Digital Document Vault',
        subtitle: 'KYC, GST & SOPs',
        summary: 'Centralize invoices, KYC documents, machine manuals, and inspection photos securely.',
        icon: FolderLock,
        borderTop: 'border-t-rose-500',
        iconWrap: 'bg-gradient-to-b from-rose-50 to-rose-100/80 text-[#E11D48] border-rose-200/80',
        metrics: [
          { label: 'Encryption', value: 'AES-256' },
          { label: 'Access Control', value: 'Role-Scoped' },
          { label: 'Preview', value: 'In-Browser' }
        ],
        workflow: [
          'Upload PDFs, images, and certificates directly from web or mobile.',
          'Tag documents to specific customers, assets, or work orders.',
          'Control view/download permissions by department and role.'
        ],
        capabilities: [
          'AES-256 encrypted cloud storage with signed temporary URLs',
          'Automatic linking to ERP invoices, 4M assets, and KYC profiles',
          'Version history for updated SOPs and compliance certificates',
          'Expiry reminders for licenses, insurance, and calibration certs'
        ]
      },
      {
        id: 'rest-webhooks',
        pill: 'Developer API',
        title: 'Enterprise REST & Webhook APIs',
        subtitle: 'ERP & CRM Sync',
        summary: 'Integrate G-Mark with Tally, SAP, Zoho, or custom internal tools using clean REST APIs.',
        icon: Webhook,
        borderTop: 'border-t-emerald-500',
        iconWrap: 'bg-gradient-to-b from-emerald-50 to-emerald-100/80 text-emerald-600 border-emerald-200/80',
        metrics: [
          { label: 'API Uptime', value: '99.95%' },
          { label: 'Auth', value: 'OAuth2 / JWT' },
          { label: 'Webhooks', value: 'Real-Time' }
        ],
        workflow: [
          'Generate scoped API keys and configure webhook endpoints.',
          'Subscribe to real-time events like order.created or asset.alert.',
          'Sync invoices, stock, and attendance bi-directionally.'
        ],
        capabilities: [
          'OpenAPI / Swagger documented REST endpoints',
          'Signed HMAC-SHA256 webhooks with automatic retry backoff',
          'Pre-built connectors for Tally, SAP, and accounting suites',
          'Rate-limiting and per-key usage analytics'
        ]
      },
      {
        id: 'cloud-edge',
        pill: 'Hybrid Infra',
        title: 'Cloud & Edge Gateways',
        subtitle: '99.95% Uptime',
        summary: 'Deploy on managed cloud or hybrid on-premise edge gateways for zero-downtime plant ops.',
        icon: Cloud,
        borderTop: 'border-t-indigo-500',
        iconWrap: 'bg-gradient-to-b from-indigo-50 to-indigo-100/80 text-indigo-600 border-indigo-200/80',
        metrics: [
          { label: 'Availability', value: '99.95%' },
          { label: 'Backups', value: 'Daily Auto' },
          { label: 'Edge Buffer', value: '72+ Hrs' }
        ],
        workflow: [
          'Deploy lightweight edge gateways on factory floors or remote hubs.',
          'Process local automation rules even if internet connectivity drops.',
          'Sync compressed batches to the cloud automatically on recovery.'
        ],
        capabilities: [
          'Multi-region cloud hosting with automated daily backups',
          'Local edge-gateway buffering for uninterrupted plant control',
          'TLS 1.3 end-to-end encryption for all cloud-to-edge traffic',
          'Zero-downtime rolling updates across all services'
        ]
      }
    ]
  }
};
