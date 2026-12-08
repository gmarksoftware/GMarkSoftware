export const INDUSTRIES_DATA = {
  manufacturing: {
    slug: 'manufacturing',
    title: 'Manufacturing & Plants',
    titlePrefix: 'Manufacturing & ',
    titleHighlight: 'Plants',
    badge: 'MANUFACTURING & PLANTS',
    accent: '#DC2626',
    tagline:
      'Preventive maintenance schedules, digital QR SOPs, breakdown work orders, spare-parts control, and shop-floor ERP for discrete and process plants.',
    description:
      'Eliminate unplanned downtime, synchronize multi-stage production BOMs with inventory, and enforce 4M (Man, Machine, Material, Method) governance across every shift and plant.',
    metrics: [
      { label: 'Unplanned Downtime', value: '-42%', sub: 'With 4M preventive schedules' },
      { label: 'Inventory Accuracy', value: '99.4%', sub: 'Real-time WIP & raw material sync' },
      { label: 'OEE Visibility', value: 'Live', sub: 'Shift-wise machine & line tracking' },
    ],
    capabilities: [
      {
        title: 'Production & BOM Execution',
        points: [
          'Multi-level BOM & routing templates',
          'Real-time shop-floor job card & WIP tracking',
        ],
      },
      {
        title: '4M Preventive Maintenance',
        points: [
          'Scheduled preventive & breakdown work orders',
          'Digital QR SOPs & spare-parts control',
        ],
      },
      {
        title: 'Quality & Compliance Gates',
        points: [
          'Inward GRN & pre-dispatch QC checklists',
          'Lot traceability & rejection root-cause logs',
        ],
      },
      {
        title: 'Plant Accounting & GST',
        points: [
          'Automated GST invoicing & E-Way bills',
          'Cost-center & batch-wise margin reporting',
        ],
      },
    ],
    recommendedSolution: '4M Smart Maintenance + BizDrona ERP',
    recommendedSuites: [
      { name: '4M Smart Maintenance', route: '/solutions/4m-smart-maintenance' },
      { name: 'BizDrona ERP', route: '/solutions/core-erp-finance-operations' },
    ],
  },
  'agri-rural-commerce': {
    slug: 'agri-rural-commerce',
    title: 'Agri & Rural Commerce',
    titlePrefix: 'Agri & ',
    titleHighlight: 'Rural Commerce',
    badge: 'AGRI & RURAL COMMERCE',
    accent: '#DC2626',
    tagline:
      'Multi-center procurement, member and SHG accounting, batch stock tracking, and rural distribution built for FPOs, agri-enterprises, and mandi hubs.',
    description:
      'Digitize village-level collection centers, track input sales and produce procurement by grade, and settle farmer payments transparently with zero spreadsheet reconciliation.',
    metrics: [
      { label: 'Center Sync', value: 'Real-Time', sub: 'Multi-village collection hubs' },
      { label: 'Farmer Payouts', value: 'Same Day', sub: 'Transparent weight & grade slips' },
      { label: 'Stock Traceability', value: '100%', sub: 'Lot-wise mandi & godown tracking' },
    ],
    capabilities: [
      {
        title: 'Farm-Gate & Mandi Procurement',
        points: [
          'Multi-center weighing & grade-based intake',
          'Instant digital farmer receipt slips',
        ],
      },
      {
        title: 'Member & SHG Ledger Accounting',
        points: [
          'Automated farmer & SHG payout settlements',
          'Input credit & dividend tracking',
        ],
      },
      {
        title: 'Batch Warehouse & Cold Stock',
        points: [
          'Multi-godown batch & moisture tracking',
          'Stock transfer & shrinkage alerts',
        ],
      },
      {
        title: 'Rural Distribution & FPO Compliance',
        points: [
          'Village-level last-mile order fulfillment',
          'GST & FPO audit-ready registers',
        ],
      },
    ],
    recommendedSolution: 'GramUnnati + BizDrona ERP',
    recommendedSuites: [
      { name: 'GramUnnati', route: '/solutions/supply-chain-logistics' },
      { name: 'BizDrona ERP', route: '/solutions/core-erp-finance-operations' },
    ],
  },
  'retail-distribution': {
    slug: 'retail-distribution',
    title: 'Distribution & Retail',
    titlePrefix: 'Distribution & ',
    titleHighlight: 'Retail',
    badge: 'DISTRIBUTION & RETAIL',
    accent: '#DC2626',
    tagline:
      'Multi-warehouse GST billing, E-Way bill automation, batch stock transfers, and secondary distributor order management.',
    description:
      'Unify your warehouses, retail counters, and distributor network on one real-time platform. Prevent stockouts, automate GST compliance, and track receivables by branch and salesperson.',
    metrics: [
      { label: 'GST & E-Way', value: '1-Click', sub: 'Automated compliance filing' },
      { label: 'Stock Transfers', value: 'Instant', sub: 'Multi-branch ledger sync' },
      { label: 'Order Fulfillment', value: '99.2%', sub: 'Batch & expiry-aware picking' },
    ],
    capabilities: [
      {
        title: 'Multi-Warehouse GST & E-Way',
        points: [
          'Instant GST tax invoicing & E-Way generation',
          'Branch-wise credit limit & aging control',
        ],
      },
      {
        title: 'Batch, Expiry & Stock Sync',
        points: [
          'Real-time inter-branch stock transfers',
          'Near-expiry & reorder-level alerts',
        ],
      },
      {
        title: 'Secondary Sales & Order Portal',
        points: [
          'Distributor & retailer self-service ordering',
          'Scheme, discount & slab automation',
        ],
      },
      {
        title: 'Dispatch & Collection Reconciliation',
        points: [
          'Route-wise load sheet & invoice grouping',
          'Live payment & POD reconciliation',
        ],
      },
    ],
    recommendedSolution: 'BizDrona ERP + Field & Fleet Tracking',
    recommendedSuites: [
      { name: 'BizDrona ERP', route: '/solutions/core-erp-finance-operations' },
      { name: 'Field & Fleet Tracking', route: '/solutions/supply-chain-logistics' },
    ],
  },
  'logistics-fleet': {
    slug: 'logistics-fleet',
    title: 'Logistics & Field Operations',
    titlePrefix: 'Logistics & ',
    titleHighlight: 'Field Operations',
    badge: 'LOGISTICS & FIELD OPERATIONS',
    accent: '#DC2626',
    tagline:
      'Live GPS route trails, geo-fenced selfie attendance, sales beat planning, on-field digital order booking, and OTP proof of delivery.',
    description:
      'Gain complete control over your fleet, field executives, and last-mile deliveries. Plan optimal daily beats, verify attendance with geo-fenced selfies, and capture OTP-verified customer handovers.',
    metrics: [
      { label: 'GPS Accuracy', value: '< 3m', sub: 'Live route & stop tracking' },
      { label: 'Delivery Handover', value: 'OTP Gated', sub: 'Verified proof of delivery' },
      { label: 'Field Attendance', value: 'Geo-Fenced', sub: 'Selfie & location verified' },
    ],
    capabilities: [
      {
        title: 'Live GPS & Route Beat Planning',
        points: [
          'Real-time vehicle & rep GPS breadcrumbs',
          'Territory beat assignment & deviation alerts',
        ],
      },
      {
        title: 'Geo-Fenced Attendance & Visits',
        points: [
          'Selfie + GPS check-in at customer locations',
          'Automated travel & daily expense logs',
        ],
      },
      {
        title: 'On-Field Order & OTP Delivery',
        points: [
          'Instant mobile order booking with live stock',
          '4-digit buyer OTP proof of delivery',
        ],
      },
      {
        title: 'Field Asset & AMC Tracking',
        points: [
          'Preventive service schedules for field units',
          'SLA ticket resolution & parts history',
        ],
      },
    ],
    recommendedSolution: 'Field & Fleet Tracking + 4M Smart Maintenance',
    recommendedSuites: [
      { name: 'Field & Fleet Tracking', route: '/solutions/supply-chain-logistics' },
      { name: '4M Smart Maintenance', route: '/solutions/4m-smart-maintenance' },
    ],
  },
  'enterprise-services': {
    slug: 'enterprise-services',
    title: 'Enterprise & Project Teams',
    titlePrefix: 'Enterprise & ',
    titleHighlight: 'Project Teams',
    badge: 'ENTERPRISE & PROJECT TEAMS',
    accent: '#DC2626',
    tagline:
      'Kanban sprints, Gantt timelines, role-based approval matrices, employee leave scheduling, and executive SLA dashboards for project-driven organizations.',
    description:
      'Run sprints, client projects, and SLA-bound service teams from a single visual workspace. Govern approvals with role-based matrices and track team capacity in real time.',
    metrics: [
      { label: 'Active Sprints', value: '14 Live', sub: 'On schedule across teams' },
      { label: 'Project Delivery', value: '98.4%', sub: 'Gantt & sprint SLA tracking' },
      { label: 'Approval Turnaround', value: '< 2 hrs', sub: 'Automated role routing' },
    ],
    capabilities: [
      {
        title: 'Kanban Sprints & Gantt Timelines',
        points: [
          'Visual sprint boards & milestone dependencies',
          'Real-time task ownership & blocker flags',
        ],
      },
      {
        title: 'Role-Based Approval Matrices',
        points: [
          'Multi-level sign-off workflows for tasks & budgets',
          'Complete audit trail of every approval',
        ],
      },
      {
        title: 'Employee Leave & Capacity Rosters',
        points: [
          'Integrated leave calendar & workload balancing',
          'Team availability visibility before sprint planning',
        ],
      },
      {
        title: 'Executive SLA Dashboards',
        points: [
          'Live delivery velocity & SLA compliance metrics',
          'Automated escalation alerts before deadlines slip',
        ],
      },
    ],
    recommendedSolution: 'SynkroBoard (Task & Project Suite)',
    recommendedSuites: [
      { name: 'SynkroBoard (Task & Project Suite)', route: '/solutions/task-project-suite' },
    ],
  },
};
