// Comprehensive Module Registry for all Solutions and Technology Modules
// Provides unique domain metadata, metrics, architecture pillars, and operational workflows for every module.

export const MODULES_REGISTRY = {
  // =========================================================================
  // SOLUTIONS — CATEGORY 1: CORE ERP & FINANCE
  // =========================================================================
  'erp-core': {
    id: 'erp-core',
    name: 'Enterprise ERP Core',
    category: 'CORE ERP & FINANCE',
    categorySlug: 'core-erp-finance',
    navigationOrigin: 'solutions',
    badge: 'Multi-Tenant Platform',
    tagline: 'Multi-tenant cloud core with high-concurrency database engine, master catalogs & role-based governance',
    description: 'The foundation of G Mark ERP. Combines centralized customer and vendor catalogs, role-based permission matrices (RBAC), multi-tenant data partitioning, and real-time ledger synchronization across distributed enterprise nodes.',
    metrics: [
      { label: '< 50ms Query Engine', sub: 'PostgreSQL & Prisma ORM', val: '50ms' },
      { label: 'Role-Based Access', sub: 'JWT Bearer & Granular RBAC', val: '100%' },
      { label: 'Audit Trail Lock', sub: 'Immutable Ledger Logs', val: 'ISO 27001' },
      { label: 'Multilingual Support', sub: 'English, Marathi & Hindi', val: '3 Langs' }
    ],
    pillars: [
      { title: 'Centralized Multi-Tenant Core', desc: 'Secure logical isolation of company branches, warehouses, and distributor networks within a unified relational database architecture.', badge: 'Multi-Tenancy' },
      { title: 'System Master Repositories', desc: 'Single source of truth for unified chart of accounts, statutory tax codes, item catalogs, and customer-vendor profiles.', badge: 'Data Integrity' },
      { title: 'Granular RBAC Security', desc: 'Cryptographically verified JWT sessions with field-level permissions for cashiers, storekeepers, accountants, and executive CFOs.', badge: 'Access Control' },
      { title: 'Real-Time Pub/Sub Event Bus', desc: 'Sub-second event dispatching across billing desks, mobile field agents, and warehouse pickers via Redis state pub/sub.', badge: 'Event Engine' }
    ],
    workflow: [
      { step: '1', title: 'Organization Hierarchy Setup', desc: 'Configure company entities, tax registrations (GSTIN), financial years, and branch associations.' },
      { step: '2', title: 'Master Data Seeding', desc: 'Import chart of accounts, HSN directories, product categories, and baseline price books.' },
      { step: '3', title: 'User Role Assignment', desc: 'Define granular permissions, branch access boundaries, and dual-authorization approval hierarchies.' },
      { step: '4', title: 'Live Ledger Orchestration', desc: 'Real-time synchronization across billing counters, mobile logistics apps, and central balance sheets.' }
    ],
    technicalSpecs: [
      { label: 'Database Architecture', value: 'PostgreSQL 16 with TimescaleDB Extension' },
      { label: 'ORM & Schema Migration', value: 'Prisma Type-Safe Client Layer' },
      { label: 'Authentication Engine', value: 'OAuth2 / JWT Bearer + AWS SNS OTP Verification' },
      { label: 'API Protocols', value: 'RESTful OpenAPI 3.0 & Bidirectional WebSockets' }
    ]
  },

  'double-entry-accounting': {
    id: 'double-entry-accounting',
    name: 'Double-Entry Accounting',
    category: 'CORE ERP & FINANCE',
    categorySlug: 'core-erp-finance',
    navigationOrigin: 'solutions',
    badge: 'Statutory Finance',
    tagline: 'Standard double-entry journal postings, Chart of Accounts, four statutory voucher types & trial balance',
    description: 'Institutional-grade financial bookkeeping strictly governed by Luca Pacioli double-entry rules. Automates journal vouchers, payment receipts, contra transfers, and dynamic trial balance generation.',
    metrics: [
      { label: 'Mathematical Balance', sub: 'Debits = Credits Always', val: '100.0%' },
      { label: 'Voucher Coverage', sub: 'Receipt, Payment, Journal, Contra', val: '4 Types' },
      { label: 'Trial Balance Lag', sub: 'Real-Time Posting Roll-up', val: '0 Sec' },
      { label: 'Compliance Grade', sub: 'MCA & ICAI Standardized', val: 'Audit-Ready' }
    ],
    pillars: [
      { title: 'Universal Dual-Entry Balancing', desc: 'Every business event automatically verifies Debit = Credit equality before committing to the general ledger table.', badge: 'Zero Variance' },
      { title: 'Five-Tier Chart of Accounts', desc: 'Standardized hierarchical ledger structure categorizing Assets, Liabilities, Equity, Incomes, and Expenses.', badge: 'Statutory CoA' },
      { title: 'Four Statutory Voucher Protocols', desc: 'Dedicated interfaces for Bank/Cash Receipts, Vendor Payments, Internal Contra Transfers, and Depreciation Journals.', badge: 'Voucher Engine' },
      { title: 'Instantaneous Trial Balance', desc: 'Live computation of ledger debit/credit balances eliminates month-end closing bottlenecks.', badge: 'Instant Closing' }
    ],
    workflow: [
      { step: '1', title: 'Transaction Ingestion', desc: 'Capture economic events from sales invoices, vendor bills, payroll, or bank debits.' },
      { step: '2', title: 'Ledger Account Mapping', desc: 'Resolve source and destination accounts according to standard accounting rules.' },
      { step: '3', title: 'Dual-Entry Validation', desc: 'Enforce mathematical balance check (Σ Debits === Σ Credits) with currency precision.' },
      { step: '4', title: 'General Ledger Posting', desc: 'Append immutable ledger entry with timestamp and user signature for auditor traceability.' }
    ],
    technicalSpecs: [
      { label: 'Accounting Standards', value: 'Ind AS / IFRS Double-Entry Compliant' },
      { label: 'Currency Precision', value: 'High-precision 4-decimal numeric type' },
      { label: 'Audit Trail', value: 'Tamper-evident append-only ledger transaction log' },
      { label: 'Reporting Outputs', value: 'General Ledger, Cash Book, Trial Balance, P&L' }
    ]
  },

  'gst-eway-invoicing': {
    id: 'gst-eway-invoicing',
    name: 'GST & E-Way Invoicing',
    category: 'CORE ERP & FINANCE',
    categorySlug: 'core-erp-finance',
    navigationOrigin: 'solutions',
    badge: 'Tax Compliance',
    tagline: 'Automated CGST/SGST/IGST computation, statutory HSN directory, 12-digit E-Way bills & audit-locked invoices',
    description: 'Complete Indian statutory tax engine. Dynamically applies intra-state CGST+SGST or inter-state IGST, automatically validates consignment value against the ₹50,000 threshold for E-Way Bills, and generates print-ready QR invoices.',
    metrics: [
      { label: 'Tax Accuracy', sub: 'CGST, SGST & IGST Engine', val: '100%' },
      { label: 'HSN Directory', sub: 'Pre-seeded Goods & Services', val: '5,000+' },
      { label: 'E-Way Bill Ingest', sub: 'Automated 12-Digit Slip', val: 'Instant' },
      { label: 'Invoice Locking', sub: 'Tamper-Proof Audit Lock', val: 'Immutable' }
    ],
    pillars: [
      { title: 'Dynamic State GST Rules', desc: 'Auto-detects supplier vs recipient state code to trigger intra-state split (CGST+SGST) or inter-state IGST.', badge: 'Tax Logic' },
      { title: 'Statutory HSN/SAC Database', desc: 'Pre-loaded directory of goods and service codes with verified tax tier rates (0%, 5%, 12%, 18%, 28%).', badge: 'HSN Catalog' },
      { title: 'Automated E-Way Bill Lifecycle', desc: 'Flags dispatches above ₹50,000 and generates Part-A / Part-B transport documentation with vehicle mapping.', badge: 'Logistics Tax' },
      { title: 'Immutable Invoice Verification', desc: 'Post-generation invoice locking prevents retrospective modifications, ensuring statutory GST audit safety.', badge: 'Audit Safe' }
    ],
    workflow: [
      { step: '1', title: 'GSTIN & Place of Supply Validation', desc: 'Verify recipient GSTIN format and resolve supply jurisdiction.' },
      { step: '2', title: 'HSN-Driven Tax Calculation', desc: 'Lookup item statutory rates and calculate base, cess, and net tax payable.' },
      { step: '3', title: 'E-Way Bill Generation', desc: 'Bind transporter ID, vehicle license plate, and distance into compliant transport slip.' },
      { step: '4', title: 'QR Invoicing & Filing Export', desc: 'Generate printable tax invoice with QR code and export monthly GSTR-1/3B JSONs.' }
    ],
    technicalSpecs: [
      { label: 'Statutory Regulations', value: 'GST Act 2017 & NIC E-Way Bill Portal Schema' },
      { label: 'Tax Rates Handled', value: '0% (Nil), 5%, 12%, 18%, 28% + Statutory Cess' },
      { label: 'Data Export Formats', value: 'Official GSTR-1 & GSTR-3B Compliant JSON / CSV' },
      { label: 'Barcode/QR Code', value: 'Dynamic B2B e-Invoicing QR Code Matrix' }
    ]
  },

  'sales-purchase-orders': {
    id: 'sales-purchase-orders',
    name: 'Sales & Purchase Orders',
    category: 'CORE ERP & FINANCE',
    categorySlug: 'core-erp-finance',
    navigationOrigin: 'solutions',
    badge: 'Order Processing',
    tagline: 'End-to-end commercial lifecycle: Quotation to Billing, and Vendor Purchase Order to Inward GRN',
    description: 'Governs high-volume trade workflows with strict document linkages. Sales pipeline handles Quotations, SO Confirmation, Delivery Challans, and Invoicing. Procurement pipeline handles Purchase Requisitions, PO Approval, Goods Receipt Notes (GRN), and 3-way matching.',
    metrics: [
      { label: 'Sales Fulfillment', sub: '5-Stage Order-to-Cash', val: '5 Steps' },
      { label: 'Procurement Matching', sub: 'PO vs GRN vs Vendor Bill', val: '3-Way Match' },
      { label: 'Approval Speed', sub: 'Automated Thresholds', val: '< 2 Hrs' },
      { label: 'Order Traceability', sub: 'Unique Document Barcodes', val: '100%' }
    ],
    pillars: [
      { title: 'Order-to-Cash (O2C) Discipline', desc: 'Full sequential chain from quotation creation to customer invoice and receipt voucher allocation.', badge: 'Sales Engine' },
      { title: 'Procure-to-Pay (P2P) Governance', desc: 'Enforces purchase requisition approvals, multi-vendor rate comparisons, and formal PO generation.', badge: 'Procurement' },
      { title: '3-Way Invoice Matching', desc: 'Guarantees vendor invoices are matched against approved PO line quantities and physical GRN receipts before payment.', badge: 'Leakage Control' },
      { title: 'Credit Limit & Risk Controls', desc: 'Prevents delivery challan creation if customer outstanding receivables exceed assigned credit ceiling.', badge: 'Credit Safety' }
    ],
    workflow: [
      { step: '1', title: 'Quotation / Requisition Stage', desc: 'Create price estimate for buyer or internal department purchase indent.' },
      { step: '2', title: 'Formal Order Confirmation', desc: 'Approve Sales Order (SO) or Purchase Order (PO) with locked commercial terms.' },
      { step: '3', title: 'Physical Movement (Challan / GRN)', desc: 'Generate warehouse pick slip & delivery challan or receive goods via QC inspection note.' },
      { step: '4', title: 'Commercial Billing & Settlement', desc: 'Generate statutory tax invoice or register vendor bill with 3-way line matching.' }
    ],
    technicalSpecs: [
      { label: 'Workflow Stages', value: '5-Step Sales Cycle & 5-Step Procurement Cycle' },
      { label: 'Matching Algorithm', value: 'Strict 3-Way Line Item Quantity & Price Verification' },
      { label: 'Document Numbering', value: 'Customizable Prefix / Suffix / Financial Year Sequences' },
      { label: 'Delivery Integration', value: 'Direct Dispatch Challan to E-Way Bill Bridge' }
    ]
  },

  'multi-warehouse-inventory': {
    id: 'multi-warehouse-inventory',
    name: 'Multi-Warehouse Inventory',
    category: 'CORE ERP & FINANCE',
    categorySlug: 'core-erp-finance',
    navigationOrigin: 'solutions',
    badge: 'Stock Logistics',
    tagline: 'Multi-depot stock allocation, Available-to-Promise (ATP) reservations, zero-negative stock lock & transfer orders',
    description: 'Enterprise multi-location inventory management. Tracks physical on-hand stock, sales-reserved allocations, and Available-to-Promise (ATP) stock across mother hubs, regional depots, and field collection points with strict FIFO/FEFO batch controls.',
    metrics: [
      { label: 'Negative Stock Risk', sub: 'Zero Tolerance System Lock', val: '0.0%' },
      { label: 'Stock Calculation', sub: 'On-Hand · Reserved · ATP', val: '3-State' },
      { label: 'Transfer Tracking', sub: 'Live In-Transit Ledgers', val: 'STO Ready' },
      { label: 'Batch Traceability', sub: 'First-Expiry-First-Out', val: 'FIFO / FEFO' }
    ],
    pillars: [
      { title: 'Three-State Real-Time Allocation', desc: 'Differentiates physical stock, committed customer reservations, and Available-to-Promise (ATP) quantities.', badge: 'Stock Accuracy' },
      { title: 'Zero-Negative Stock Hard Lock', desc: 'System-level validation rejects dispatch creation if ATP is insufficient, eliminating inventory variance.', badge: 'Integrity' },
      { title: 'Inter-Warehouse Transfers (STO)', desc: 'Hub-and-spoke stock movement with in-transit accounts, vehicle manifests, and receiving depot QC.', badge: 'Logistics' },
      { title: 'Batch & Expiry Traceability', desc: 'Granular lot tracking enforcing FIFO / FEFO rotation to safeguard perishable agricultural inputs and medicines.', badge: 'Batch Control' }
    ],
    workflow: [
      { step: '1', title: 'Depot Hierarchy Definition', desc: 'Organize mother hubs, regional distribution centers, and field retail nodes.' },
      { step: '2', title: 'Inward Ingestion via GRN', desc: 'Receive consignments with batch numbers, manufacturing dates, and bin assignments.' },
      { step: '3', title: 'Real-Time Order Reservation', desc: 'Lock stock for confirmed sales orders without physically moving items from bins.' },
      { step: '4', title: 'Pick, Pack & STO Dispatch', desc: 'Generate pick waves and stock transfer manifests with automatic transit balance accounting.' }
    ],
    technicalSpecs: [
      { label: 'Inventory Valuation', value: 'FIFO, Weighted Average Cost (WAC) & Batch Costing' },
      { label: 'Allocation Model', value: 'Physical On-Hand - Open Sales Commitments = ATP' },
      { label: 'Barcode Support', value: 'Code 128, QR Code, GS1 DataMatrix' },
      { label: 'Audit Reconciliation', value: 'Cycle Counting, Annual Physical Audit & Variance Journal' }
    ]
  },

  'branch-ledger-cashflow': {
    id: 'branch-ledger-cashflow',
    name: 'Branch Ledger & Cashflow',
    category: 'CORE ERP & FINANCE',
    categorySlug: 'core-erp-finance',
    navigationOrigin: 'solutions',
    badge: 'Treasury & Ledger',
    tagline: 'Multi-branch distributed accounting, daily cashbook, BRS bank reconciliation & real-time Profit & Loss reporting',
    description: 'Empowers distributed branch accountants with local billing independence while giving corporate finance instant consolidated Profit & Loss, balance sheets, and daily cashflow forecasting with automatic inter-branch contra eliminations.',
    metrics: [
      { label: 'Consolidation Lag', sub: 'Real-Time General Ledger', val: '0 Sec' },
      { label: 'Inter-Branch Contra', sub: 'Auto Elimination of Doubles', val: '100%' },
      { label: 'Bank Reconciliation', sub: 'Daily Electronic BRS', val: 'Automated' },
      { label: 'Statutory Reports', sub: 'Schedule III P&L & Balance Sheet', val: 'Instant' }
    ],
    pillars: [
      { title: 'Inter-Branch Contra Elimination', desc: 'Prevents internal turnover inflation by automatically eliminating mutual branch debit/credit transfers.', badge: 'Consolidation' },
      { title: 'Daily Cashbook & Electronic BRS', desc: 'Reconciles bank statements against recorded payments to track unpresented cheques and direct ECS debits.', badge: 'Bank Reconcile' },
      { title: 'Receivables & Payables Aging', desc: 'Categorizes debtor/creditor balances into 30, 60, 90, and 120+ day buckets with credit freeze alerts.', badge: 'Working Capital' },
      { title: 'Real-Time Profit & Loss (P&L)', desc: 'Instantaneous computation of Trading Accounts, Gross Margins, and Net Operating Surplus across branches.', badge: 'P&L Statement' }
    ],
    workflow: [
      { step: '1', title: 'Branch Ledger Partitioning', desc: 'Establish autonomous chart of accounts and sub-ledgers for each company branch.' },
      { step: '2', title: 'Daily Counter Reconciliation', desc: 'Close daily cash drawers, verify POS credit batches, and import electronic bank statements.' },
      { step: '3', title: 'Inter-Branch Contra Matching', desc: 'Pair internal supply bills and transfer orders to zero out reciprocal balances.' },
      { step: '4', title: 'Consolidated Statement Roll-Up', desc: 'Generate multi-branch consolidated P&L, balance sheets, and liquidity forecast models.' }
    ],
    technicalSpecs: [
      { label: 'Reporting Framework', value: 'Indian Companies Act Schedule III & Ind AS' },
      { label: 'BRS Matching Engine', value: 'Algorithmic Cheque Number, UTR & Amount Matching' },
      { label: 'Aging Interval', value: 'Configurable 30 / 60 / 90 / 120+ Day Aging Buckets' },
      { label: 'Multi-Currency Support', value: 'INR Base Currency with FX Revaluation Support' }
    ]
  },

  // =========================================================================
  // SOLUTIONS — CATEGORY 2: INDUSTRIAL & IOT SUITE (4M CMMS)
  // =========================================================================
  'cmms-suite': {
    id: 'cmms-suite',
    name: '4M Smart CMMS Suite',
    category: 'INDUSTRIAL & IOT SUITE',
    categorySlug: '4m-operations-cmms',
    navigationOrigin: 'solutions',
    badge: 'Industrial Operations',
    tagline: 'Complete equipment maintenance software built on the proven 4M industrial framework',
    description: 'Complete equipment maintenance software built on the proven 4M industrial framework—connecting your technicians (Man), machines (Machine), spare parts (Material), and safety checklists (Method) in one place.',
    metrics: [
      { label: 'Less unplanned machine downtime', sub: 'Predictive & PM Scheduling', val: '42%' },
      { label: 'Faster breakdown repair time', sub: 'Mean Time to Repair', val: '-38%' },
      { label: 'Digital job & audit trail', sub: 'Zero Paper Paperless Floor', val: '100%' },
      { label: 'ISO 55000 maintenance standards', sub: 'ISO 55000 Asset Standard', val: 'Certified' }
    ],
    pillars: [
      { title: '4M Maintenance Framework', desc: 'Connects technician schedules, live machine health, spare parts stock, and step-by-step repair checklists in every job.', badge: '4M Core' },
      { title: 'Automatic Breakdown Work Orders', desc: 'Creates and assigns repair tickets automatically when a machine sensor triggers an alert or a scheduled service is due.', badge: 'Work Orders' },
      { title: 'Complete Machine & Equipment Directory', desc: 'Organizes every plant, production line, machine, and sub-part with full warranty, manual, and service history.', badge: 'Asset Directory' },
      { title: 'Mobile Technician App', desc: 'Lets technicians scan machine QR codes, upload repair photos, log spare parts used, and sign off jobs on mobile.', badge: 'Mobile App' }
    ],
    workflow: [
      { step: '1', title: 'Machine & Asset Setup', desc: 'Register machines, organize plant lines, and attach manuals and safety checklists.' },
      { step: '2', title: 'Preventive Service Schedules', desc: 'Set automatic service reminders based on calendar dates, machine runtime hours, or sensor alerts.' },
      { step: '3', title: 'Mobile Repair Execution', desc: 'Technicians scan the machine QR code, complete checklist steps, and log spare parts used.' },
      { step: '4', title: 'Downtime & Cost Reports', desc: 'Track repair speed, recurring breakdowns, and maintenance costs to prevent future bottlenecks.' }
    ],
    technicalSpecs: [
      { label: 'Asset Framework', value: '4M Maintenance Method (Man, Machine, Material, Method)' },
      { label: 'Service Triggers', value: 'Calendar Dates, Meter Readings, Runtime Hours & Live Sensor Alerts' },
      { label: 'Performance Metrics', value: 'Repair Speed (MTTR), Uptime Reliability (MTBF), Equipment Efficiency (OEE) & Staff Workload' },
      { label: 'ERP & Stock Sync', value: 'Direct sync with G-Mark Accounting & Warehouse Spare Parts Inventory' }
    ]
  },

  'machine-health-mtbf': {
    id: 'machine-health-mtbf',
    name: 'Machine Health & MTBF/MTTR',
    category: 'INDUSTRIAL & IOT SUITE',
    categorySlug: '4m-operations-cmms',
    navigationOrigin: 'solutions',
    badge: 'Reliability Analytics',
    tagline: 'Real-time Mean Time Between Failures (MTBF) and Mean Time to Repair (MTTR) calculation engine',
    description: 'Track machine health, uptime reliability (MTBF), repair speed (MTTR), and overall equipment efficiency (OEE) in real time—so you spot recurring breakdown patterns before they halt production.',
    metrics: [
      { label: 'Uptime tracking accuracy (MTBF)', sub: 'Mean Time Between Failures', val: '99.9%' },
      { label: 'Repair speed tracking (MTTR)', sub: 'Time to Detect vs. Resolve', val: 'Minute-Level' },
      { label: 'Availability, speed & output quality', sub: 'Availability, Perf., Quality', val: 'Live OEE' },
      { label: 'Step-by-step root cause checks', sub: 'Root Cause Analysis', val: '5-Why Guided' }
    ],
    pillars: [
      { title: 'Automatic Uptime Tracking (MTBF)', desc: 'Continuously measures how long each machine runs between breakdowns so you know which equipment needs attention.', badge: 'Uptime Tracking' },
      { title: 'Step-by-Step Repair Time Breakdown (MTTR)', desc: 'Splits total repair time into alert response, diagnosis, spare parts pickup, and actual fix time to remove delays.', badge: 'Repair Breakdown' },
      { title: '5-Why Root Cause Analysis', desc: 'Guides maintenance teams through Fishbone and 5-Why checklists after every breakdown so the same issue never repeats.', badge: 'Root Cause Check' },
      { title: 'Early Wear & Failure Warnings', desc: 'Watches gradual drops in machine performance and alerts your team before minor wear turns into a major breakdown.', badge: 'Early Warnings' }
    ],
    workflow: [
      { step: '1', title: 'Instant Breakdown Alert', desc: 'A machine sensor or operator logs a stop event and immediately opens a live repair ticket.' },
      { step: '2', title: 'Automatic Repair Timer', desc: 'The repair timer starts automatically and alerts supervisors if a fix takes longer than expected.' },
      { step: '3', title: 'Guided Fix & Root Cause', desc: 'Technicians record the exact root cause, parts replaced, and sign off once the machine restarts.' },
      { step: '4', title: 'Live Health Score Update', desc: 'Machine uptime (MTBF) and repair speed (MTTR) scores update automatically for future planning.' }
    ],
    technicalSpecs: [
      { label: 'Uptime Formula (MTBF)', value: 'Total Operating Hours ÷ Total Breakdown Count' },
      { label: 'Repair Speed Formula (MTTR)', value: 'Total Downtime Hours ÷ Total Breakdowns Resolved' },
      { label: 'Root Cause Templates', value: 'Built-in 5-Why, Fishbone (Ishikawa) & Failure Mode Checklists' },
      { label: 'Exportable Reports', value: 'One-click PDF Audit Packs, Excel Logs & Executive Summaries' }
    ]
  },

  'preventive-maintenance': {
    id: 'preventive-maintenance',
    name: 'Preventive Maintenance',
    category: 'INDUSTRIAL & IOT SUITE',
    categorySlug: '4m-operations-cmms',
    navigationOrigin: 'solutions',
    badge: 'Proactive Care',
    tagline: 'Automated calendar, operating-hour, and telemetry-triggered PM scheduling with parts reservation',
    description: 'Replace last-minute breakdown firefighting with scheduled preventive care. Automatically schedule daily, weekly, and overhaul maintenance tasks based on calendar dates or actual machine run-hours.',
    metrics: [
      { label: 'Fewer sudden breakdowns', sub: 'Unexpected Line Halts', val: '-65%' },
      { label: 'On-time service completion', sub: 'On-Time Task Execution', val: '98.4%' },
      { label: 'Longer machine lifespan', sub: 'Extended Asset Longevity', val: '+3.5 Yrs' },
      { label: 'Automatic service reminders', sub: 'Auto-Gen PM Work Orders', val: '100%' }
    ],
    pillars: [
      { title: 'Flexible Schedule Triggers', desc: 'Schedule maintenance automatically by calendar dates, machine operating hours, cycle counts, or live sensor alerts.', badge: 'Flexible Triggers' },
      { title: 'Automatic Spare Parts Reservation', desc: 'Reserves required lubricants, filters, gaskets, and belts in your warehouse before the scheduled service window begins.', badge: 'Parts Reservation' },
      { title: 'Skill-Based Technician Assignment', desc: 'Assigns high-voltage, hydraulic, or specialized jobs only to certified technicians with the right safety clearance.', badge: 'Certified Staff' },
      { title: 'Digital Inspection & Audit Logs', desc: 'Captures digital technician sign-offs and location-verified timestamps to prove every safety check was completed.', badge: 'Digital Logs' }
    ],
    workflow: [
      { step: '1', title: 'Service Plan Setup', desc: 'Set up service intervals and attach step-by-step inspection checklists for every machine.' },
      { step: '2', title: 'Usage & Timer Tracking', desc: 'System tracks calendar days, runtime hours, or machine cycle counts automatically.' },
      { step: '3', title: 'Auto Work Order & Parts Reserve', desc: 'Creates the service ticket and reserves needed spare parts in stock ahead of time.' },
      { step: '4', title: 'Digital Sign-Off & History', desc: 'Technician completes the checklist, logs spare parts used, and signs off digitally.' }
    ],
    technicalSpecs: [
      { label: 'Schedule Triggers', value: 'Calendar (Daily / Weekly / Monthly), Machine Run-Hours & Cycle Counts' },
      { label: 'Checklist Types', value: 'Pass / Fail Checks, Meter Readings, Photo Proof & Safety Sign-Offs' },
      { label: 'Spare Parts Sync', value: 'Direct connection with G-Mark Warehouse Inventory & Auto-Reorder' },
      { label: 'Instant Alerts', value: 'SMS, WhatsApp, Email & Mobile App Push Notifications' }
    ]
  },

  'digital-sops-checklists': {
    id: 'digital-sops-checklists',
    name: 'Digital SOPs & Checklists',
    category: 'INDUSTRIAL & IOT SUITE',
    categorySlug: '4m-operations-cmms',
    navigationOrigin: 'solutions',
    badge: 'Standardization',
    tagline: 'Interactive step-by-step procedures, photo defect logging & mandatory safety checklist protocols',
    description: 'Turn paper instruction binders into easy, step-by-step mobile checklists. Enforce exact order of steps, automatic safe-range checks on meter readings, and mandatory photo proof before any job is signed off.',
    metrics: [
      { label: 'Fewer human errors on the floor', sub: 'Standardized SOP Checklists', val: '80%' },
      { label: 'Mandatory photo proof on jobs', sub: 'Mandatory Inspection Proof', val: '100%' },
      { label: 'Instant audit record lookup', sub: 'Instant Evidence Retrieval', val: '< 10s' },
      { label: 'English, Hindi & regional support', sub: 'Vernacular Text Support', val: '3 Langs' }
    ],
    pillars: [
      { title: 'Safe-Range Value Checks', desc: 'Checks technician meter readings against safe min/max limits and flags any unsafe values immediately.', badge: 'Value Guard' },
      { title: 'Mandatory Photo Proof', desc: 'Requires technicians to capture live photos of completed repairs, panel settings, and safety gauges before closing a job.', badge: 'Photo Proof' },
      { title: 'Digital Lockout-Tagout (LOTO) Safety', desc: 'Enforces mandatory power-isolation and safety verification checklists before high-risk electrical or machine repairs begin.', badge: 'LOTO Safety' },
      { title: 'Regional Language & Voice Guidance', desc: 'Lets technicians read instructions or listen to voice-guided checklist steps in English, Hindi, or local regional languages.', badge: 'Vernacular Floor' }
    ],
    workflow: [
      { step: '1', title: 'Create Digital Checklist', desc: 'Build reusable step-by-step checklists with diagrams, safe-value limits, and safety warnings.' },
      { step: '2', title: 'Attach to Maintenance Jobs', desc: 'Link checklists automatically to scheduled maintenance or breakdown repair tickets.' },
      { step: '3', title: 'Guided Mobile Walkthrough', desc: 'Technicians follow steps one by one on mobile, entering readings and taking photos.' },
      { step: '4', title: 'Supervisor Review & Sign-Off', desc: 'Supervisors verify completed steps and sign off digitally with a permanent audit log.' }
    ],
    technicalSpecs: [
      { label: 'Checklist Inputs', value: 'Yes / No Toggles, Number Readings, Text Notes, Photos & Digital Signatures' },
      { label: 'Photo Evidence Storage', value: 'Secure cloud storage with automatic date, time & location stamps' },
      { label: 'Version & Change History', value: 'Full revision history with engineering manager approval workflows' },
      { label: 'Offline Mobile Mode', value: 'Works smoothly without internet and auto-syncs once back online' }
    ]
  },

  'spare-parts-inventory': {
    id: 'spare-parts-inventory',
    name: 'Spare Parts & Inventory',
    category: 'INDUSTRIAL & IOT SUITE',
    categorySlug: '4m-operations-cmms',
    navigationOrigin: 'solutions',
    badge: 'MRO Optimization',
    tagline: 'Maintenance, Repair & Operations (MRO) spare parts tracking, bin locations & automated reorder triggers',
    description: 'Prevent machine delays caused by missing spare parts. Track critical parts across main store rooms, production-line lockers, and technician vans with automatic low-stock alerts and one-click purchase requests.',
    metrics: [
      { label: 'Critical spare part stockouts', sub: 'Critical Spares Deficit', val: '< 0.5%' },
      { label: 'Lower excess inventory cost', sub: 'Carrying Cost Reduction', val: '-24%' },
      { label: 'Barcode & shelf accuracy', sub: 'Barcode & Bin Verification', val: '99.8%' },
      { label: 'Low-stock purchase requests', sub: 'Direct Purchase Requisitions', val: 'Automated' }
    ],
    pillars: [
      { title: 'Priority Stock Classification (ABC / VED)', desc: 'Groups spare parts by cost and machine criticality (Vital, Essential, Desirable) so must-have components are always in stock.', badge: 'ABC / VED Matrix' },
      { title: 'Exact Shelf, Bin & Locker Location', desc: 'Maps every part to its exact store aisle, rack, bin, or line-side locker so technicians find parts in seconds during emergencies.', badge: 'Shelf & Bin Mapping' },
      { title: 'Instant Barcode Issue to Work Orders', desc: 'Scanning a spare part during a repair automatically deducts it from stock and adds the cost directly to that machine\'s maintenance record.', badge: 'Instant Barcode Deduct' },
      { title: 'Repairable & Refurbished Parts Tracking', desc: 'Tracks high-value repairable parts (such as motors, pumps, and gearboxes) across multiple repair and reuse cycles.', badge: 'Refurbished Stock' }
    ],
    workflow: [
      { step: '1', title: 'Part Setup & Priority Rating', desc: 'Register part codes, compatible machines, and priority levels (Vital, Essential, Desirable).' },
      { step: '2', title: 'Shelf & Bin Barcode Labeling', desc: 'Assign parts to exact store shelves or lockers with scannable QR and barcode labels.' },
      { step: '3', title: 'Mobile Scan & Repair Issue', desc: 'Technicians scan parts out on mobile, linking usage straight to the repair job and machine cost.' },
      { step: '4', title: 'Automatic Low-Stock Reorder', desc: 'System raises a purchase request automatically whenever any spare part drops below safe stock levels.' }
    ],
    technicalSpecs: [
      { label: 'Stock Classification', value: 'Cost-Based (ABC) + Machine Criticality (Vital, Essential, Desirable)' },
      { label: 'Barcode & QR Support', value: '1D Barcodes, QR Codes & Mobile Camera Scanning' },
      { label: 'ERP & Accounting Sync', value: 'Direct sync with G-Mark Purchasing, Warehouse Stock & Cost Ledgers' },
      { label: 'Smart Reorder Rules', value: 'Automatic min-max stock alerts based on usage speed and supplier delivery time' }
    ]
  },

  'downtime-reduction-engine': {
    id: 'downtime-reduction-engine',
    name: 'Downtime Reduction Engine',
    category: 'INDUSTRIAL & IOT SUITE',
    categorySlug: '4m-operations-cmms',
    navigationOrigin: 'solutions',
    badge: 'Productivity Optimization',
    tagline: 'Pareto breakdown analysis, loss-tree categorization & machine stoppage alerts for maximum plant productivity',
    description: 'Turn machine stoppage data into higher daily output. Spot your top causes of downtime (80/20 analysis), track shift handover delays, and trigger instant supervisor alerts before short stops turn into long breakdowns.',
    metrics: [
      { label: 'Higher plant-wide production output', sub: 'Plant-Wide Throughput', val: '+ 18%' },
      { label: 'Identifies top 80/20 downtime causes', sub: 'Identifies 80/20 Downtime Causes', val: 'Instant' },
      { label: 'Catches brief stops & slowdowns', sub: 'Sub-Minute Halt Alerts', val: 'Continuous' },
      { label: 'Automatic supervisor escalation', sub: 'Escalation Alert Ladder', val: '< 3 Mins' }
    ],
    pillars: [
      { title: 'Top Downtime Causes (80/20 Analysis)', desc: 'Automatically ranks machines and failure reasons by total hours lost so your team fixes the highest-impact issues first.', badge: '80/20 Analysis' },
      { title: 'Clear Stop-Reason Categories', desc: 'Organizes every machine stoppage into clear categories—Planned Maintenance, Setup Changeover, Material Shortage, or Breakdown.', badge: 'Stop Categories' },
      { title: 'Instant Supervisor Escalation Alerts', desc: 'Sends automated SMS or WhatsApp alerts to shift supervisors and plant managers if a stopped machine is not restarted on time.', badge: 'Instant Escalation' },
      { title: 'Shift Handover & Break Delay Tracking', desc: 'Highlights production slowdowns and startup delays during operator shift changes and meal breaks so teams stay on schedule.', badge: 'Shift Tracking' }
    ],
    workflow: [
      { step: '1', title: 'Instant Stop Detection', desc: 'Detects a machine stoppage or speed drop automatically via sensor or operator screen.' },
      { step: '2', title: 'One-Tap Stop Reason Selection', desc: 'Operator selects the exact stop reason on a simple tablet or mobile screen in seconds.' },
      { step: '3', title: 'Timed Supervisor Alerts', desc: 'If a line stays stopped past set limits, alerts escalate automatically from supervisor to plant head.' },
      { step: '4', title: 'Weekly Improvement Reviews', desc: 'Weekly Pareto charts highlight top recurring delays so teams fix root causes permanently.' }
    ],
    technicalSpecs: [
      { label: 'Stoppage Categories', value: 'Standardized 6 Big Losses & Custom Machine Stop Reason Lists' },
      { label: 'Operator Tablet Prompts', value: 'Configurable Stop Alerts (e.g., 30-Sec, 1-Min, or 5-Min Delay Thresholds)' },
      { label: 'Supervisor Alert Ladder', value: 'Multi-Level SMS, WhatsApp & Display Board Escalation Rules' },
      { label: 'Shift & Line Reports', value: 'Shift-by-Shift Efficiency, Changeover Time & Top Downtime Summaries' }
    ]
  },

  // =========================================================================
  // SOLUTIONS — CATEGORY 3: INDUSTRIAL IOT & G-NOVA
  // =========================================================================
  'g-nova-iot-dashboard': {
    id: 'g-nova-iot-dashboard',
    name: 'G-Nova IoT Dashboard',
    category: 'INDUSTRIAL IOT & G-NOVA',
    categorySlug: 'industrial-iot-gnova',
    navigationOrigin: 'solutions',
    badge: 'Telemetry Cockpit',
    tagline: 'Central industrial IoT cockpit with real-time sensor streams, asset mimic diagrams & trip alerts',
    description: 'Enterprise telemetry management platform. Connects factory PLCs, remote booster pumps, fire hydrants, and municipal water stations into a unified SCADA-grade real-time web dashboard powered by WebSockets and TimescaleDB.',
    metrics: [
      { label: 'Sensor Stream Latency', sub: 'Sub-Second Edge Telemetry', val: '< 50ms' },
      { label: 'Device Connectivity', sub: 'MQTT & Modbus Gateways', val: '10,000+' },
      { label: 'Historical Resolution', sub: 'High-Density Timeseries', val: '50 Hz' },
      { label: 'Trip Notification', sub: 'Multi-Channel Push & SMS', val: '< 1 Sec' }
    ],
    pillars: [
      { title: 'Interactive SCADA Mimic Diagrams', desc: 'Visual equipment line diagrams displaying live motor currents, pipe pressures, water levels, and valve states.', badge: 'SCADA Mimic' },
      { title: 'Sub-Second Timeseries Telemetry', desc: 'Captures high-frequency electrical and hydraulic sensor readings with zero dropped packets over low-bandwidth 4G.', badge: 'High Density' },
      { title: 'Configurable Alarm Thresholds', desc: 'Customizable high/low warning and critical emergency trip thresholds with audible and visual alerts.', badge: 'Alarm Matrix' },
      { title: 'Historical Trend Overlays', desc: 'Compare historical run-cycles and energy consumption patterns across days, weeks, and seasons.', badge: 'Trend Curves' }
    ],
    workflow: [
      { step: '1', title: 'Edge Hardware Commissioning', desc: 'Mount G-Nova AIPCU microcontroller gateway to industrial control panel.' },
      { step: '2', title: 'Sensor Channel Mapping', desc: 'Bind 4-20mA pressure transmitters, PT100 thermal sensors, and digital dry contacts.' },
      { step: '3', title: 'Secure MQTT Transmission', desc: 'Edge gateway streams encrypted QoS-2 sensor packets to central telemetry cloud.' },
      { step: '4', title: 'Live Visualization & Control', desc: 'Display animated mimic diagrams and trigger automated emergency pump relays.' }
    ],
    technicalSpecs: [
      { label: 'Communication Protocol', value: 'MQTT v5.0 with TLS 1.3 Encryption & QoS 2' },
      { label: 'Timeseries Database', value: 'TimescaleDB hypertables with automated chunk compression' },
      { label: 'Dashboard Technology', value: 'SVG Canvas Mimic with WebSocket Bidirectional Data Flow' },
      { label: 'Gateway Hardware', value: 'G-Nova AIPCU Industrial Arm Cortex-M4 Microcontroller' }
    ]
  },

  'sub-second-telemetry': {
    id: 'sub-second-telemetry',
    name: 'Sub-Second 50Hz Telemetry',
    category: 'INDUSTRIAL & IOT SUITE',
    categorySlug: 'industrial-iot-gnova',
    navigationOrigin: 'solutions',
    badge: 'High-Frequency Monitoring',
    tagline: '50Hz continuous voltage, current, and vibration telemetry stream for high-speed diagnostic capture',
    description: 'High-speed sensor monitoring built for heavy industrial motors and power panels. Captures 50 live readings every second to spot sudden voltage spikes, startup power surges, and abnormal machine vibration before equipment gets damaged.',
    metrics: [
      { label: '50 live sensor readings per second', sub: 'High-Speed Rate', val: '50 Hz' },
      { label: 'Catches split-second power spikes', sub: 'Spike Detection', val: '20ms Window' },
      { label: 'Smart data compression on cellular', sub: 'Bandwidth Saved', val: '92% Saved' },
      { label: 'Zero missed readings with local buffer', sub: 'Reliability SLA', val: '99.99%' }
    ],
    pillars: [
      { title: 'Split-Second Voltage Spike Detection', desc: 'Catches millisecond power drops and voltage surges that normal 1-minute meters completely miss.', badge: 'Spike Detection' },
      { title: 'Smart Data Compression at the Machine', desc: 'Filters out repetitive idle readings at the gateway so you save up to 92% on mobile and cloud data costs.', badge: 'Smart Compression' },
      { title: 'Motor Startup Surge Analysis', desc: 'Tracks motor startup current spikes to spot early bearing wear, loose belts, or mechanical friction before failure.', badge: 'Surge Analysis' },
      { title: '3-Phase Power & Load Balance', desc: 'Monitors all 3 electrical phases together to detect phase imbalance, power factor drops, and energy waste.', badge: 'Phase Balance' }
    ],
    workflow: [
      { step: '1', title: '50Hz Live Sensor Capture', desc: 'Reads voltage, current, and vibration sensors 50 times every second with zero lag.' },
      { step: '2', title: 'Noise Filtering & Spike Check', desc: 'Filters out normal background noise and immediately flags unusual voltage or current spikes.' },
      { step: '3', title: 'Safe Local Backup & Sync', desc: 'Saves readings safely on the local device and sends compressed batches to the cloud every second.' },
      { step: '4', title: 'Clear Live Charts & Alerts', desc: 'Displays easy-to-read power and vibration graphs for engineers and triggers instant fault alerts.' }
    ],
    technicalSpecs: [
      { label: 'Reading Speed', value: '50 Hz (50 Live Sensor Readings Per Second)' },
      { label: 'Sensor Precision', value: 'High-Precision Industrial Power & Vibration Sensors (16-bit, 50Hz)' },
      { label: 'Bandwidth Compression', value: 'Smart Delta Compression (Saves up to 92% Data Transfer)' },
      { label: 'Offline Safety Buffer', value: 'Built-in Local Memory Backup (Zero Data Loss During Internet Drops)' }
    ]
  },

  'terrace-booster-automation': {
    id: 'terrace-booster-automation',
    name: 'Terrace Booster Automation',
    category: 'INDUSTRIAL & IOT SUITE',
    categorySlug: 'industrial-iot-gnova',
    navigationOrigin: 'solutions',
    badge: 'Hydro-Pneumatic Control',
    tagline: 'Automated pressure transmitter monitoring, multi-pump staging, and dry-run protection relays',
    description: 'Smart automated water pressure control for commercial buildings, factories, and residential complexes. Keeps tap and line pressure steady 24/7, rotates pumps automatically so none wear out early, and shuts down pumps in 0.2 seconds if tanks run dry.',
    metrics: [
      { label: 'Steady water pressure on every floor', sub: 'Pressure Control', val: '± 0.2 Bar' },
      { label: 'Instant dry-run pump safety cut-off', sub: 'Dry-Run Safety', val: '< 200ms' },
      { label: 'Lower monthly electricity bills', sub: 'Energy Saved', val: '31%' },
      { label: 'Longer pump motor lifespan', sub: 'Pump Lifespan', val: '+ 40%' }
    ],
    pillars: [
      { title: 'Automatic Multi-Pump Rotation & Staging', desc: 'Turns extra booster pumps on or off based on water demand and rotates the lead pump daily so all pumps share equal running hours.', badge: 'Pump Rotation' },
      { title: 'Instant Dry-Run & Air-Lock Protection', desc: 'Detects empty water tanks or air-locked suction pipes and stops the motor in under 0.2 seconds before expensive seal or coil damage occurs.', badge: 'Dry-Run Cutoff' },
      { title: 'Smart Variable-Speed Pressure Control', desc: 'Adjusts pump motor speed automatically (via VFD) to keep water pressure completely steady during both peak morning rush and quiet night hours.', badge: 'Variable Speed' },
      { title: 'Nighttime Pipe Leak & Burst Alerts', desc: 'Spots continuous pump running during zero-usage late-night hours and alerts facility staff immediately to hidden leaks or pipe bursts.', badge: 'Leak & Burst Alert' }
    ],
    workflow: [
      { step: '1', title: 'Live Line Pressure Sensing', desc: 'Industrial pressure sensors check main water line pressure 10 times every second.' },
      { step: '2', title: 'Instant Target Pressure Check', desc: 'Controller compares live line pressure against your target pressure setting in real time.' },
      { step: '3', title: 'Automatic Pump Speed & Staging', desc: 'Smoothly adjusts pump speed or brings standby pumps online to match building water usage.' },
      { step: '4', title: 'Mobile Alerts & Run-Hour Logs', desc: 'Sends instant dry-run or leak alerts to mobile and logs daily pump run-hours and power use.' }
    ],
    technicalSpecs: [
      { label: 'Pressure Control', value: 'Automatic Closed-Loop Speed Control (PID) for Steady Water Pressure' },
      { label: 'Pressure Sensor', value: 'Industrial Stainless-Steel Line Pressure Sensor (0–25 Bar)' },
      { label: 'Built-In Protections', value: 'Dry-Run Shutoff, Over-Current, Phase Failure & Pipe Leak Detection' },
      { label: 'Manual Backup Mode', value: 'Instant Local Hand / Auto Switch on Panel if Network or VFD Offline' }
    ]
  },

  'fire-hydrant-safety': {
    id: 'fire-hydrant-safety',
    name: 'Fire Hydrant Safety G-Nova',
    category: 'INDUSTRIAL IOT & G-NOVA',
    categorySlug: 'industrial-iot-gnova',
    navigationOrigin: 'solutions',
    badge: 'Life Safety SCADA',
    tagline: '24/7 hydrant ring-main pressure monitoring, diesel engine start sensing, and jockey pump cycling',
    description: 'Statutory life-safety telemetry system for commercial high-rises and manufacturing complexes. Guarantees fire ring-main pressure never dips below statutory 7.0 bar, monitors jockey pump cycling to catch hidden leaks, and alerts building management if the main diesel engine fails to crank.',
    metrics: [
      { label: 'Statutory Compliance', sub: 'NBC & NFPA Fire Codes', val: '100%' },
      { label: 'Hydrant Ring Pressure', sub: 'Constant Ring-Main Watch', val: '7.5 Bar' },
      { label: 'Jockey Pump Watch', sub: 'Excessive Cycle Detection', val: 'Leak Alert' },
      { label: 'Emergency Alert', sub: 'Instant SMS & Hooter Relay', val: '< 500ms' }
    ],
    pillars: [
      { title: 'Continuous Ring-Main Pressure Watch', desc: 'Dual-redundant pressure transmitters ensure fire line pressure remains within mandatory statutory safety limits.', badge: 'Ring Main Watch' },
      { title: 'Jockey Frequency Leak Hunting', desc: 'Counts jockey pump starts per hour; excessive cycling flags underground pipe leaks before pressure collapse.', badge: 'Jockey Cycling' },
      { title: 'Diesel Fire Engine Monitoring', desc: 'Monitors starting battery voltage, fuel tank level, engine oil pressure, and automatic cranking status.', badge: 'Diesel Engine' },
      { title: 'Automated NBC Compliance Reports', desc: 'Generates weekly and monthly compliance reports required by municipal fire safety inspectors.', badge: 'Audit Reports' }
    ],
    workflow: [
      { step: '1', title: 'Pressure & Water Tank Sensor Hookup', desc: 'Connect pressure transducers to wet-riser and ultrasonic sensor to fire static water tank.' },
      { step: '2', title: 'Continuous Pressure Watchdog', desc: 'System checks line pressure every 100ms against statutory 7.0 bar threshold.' },
      { step: '3', title: 'Automatic Fire Event Trigger', desc: 'Pressure drop triggers main electric pump; if power fails, diesel engine auto-cranks.' },
      { step: '4', title: 'Multi-Channel Emergency Alert', desc: 'System sounds physical security hooters and sends emergency calls to fire safety officers.' }
    ],
    technicalSpecs: [
      { label: 'Safety Standards', value: 'National Building Code (NBC) Part IV & NFPA 20 Standards' },
      { label: 'Sensor Redundancy', value: 'Dual 4-20mA pressure transmitters on discharge header' },
      { label: 'Backup Power', value: 'Internal 24V LiFePO4 battery pack with 48-hour continuous runtime' },
      { label: 'Audit Trail', value: 'Immutable event log of every pump start, trip, and pressure drop' }
    ]
  },

  'stp-water-automation': {
    id: 'stp-water-automation',
    name: 'STP & Water Automation',
    category: 'INDUSTRIAL & IOT SUITE',
    categorySlug: 'industrial-iot-gnova',
    navigationOrigin: 'solutions',
    badge: 'Environmental IoT',
    tagline: 'Sewage Treatment Plant automation with DO levels, pH sensing, level transmitters & cyclic blower scheduling',
    description: 'Automated sewage and effluent water treatment control for factories, commercial complexes, and townships. Balances aeration blowers automatically, monitors tank levels and water quality 24/7, and maintains ready-to-audit Pollution Control Board logs.',
    metrics: [
      { label: 'Lower aeration blower power bills', sub: 'Blower Power', val: '35%' },
      { label: 'Live tank level & water quality checks', sub: 'Live Monitoring', val: '24/7' },
      { label: 'CPCB & Pollution Board audit ready', sub: 'Audit Ready', val: '100%' },
      { label: 'Tank overflows or dry-pump faults', sub: 'Zero Faults', val: 'Zero' }
    ],
    pillars: [
      { title: 'Smart Oxygen & Blower Energy Control', desc: 'Maintains ideal 2.0–3.0 mg/L dissolved oxygen in aeration tanks by automatically adjusting air blower speeds to save electricity.', badge: 'Blower Energy' },
      { title: 'Multi-Tank Level & Overflow Protection', desc: 'Tracks live water levels across raw sewage, equalization, aeration, and treated water tanks to prevent overflows and dry-pump runs.', badge: 'Level & Overflow' },
      { title: 'Automatic Filter Backwash Cleaning', desc: 'Cleans sand and carbon filtration beds automatically based on running hours or pressure buildup without manual valve operation.', badge: 'Filter Cleaning' },
      { title: 'Pollution Board Compliance Reports', desc: 'Logs pH, TSS, COD, BOD, and daily flow rates automatically so your plant is always ready for Pollution Control Board inspections.', badge: 'Pollution Board' }
    ],
    workflow: [
      { step: '1', title: 'Live Tank & Quality Sensing', desc: 'Sensors continuously check tank water levels, pH balance, oxygen levels, and flow rates.' },
      { step: '2', title: 'Automatic Pump & Blower Control', desc: 'Starts or stops transfer pumps, air blowers, and dosing units automatically based on live tank needs.' },
      { step: '3', title: 'Self-Cleaning Filter Cycles', desc: 'Triggers automatic filter backwashing and chemical dosing on schedule with zero manual effort.' },
      { step: '4', title: 'Daily Audit & Compliance Logs', desc: 'Generates tamper-proof daily water quality reports and sends instant mobile alerts if any reading drifts.' }
    ],
    technicalSpecs: [
      { label: 'Water Quality Sensors', value: 'Dissolved Oxygen (DO), pH Level, Flow Meters & Ultrasonic Tank Level Sensors' },
      { label: 'Pumps & Valve Controls', value: '3-Phase Air Blowers, Transfer Pumps, Dosing Pumps & Motorized Valves' },
      { label: 'Compliance Standards', value: 'Central & State Pollution Control Board (CPCB / SPCB) Continuous Monitoring Norms' },
      { label: 'Audit Data Retention', value: '1-Minute Water Quality Logs Stored Securely for 5+ Years' }
    ]
  },

  'ai-vibration-diagnostics': {
    id: 'ai-vibration-diagnostics',
    name: 'AI Vibration Diagnostics',
    category: 'INDUSTRIAL IOT & G-NOVA',
    categorySlug: 'industrial-iot-gnova',
    navigationOrigin: 'solutions',
    badge: 'Predictive AI',
    tagline: 'AI vibration analysis, early motor bearing wear detection & breakdown prevention',
    description: 'Smart AI vibration monitoring for critical factory motors, pumps, and gearboxes. Analyzes live vibration patterns directly at the machine to detect rotor imbalance, shaft misalignment, loose mounts, and early bearing wear weeks before a breakdown happens.',
    metrics: [
      { label: 'Early Warning Window', sub: 'Early warning before motor failure', val: '3–6 Weeks' },
      { label: 'Fewer Breakdowns', sub: 'Fewer sudden motor breakdowns', val: '-95%' },
      { label: 'Vibration Detail', sub: 'Ultra-sharp vibration detail', val: '6400 Lines' },
      { label: 'AI Accuracy', sub: 'AI fault detection accuracy', val: '99.2%' }
    ],
    pillars: [
      { title: 'Real-Time Vibration Pattern Analysis (FFT)', desc: 'Converts raw motor vibration readings into clear frequency charts to separate harmless background noise from real mechanical faults.', badge: 'Frequency Spectrum' },
      { title: 'International Machine Health Grading (ISO 10816)', desc: 'Automatically rates machine vibration severity into Good, Acceptable, Unsatisfactory, or Danger zones so any supervisor knows when to act.', badge: 'ISO 10816 Standard' },
      { title: 'Pinpoint Bearing & Shaft Fault Detection', desc: 'Matches vibration spikes against exact bearing and shaft signatures to identify inner/outer bearing wear, unbalance, or loose bolts.', badge: 'Pinpoint Fault Match' },
      { title: 'Remaining Machine Lifespan Forecast (RUL)', desc: 'Uses AI trend models to estimate how many safe operating hours a worn bearing has left before replacement is required.', badge: 'Lifespan Forecast' }
    ],
    workflow: [
      { step: '1', title: '3-Axis Vibration Sensor Reading', desc: 'Smart sensors mounted on motor housings capture vertical, horizontal, and axial vibration continuously.' },
      { step: '2', title: 'Instant Frequency Conversion', desc: 'Built-in smart processor converts raw vibration waves into clear frequency charts right at the machine.' },
      { step: '3', title: 'AI Fault Pattern Matching', desc: 'AI compares live vibration patterns against thousands of known bearing, gear, and alignment fault profiles.' },
      { step: '4', title: 'Automatic Preventive Repair Order', desc: 'Creates a maintenance ticket weeks before breakdown and reserves the exact replacement bearing in stock.' }
    ],
    technicalSpecs: [
      { label: 'Measured Metrics', value: 'Acceleration (g), Velocity (mm/s RMS), Displacement (µm) & Bearing Temperature' },
      { label: 'Frequency Range', value: '10 Hz to 10 kHz High-Frequency Bearing & Gear Monitoring' },
      { label: 'Industrial Sensors', value: 'Standard Industrial Vibration Accelerometers (IEPE / ICP 100 mV/g)' },
      { label: 'AI Analysis Pipeline', value: 'On-Device Frequency Analysis (FFT) + Cloud AI Wear & Lifespan Prediction' }
    ]
  },

  // =========================================================================
  // SOLUTIONS — CATEGORY 4: SUPPLY CHAIN & LOGISTICS
  // =========================================================================
  'transporter-middle-mile': {
    id: 'transporter-middle-mile',
    name: 'Transporter Middle-Mile Fleet',
    category: 'SUPPLY CHAIN & LOGISTICS',
    categorySlug: 'supply-chain-logistics',
    navigationOrigin: 'solutions',
    badge: 'Fleet Logistics',
    tagline: 'Middle-mile multi-hub logistics, vehicle capacity utilization & digital manifest dispatch workflows',
    description: 'Empowers middle-mile freight operators and contract logistics fleets. Bridges production warehouses and regional distribution hubs with dynamic trip manifests, vehicle capacity planning, and live transit status.',
    metrics: [
      { label: 'Vehicle Fill Rate', sub: 'Volumetric & Weight Packing', val: '94%' },
      { label: 'Turnaround Time', sub: 'Dock-to-Gate Velocity', val: '- 35%' },
      { label: 'Paperless Manifests', sub: '100% Digital Waybills', val: 'Paperless' },
      { label: 'Fuel Route Efficiency', sub: 'Optimized Highway Routing', val: '+ 19%' }
    ],
    pillars: [
      { title: 'Volumetric & Weight Load Planning', desc: 'Maximizes truck capacity by dynamically calculating package cubic volume and axle weight distributions.', badge: 'Load Planning' },
      { title: 'Digital Transit Manifests', desc: 'Consolidates hundreds of customer shipments into a single barcode-scannable master vehicle manifest.', badge: 'Manifests' },
      { title: 'Multi-Stop Route Dispatching', desc: 'Optimizes multi-drop highway delivery sequences to minimize empty deadhead kilometers.', badge: 'Route Sequence' },
      { title: 'Driver Mobile Trip Cockpit', desc: 'Mobile app providing GPS navigation, toll receipts logging, and electronic proof of delivery (ePOD).', badge: 'Driver App' }
    ],
    workflow: [
      { step: '1', title: 'Consignment Aggregation', desc: 'Pool pending customer dispatches into centralized transport staging queue.' },
      { step: '2', title: 'Vehicle Allocation & Loading', desc: 'Assign suitable freight vehicle (e.g. 14ft, 20ft, 32ft) based on weight and volume.' },
      { step: '3', title: 'Dispatch Scan & Gate Pass', desc: 'Scan packages into vehicle manifest and generate digital exit gate pass.' },
      { step: '4', title: 'Destination Inward Handover', desc: 'Regional depot scans master manifest, verifies package count, and confirms arrival.' }
    ],
    technicalSpecs: [
      { label: 'Routing Engine', value: 'OSRM / GraphHopper multi-point road optimization' },
      { label: 'Manifest Standards', value: 'Indian Statutory Consignment Note (Lorry Receipt / LR)' },
      { label: 'Telemetry Integration', value: 'OBD-II vehicle telematics and GPS odometer tracking' },
      { label: 'Proof of Delivery', value: 'Geofenced OTP verification + digital receiver signature' }
    ]
  },

  'shg-rural-delivery': {
    id: 'shg-rural-delivery',
    name: 'SHG Rural Delivery Network',
    category: 'SUPPLY CHAIN & LOGISTICS',
    categorySlug: 'supply-chain-logistics',
    navigationOrigin: 'solutions',
    badge: 'Last-Mile Commerce',
    tagline: 'Self-Help Group (SHG) cluster aggregation, rural doorstep OTP deliveries & village node fulfillment',
    description: 'Empowers rural women micro-entrepreneurs and Self-Help Group (SHG) clusters to manage last-mile rural e-commerce delivery. Features offline-first parcel scanning, village collection points, and cash-on-delivery (COD) wallet reconciliation.',
    metrics: [
      { label: 'Rural Pincode Reach', sub: 'Village-Level Coverage', val: '450+ Villages' },
      { label: 'Delivery Success Rate', sub: 'First-Attempt OTP Completion', val: '97.2%' },
      { label: 'Women Entrepreneurs', sub: 'Empowered Village Sakhis', val: '1,800+' },
      { label: 'COD Settlement', sub: 'T+1 Direct Bank Deposit', val: 'T+1 Days' }
    ],
    pillars: [
      { title: 'Village Node Cluster Aggregation', desc: 'Groups parcels bound for neighboring villages into single hub bags collected by designated SHG Sakhis.', badge: 'Village Node' },
      { title: 'Offline-First Mobile Ingest', desc: 'Executes parcel scans and delivery attempts even in zero-cellular rural connectivity areas.', badge: 'Offline First' },
      { title: 'Doorstep Buyer OTP Verification', desc: 'Prevents package misplacement by requiring recipient to provide SMS OTP before custody handover.', badge: 'OTP Handover' },
      { title: 'Cash & UPI Wallet Reconciliation', desc: 'Automated daily reconciliation of cash-on-delivery collections with instant bank settlement.', badge: 'Cash Wallet' }
    ],
    workflow: [
      { step: '1', title: 'Hub Package Sort & Bagging', desc: 'Central logistics hub sorts consignments by village cluster and seals master bag.' },
      { step: '2', title: 'SHG Sakhi Handover', desc: 'Village coordinator scans master QR code to accept custody of cluster parcels.' },
      { step: '3', title: 'Doorstep Delivery Attempt', desc: 'Sakhi visits farmer/household, delivers package, and records recipient OTP.' },
      { step: '4', title: 'Cash Settlement & Commission Payout', desc: 'COD cash deposited at local banking kiosk with automatic commission credit.' }
    ],
    technicalSpecs: [
      { label: 'Mobile Architecture', value: 'Lightweight Android PWA optimized for entry-level 2GB RAM phones' },
      { label: 'Offline Database', value: 'Encrypted IndexedDB with auto-sync when cellular signal returns' },
      { label: 'Security Handover', value: '4-digit SMS OTP + recipient photo confirmation' },
      { label: 'Payment Channels', value: 'Cash-on-Delivery, UPI Dynamic QR, Aadhaar Enabled Payment (AePS)' }
    ]
  },

  'qr-barcode-scan-ingest': {
    id: 'qr-barcode-scan-ingest',
    name: 'QR & Barcode Scan Ingest',
    category: 'SUPPLY CHAIN & LOGISTICS',
    categorySlug: 'supply-chain-logistics',
    navigationOrigin: 'solutions',
    badge: 'Scanning Engine',
    tagline: 'High-speed camera & laser barcode scanning for rapid package receiving, picking, and sorting',
    description: 'Fast mobile camera and handheld barcode scanning for warehouses and dispatch teams. Reads any barcode or QR label in under 0.1 seconds, checks every item against customer orders, and stops duplicate or wrong dispatches automatically.',
    metrics: [
      { label: '< 100ms', sub: 'Instant camera & laser scan speed', val: '< 100ms' },
      { label: '99.9%', sub: 'Reads smudged or curved labels', val: '99.9%' },
      { label: 'Universal', sub: 'Works on phones & Zebra scanners', val: 'Universal' },
      { label: '100% Guard', sub: 'Blocks duplicate or wrong scans', val: '100% Guard' }
    ],
    pillars: [
      { title: 'Reads All Barcode & QR Formats', desc: 'Scans standard retail barcodes, 2D QR codes, and industrial parcel tags instantly—even if labels are crinkled, scratched, or in low light.', badge: 'All Barcodes & QR' },
      { title: 'Instant Sound & Vibration Alerts', desc: 'Clear chime on successful scans and an immediate warning buzz with vibration if a box is duplicated, wrong, or already dispatched.', badge: 'Audio Alerts' },
      { title: 'Non-Stop Rapid Pallet Scanning', desc: 'Scan dozens of cartons back-to-back without tapping the screen each time, cutting truck loading and inward receiving time in half.', badge: 'Rapid Scanning' },
      { title: 'Works on Both Mobiles & Industrial Scanners', desc: 'Run the scanner directly inside your mobile browser or pair with rugged Zebra, Honeywell, and Android pistol-grip laser scanners.', badge: 'Device Agnostic' }
    ],
    workflow: [
      { step: '1', title: 'Select Task Type', desc: 'Choose whether you are receiving inward stock, putting boxes away on racks, picking customer orders, or dispatching outbound trucks.' },
      { step: '2', title: 'Instant Barcode or QR Scan', desc: 'Point a phone camera or pull the laser scanner trigger to instantly read the carton barcode or pallet QR code.' },
      { step: '3', title: 'Live Order & Duplicate Check', desc: 'The system instantly verifies the item against the current invoice or delivery manifest and flags duplicates immediately.' },
      { step: '4', title: 'Automatic Stock Status Update', desc: 'The parcel or pallet status updates immediately across your warehouse inventory and dispatch dashboard in real time.' }
    ],
    technicalSpecs: [
      { label: 'Supported Codes', value: '1D Retail Barcodes (Code 128, EAN, UPC), 2D QR Codes, and GS1 Shipping Labels' },
      { label: 'Compatible Devices', value: 'Smartphones (iOS & Android) and Rugged Handhelds (Zebra, Honeywell, Newland)' },
      { label: 'Scan Speed', value: 'Under 0.1 seconds (75ms average response time on mobile cameras)' },
      { label: 'Offline Warehouse Memory', value: 'Stores up to 10,000 scanned items locally and syncs automatically when Wi-Fi reconnects' }
    ]
  },

  'cluster-batch-routing': {
    id: 'cluster-batch-routing',
    name: 'Cluster Batch Routing',
    category: 'SUPPLY CHAIN & LOGISTICS',
    categorySlug: 'supply-chain-logistics',
    navigationOrigin: 'solutions',
    badge: 'Logistics Optimization',
    tagline: 'Smart delivery route planning for dispatch teams to group nearby orders, shorten driving paths, and cut fuel costs',
    description: 'Smart delivery route planning for dispatch teams. Automatically groups hundreds of nearby customer orders into efficient neighborhood routes—cutting fuel mileage by up to 30% and eliminating wasted truck trips.',
    metrics: [
      { label: '28%', sub: 'Lower daily fuel & mileage costs', val: '28%' },
      { label: '< 5 Sec', sub: 'Builds multi-stop routes in seconds', val: '< 5 Sec' },
      { label: '96.5%', sub: 'On-time customer deliveries', val: '96.5%' },
      { label: '-22%', sub: 'Fewer delivery vehicles needed', val: '-22%' }
    ],
    pillars: [
      { title: 'Smart Neighborhood Order Grouping', desc: "Automatically groups scattered daily orders into tight area clusters matched to each vehicle's weight and box capacity.", badge: 'Area Clustering' },
      { title: 'Shortest Multi-Stop Driving Sequence', desc: 'Orders up to 80 stops per route into the fastest road sequence so drivers never backtrack across town.', badge: 'Route Sequence' },
      { title: 'Customer Time-Slot Scheduling', desc: 'Respects morning, afternoon, and urgent shop-opening time windows so priority buyers always get delivered on time.', badge: 'Time Windows' },
      { title: 'Live Traffic & Heavy-Vehicle Road Rules', desc: 'Accounts for real-time road congestion, one-way streets, and truck weight limits to avoid unexpected delays.', badge: 'Traffic & Road Rules' }
    ],
    workflow: [
      { step: '1', title: 'Pin Customer Map Locations', desc: 'Converts customer addresses into exact GPS map pins and flags incomplete or unclear addresses.' },
      { step: '2', title: 'Group Nearby Orders by Vehicle', desc: 'Clusters nearby stops together based on truck load capacity, box volume, and delivery zones.' },
      { step: '3', title: 'Build Fastest Stop-by-Stop Route', desc: 'Arranges every stop in the shortest driving order with live traffic and time-window checks.' },
      { step: '4', title: 'Send Turn-by-Turn Route to Driver App', desc: "Pushes the ready route and stop list directly to the driver's mobile app with one-tap navigation." }
    ],
    technicalSpecs: [
      { label: 'Area Grouping', value: 'Smart Neighborhood & Density-Based Delivery Clustering' },
      { label: 'Route Optimizer', value: 'Multi-Vehicle, Multi-Stop Shortest Path Engine (Google OR-Tools)' },
      { label: 'Live Map Providers', value: 'Google Maps, OpenStreetMap & Mappls Road Distance APIs' },
      { label: 'Vehicle Load Limits', value: 'Custom Weight (kg), Box Count, Cold-Chain & Shift Hour Rules' }
    ]
  },

  'village-node-ingestion': {
    id: 'village-node-ingestion',
    name: 'Village Node Ingestion',
    category: 'SUPPLY CHAIN & LOGISTICS',
    categorySlug: 'supply-chain-logistics',
    navigationOrigin: 'solutions',
    badge: 'Rural Infrastructure',
    tagline: 'Turn village shops, FPOs, and Gram Panchayats into trusted parcel pickup & drop-off counters',
    description: 'Turn local Gram Panchayats, FPO centers, and village shops into trusted parcel pickup & drop-off hubs. Organize local storage shelves, verify every parcel handover with QR scans, and give rural buyers convenient doorstep or counter pickup.',
    metrics: [
      { label: '< 1 Day', sub: 'Fast new village partner onboarding', val: '< 1 Day' },
      { label: '< 18 Hrs', sub: 'Quick parcel pickup at village counter', val: '< 18 Hrs' },
      { label: '< 0.1%', sub: 'Zero lost or misplaced parcels', val: '< 0.1%' },
      { label: '100%', sub: 'Works smoothly even without internet', val: '100%' }
    ],
    pillars: [
      { title: 'Simple Shelf & Rack Organization', desc: "Uses easy shelf and box labels (e.g., Shelf A, Bin 12) so village shopkeepers can find any customer's parcel in seconds.", badge: 'Shelf & Bin Storage' },
      { title: 'Two-Way QR Handover Verification', desc: 'Logs digital responsibility cleanly between the delivery driver and village hub manager with instant QR scans.', badge: 'QR Handover' },
      { title: 'Village Farm Produce Drop-Off', desc: 'Lets local farmers and SHGs drop off packed produce or goods at the village hub for consolidated city-bound trucks.', badge: 'Farmer Drop-Off' },
      { title: 'Automatic Local-Language SMS Alerts', desc: "Sends instant SMS notifications in Marathi, Hindi, or regional languages the moment a buyer's parcel arrives at the village counter.", badge: 'Local SMS Alerts' }
    ],
    workflow: [
      { step: '1', title: 'Village Hub Parcel Receiving', desc: 'Village agent scans incoming parcels from the delivery van to confirm safe arrival.' },
      { step: '2', title: 'Shelf & Bin Placement', desc: 'Assigns each parcel to a numbered shelf or crate for quick, clutter-free storage.' },
      { step: '3', title: 'Instant Buyer SMS & Pickup Code', desc: 'System automatically sends an SMS with hub address and 4-digit pickup OTP to the buyer.' },
      { step: '4', title: 'Verified Counter Pickup', desc: 'Buyer shows their 4-digit OTP at the counter, collects the parcel, and closes the order.' }
    ],
    technicalSpecs: [
      { label: 'Approved Hub Partners', value: 'FPO Centers, Gram Panchayat Offices, Kirana Stores & Women SHGs' },
      { label: 'Storage Capacity', value: 'Flexible 50 to 500 Parcel Shelf Capacity with Easy Mobile Tracking' },
      { label: 'Easy Customer Returns', value: 'Supports Simple Return Drop-Offs & Empty Crate Exchange' },
      { label: 'Offline Mobile Mode', value: 'Works Without Mobile Internet & Syncs Automatically Once Signal Returns' }
    ]
  },

  'doorstep-buyer-otp-handover': {
    id: 'doorstep-buyer-otp-handover',
    name: 'Doorstep Buyer OTP Handover',
    category: 'SUPPLY CHAIN & LOGISTICS',
    categorySlug: 'supply-chain-logistics',
    navigationOrigin: 'solutions',
    badge: 'Secure Handover',
    tagline: 'Ensure 100% genuine doorstep deliveries with private 4-digit buyer OTPs, GPS checks, and digital receipts',
    description: 'Ensure 100% genuine doorstep deliveries. Delivery agents cannot mark an order as delivered without entering the private 4-digit SMS or WhatsApp OTP sent directly to the customer—completely stopping fake delivery claims.',
    metrics: [
      { label: '0.0%', sub: 'Fake or unverified delivery claims', val: '0.0%' },
      { label: 'Enforced', sub: 'GPS check within 50m of buyer', val: 'Enforced' },
      { label: 'Immediate', sub: 'Instant SMS & WhatsApp receipt', val: 'Immediate' },
      { label: '-98%', sub: 'Fewer delivery & payment disputes', val: '-98%' }
    ],
    pillars: [
      { title: '4-Digit Customer OTP Verification', desc: "Generates a unique 4-digit code per order sent straight to the buyer's phone so only the real customer can confirm delivery.", badge: '4-Digit OTP' },
      { title: 'GPS Doorstep Location Check', desc: "Checks the delivery agent's live GPS location and blocks delivery sign-off if they are more than 50 meters away from the customer's address.", badge: 'GPS Geofence' },
      { title: 'Photo & Customer Signature Proof', desc: 'Lets agents capture a timestamped doorstep parcel photo and customer screen signature for permanent digital delivery records.', badge: 'Photo & Signature' },
      { title: 'Instant SMS & WhatsApp Payment Receipt', desc: 'Sends an official digital receipt to the buyer via SMS and WhatsApp the moment Cash-on-Delivery or UPI payment is collected.', badge: 'Digital Receipts' }
    ],
    workflow: [
      { step: '1', title: 'GPS Arrival Check at Address', desc: "Agent taps Arrived at Doorstep; app confirms their live GPS location is right at the buyer's address." },
      { step: '2', title: 'Buyer Shares 4-Digit OTP', desc: "Agent enters the private 4-digit code received on the buyer's registered mobile number." },
      { step: '3', title: 'Instant Code & Photo Verification', desc: 'App validates the OTP in real time and captures optional parcel photo or customer signature.' },
      { step: '4', title: 'Order Closed & Instant Receipt', desc: 'Marks the order delivered, records COD/UPI payment, and sends a digital receipt to the buyer.' }
    ],
    technicalSpecs: [
      { label: 'OTP Security', value: 'Unique Time-Sensitive 4-Digit Order PIN (Encrypted)' },
      { label: 'GPS Location Check', value: 'Configurable 25m–100m Delivery Radius with High-Accuracy GPS' },
      { label: 'SMS & WhatsApp Alerts', value: 'Direct Telecom SMS & WhatsApp API Integration (MSG91, Gupshup, Twilio)' },
      { label: 'Offline Backup Mode', value: 'Works Without Mobile Internet & Syncs Verified OTPs Once Back Online' }
    ]
  },

  // =========================================================================
  // SOLUTIONS — CATEGORY 5: FIELD FORCE & TELEMETRY
  // =========================================================================
  'g-track-field-operations': {
    id: 'g-track-field-operations',
    name: 'G Track Field Operations',
    category: 'FIELD FORCE & TELEMETRY',
    categorySlug: 'field-force-telemetry',
    navigationOrigin: 'solutions',
    badge: 'Field Force CRM',
    tagline: 'Live GPS location tracking, selfie-verified attendance, client visit check-ins, and automated travel expense claims',
    description: 'Live GPS location tracking, selfie & location-verified attendance, client meeting check-ins, and instant travel expense claims—giving managers complete visibility over every field sales and service rep.',
    metrics: [
      { label: '< 10 Sec', sub: 'Live GPS location & route updates', val: '< 10 Sec' },
      { label: '100%', sub: 'GPS & selfie verified attendance', val: '100%' },
      { label: '± 5m', sub: 'Exact client visit & travel distance', val: '± 5m' },
      { label: '99.9%', sub: 'Tamper-proof visit & expense logs', val: '99.9%' }
    ],
    pillars: [
      { title: 'Live Route & Map Tracking', desc: "See every field rep's current location, active client stops, and daily route replay on a live map.", badge: 'Live Map' },
      { title: 'Location-Locked Attendance', desc: 'Reps mark attendance only when inside their assigned territory or office radius with a live selfie.', badge: 'Geo-Fenced' },
      { title: 'Verified Client Visit Check-Ins', desc: 'Captures exact arrival/departure times, meeting notes, and storefront photos at every customer visit.', badge: 'Site Check-Ins' },
      { title: 'Auto Travel & Expense Claims', desc: 'Calculates exact kilometers traveled by GPS and lets reps upload bill photos for fast manager approval.', badge: 'Expense Sync' }
    ],
    workflow: [
      { step: '1', title: 'Morning Geo-Attendance Punch', desc: 'Field executive punches in using facial selfie and verified GPS location.' },
      { step: '2', title: 'Daily Beat Schedule Activation', desc: 'App loads today\'s assigned list of retail stores or farmers to visit.' },
      { step: '3', title: 'On-Site Client Meeting Check-In', desc: 'Check in at retailer; record stock audit, collect payments, and book fresh orders.' },
      { step: '4', title: 'Evening Daily Summary Roll-Up', desc: 'System compiles total kilometers driven, orders booked, and visit completion report.' }
    ],
    technicalSpecs: [
      { label: 'Mobile Architecture', value: 'React Native / Android Native background location service' },
      { label: 'Battery Consumption', value: '< 4% battery drain per 8-hour shift using adaptive motion sensors' },
      { label: 'Offline Order Storage', value: 'Complete offline product catalog with local SQLite persistence' },
      { label: 'ERP Bridge', value: 'Real-time sync to G Mark Sales Order & Accounting ledger' }
    ]
  },

  'live-gps-telemetry-trails': {
    id: 'live-gps-telemetry-trails',
    name: 'Live GPS Telemetry & Trails',
    category: 'FIELD FORCE & TELEMETRY',
    categorySlug: 'field-force-telemetry',
    navigationOrigin: 'solutions',
    badge: 'Location Intelligence',
    tagline: 'Live route history, stop detection, battery-friendly GPS updates & verified travel mileage',
    description: 'Live GPS route and location tracking for your field sales and service teams. Records exact travel paths, stop durations, and phone battery status while filtering out signal jumps—so every kilometer claimed is 100% accurate.',
    metrics: [
      { label: 'Pinpoint Accuracy', sub: 'Pinpoint road & stop accuracy', val: '± 3 Metres' },
      { label: 'Route Replay', sub: 'Daily route replay & history', val: '100%' },
      { label: 'Distance Logs', sub: 'Verified travel distance logs', val: 'Tamper-Proof' },
      { label: 'Live Updates', sub: 'Live map position updates', val: '5 – 15 Sec' }
    ],
    pillars: [
      { title: 'Smart GPS Signal Smoothing', desc: 'Removes indoor GPS signal jumps and zig-zag drift automatically so manager maps show clean, true road routes.', badge: 'Smooth Routes' },
      { title: 'Battery-Friendly Movement Tracking', desc: 'Updates location every few seconds while driving and switches to low-battery sleep mode when a rep is stationary in a meeting.', badge: 'Battery Saver' },
      { title: 'Automatic Stop & Meeting Detection', desc: 'Distinguishes brief traffic stops from actual customer visits—logging exact arrival time, departure time, and visit duration.', badge: 'Stop Detection' },
      { title: 'Verified Distance & Fuel Claim Engine', desc: 'Calculates exact road kilometers traveled per day to eliminate inflated manual odometer or petrol allowance claims.', badge: 'Mileage Audit' }
    ],
    workflow: [
      { step: '1', title: 'High-Accuracy Satellite Location', desc: 'Mobile app locks onto GPS, GLONASS, and NavIC satellites for fast, reliable road positioning.' },
      { step: '2', title: 'Smart Movement & Battery Filter', desc: 'Records a new route point only when the rep actually moves, saving phone battery throughout the day.' },
      { step: '3', title: 'Encrypted Live Cloud Sync', desc: 'Sends location updates securely to the server using minimal mobile data—and buffers offline if signal drops.' },
      { step: '4', title: 'Live Manager Map & Route Replay', desc: 'Shows real-time team pins, color-coded travel trails, client stops, and exact daily distance reports.' }
    ],
    technicalSpecs: [
      { label: 'Satellite Networks', value: 'GPS, GLONASS, Galileo, NavIC & Offline Mobile Buffer' },
      { label: 'Interactive Maps', value: 'Google Maps, OpenStreetMap & Mapbox Live Route Views' },
      { label: 'Recorded Trip Details', value: 'GPS Coordinates, Road Distance, Speed, Stop Duration & Phone Battery %' },
      { label: 'Route History & Replay', value: 'Full Day-by-Day Route Playback & Exportable Excel / PDF Mileage Logs' }
    ]
  },

  'geofenced-mobile-attendance': {
    id: 'geofenced-mobile-attendance',
    name: 'Geo-Fenced Mobile Attendance',
    category: 'FIELD FORCE & TELEMETRY',
    categorySlug: 'field-force-telemetry',
    navigationOrigin: 'solutions',
    badge: 'Workforce Governance',
    tagline: 'Location-verified mobile selfie check-ins, approved work zones & automatic payroll sync',
    description: 'Location-verified mobile attendance for field staff, branch offices, and site workers. Employees clock in with a live selfie inside approved work zones—blocking fake GPS apps, buddy punching, and photo spoofing automatically.',
    metrics: [
      { label: 'Fake GPS Blocker', sub: 'Stops fake GPS & location-spoofing apps', val: '100% Block' },
      { label: 'Live Selfie Accuracy', sub: 'Live selfie check prevents photo fraud', val: '99.8%' },
      { label: 'Work Zone Radius', sub: 'Custom office or site boundary radius', val: '25 – 200m' },
      { label: 'Payroll Sync', sub: 'Direct payroll & shift hours sync', val: 'Automated' }
    ],
    pillars: [
      { title: 'Custom Office & Site Boundaries', desc: 'Set circular or custom map boundaries around offices, warehouses, construction sites, or client territories so staff can only clock in on-site.', badge: 'Work Zone Gate' },
      { title: 'Fake GPS & Mock Location Blocker', desc: 'Detects developer mock-location settings, VPNs, and GPS-spoofing apps on phones and blocks fraudulent punch-ins immediately.', badge: 'Anti-Spoof' },
      { title: 'Live Selfie & Blink Verification', desc: 'Requires a real-time camera selfie with quick blink/movement check so nobody can mark attendance using a printed photo or another phone screen.', badge: 'Live Selfie' },
      { title: 'Automatic Shift, Late & Overtime Sync', desc: 'Calculates regular working hours, late arrivals, half-days, and overtime automatically and syncs straight into your payroll register.', badge: 'Payroll Sync' }
    ],
    workflow: [
      { step: '1', title: 'Tap Clock-In on Mobile App', desc: 'Employee taps Clock In on the app; device checks phone integrity and fetches live GPS coordinates.' },
      { step: '2', title: 'Approved Work Zone Check', desc: 'System confirms the employee is physically inside their assigned office, depot, or client zone.' },
      { step: '3', title: 'Instant Live Selfie Check', desc: 'Front camera captures a quick live selfie and verifies face match & liveness in under 400 milliseconds.' },
      { step: '4', title: 'Instant HR & Payroll Update', desc: 'Logs timestamped attendance on the manager dashboard and updates shift & overtime records automatically.' }
    ],
    technicalSpecs: [
      { label: 'Work Zone Boundaries', value: 'Circular Radius (25m – 500m) or Custom Multi-Point Map Polygons' },
      { label: 'Selfie & Face Check', value: 'On-Device Live Face Match & Anti-Photo Liveness Detection (< 400ms)' },
      { label: 'Anti-Fraud Checks', value: 'Mock GPS Blocker, Root/Jailbreak Check, Time-Tamper Guard & Device Lock' },
      { label: 'Payroll & HR Sync', value: 'Direct Integration with G-Mark Payroll, Excel / CSV Export & Biometric Logs' }
    ]
  },

  'beat-route-planning': {
    id: 'beat-route-planning',
    name: 'Beat & Route Planning',
    category: 'FIELD FORCE & TELEMETRY',
    categorySlug: 'field-force-telemetry',
    navigationOrigin: 'solutions',
    badge: 'Sales Route Planning',
    tagline: 'Day-wise retail visit schedules, nearby shop grouping & live beat coverage tracking',
    description: 'Plan smart daily sales beats for retail and FMCG distribution teams. Assign clear area-wise visit schedules (e.g., Monday: Market A Retailers, Tuesday: Market B Wholesalers) so reps cover more shops with less travel fatigue.',
    metrics: [
      { label: 'Beat Completion', sub: 'Scheduled shop visits completed', val: '94.5%' },
      { label: 'Area Coverage', sub: 'More shops covered per sales rep', val: '+30%' },
      { label: 'Quick Setup', sub: 'Quick drag-and-drop beat setup', val: '< 10 Mins' },
      { label: 'Order Growth', sub: 'Higher order frequency per outlet', val: '+22%' }
    ],
    pillars: [
      { title: 'Weekly & Bi-Weekly Beat Schedules (PJP)', desc: 'Assign recurring day-wise shop visit schedules to every sales rep based on store priority and order frequency.', badge: 'Daily Beat Plan' },
      { title: 'Nearby Shop Grouping by Area', desc: 'Groups retailers by neighborhood proximity so reps move cleanly from shop to shop without wasting fuel backtracking.', badge: 'Area Clusters' },
      { title: 'Urgent & Extra Shop Visit Support', desc: 'Lets reps log urgent walk-in or new-lead visits alongside their planned daily beat while keeping full manager visibility.', badge: 'Extra Visits' },
      { title: 'Live Beat Coverage & Missed-Shop Alerts', desc: 'Shows managers which scheduled shops were visited, skipped, or pending—and highlights neglected outlets automatically.', badge: 'Coverage Alerts' }
    ],
    workflow: [
      { step: '1', title: 'Group & Prioritize Retail Shops', desc: 'Organizes dealers and retailers by area and order value (Weekly, Bi-Weekly, or Monthly visits).' },
      { step: '2', title: 'Assign Day-Wise Beat Routes', desc: 'Builds balanced Monday-to-Saturday visit schedules across your sales team in minutes.' },
      { step: '3', title: 'Send Daily Beat List to Rep App', desc: "Each morning, reps open their mobile app to see today's shop list in the fastest driving order." },
      { step: '4', title: 'Track Beat Completion & Missed Shops', desc: 'Managers review daily visit completion rates, orders booked, and any skipped outlets.' }
    ],
    technicalSpecs: [
      { label: 'Visit Schedules', value: 'Daily, Alternate-Day, Weekly, Bi-Weekly & Monthly Cycles' },
      { label: 'Route Mapping', value: 'Interactive Map Pinning, Shortest Stop Order & Travel Time Estimates' },
      { label: 'Shop Priority Tiers', value: 'Gold, Silver & Standard Dealer Tiers by Order Volume & Area' },
      { label: 'Coverage Tracking', value: 'Live Beat Completion % (Planned vs. Visited Shops) & Missed-Outlet Alerts' }
    ]
  },

  'on-field-order-booking': {
    id: 'on-field-order-booking',
    name: 'On-Field Digital Order Booking',
    category: 'FIELD FORCE & TELEMETRY',
    categorySlug: 'field-force-telemetry',
    navigationOrigin: 'solutions',
    badge: 'Mobile B2B Orders',
    tagline: 'Offline mobile product catalogs, auto-applied dealer schemes & instant warehouse sync',
    description: "Let field sales reps take retail and wholesale orders right inside the customer's shop. Browse full offline product catalogs, check live warehouse stock, apply dealer discounts and free-item schemes automatically, and send orders straight to billing.",
    metrics: [
      { label: 'Order Entry', sub: 'Fast order entry straight to warehouse', val: '< 60 Sec' },
      { label: 'Zero Errors', sub: 'Zero pricing or calculation mistakes', val: '0.0%' },
      { label: 'Auto Schemes', sub: 'Higher sales from auto-applied offers', val: '+45%' },
      { label: 'Offline Catalog', sub: 'Full product catalog works without signal', val: '100% Offline' }
    ],
    pillars: [
      { title: 'Custom Dealer & Retailer Price Lists', desc: "Automatically loads each shop's assigned wholesale price tier, credit limit, and GST tax rates with zero manual guesswork.", badge: 'Custom Pricing' },
      { title: 'Automatic Trade Schemes & Free-Item Offers', desc: 'Applies volume discounts, combo deals, and free goods (e.g., Buy 10 Boxes, Get 1 Free) automatically at checkout.', badge: 'Auto Offers' },
      { title: 'Live Warehouse Stock Availability', desc: 'Shows real-time available stock before the rep confirms an order—preventing promises on out-of-stock items.', badge: 'Live Stock Check' },
      { title: 'Instant WhatsApp & PDF Order Receipt', desc: "Sends a clean, itemized order summary directly to the shopkeeper's WhatsApp the moment the order is booked.", badge: 'WhatsApp Summary' }
    ],
    workflow: [
      { step: '1', title: 'Select Shop & View Credit Balance', desc: 'Sales rep selects the retail store to see their custom price list, pending dues, and past order history.' },
      { step: '2', title: 'Browse Catalog & Add Quantities', desc: 'Search by brand, category, or barcode scan—and enter box or piece quantities in seconds.' },
      { step: '3', title: 'Auto-Apply Schemes & GST Total', desc: 'App automatically calculates free-item offers, dealer discounts, and exact GST invoice totals.' },
      { step: '4', title: 'Send Direct to Warehouse & Billing', desc: 'Submits the confirmed order straight to warehouse packing and sends an instant WhatsApp summary to the buyer.' }
    ],
    technicalSpecs: [
      { label: 'Offline Product Catalog', value: 'Fast Offline Product Database Holding 50,000+ Items & Images' },
      { label: 'Offers & Scheme Rules', value: 'Volume Discounts, Slab Offers, Free Goods & Combo Trade Promos' },
      { label: 'Receipt & Invoice Printing', value: 'Mobile Bluetooth Thermal Printer Support + Instant WhatsApp PDF' },
      { label: 'Billing & Stock Sync', value: 'Direct Sync with G-Mark Sales Orders, Warehouse Stock & GST Billing' }
    ]
  },

  'client-visit-verification': {
    id: 'client-visit-verification',
    name: 'Client Visit Verification',
    category: 'FIELD FORCE & TELEMETRY',
    categorySlug: 'field-force-telemetry',
    navigationOrigin: 'solutions',
    badge: 'Proof of Visit',
    tagline: 'GPS-stamped storefront photos, shopkeeper digital signatures & competitor price audits',
    description: "Eliminate fake sales visits and fabricated call reports. Require field reps to capture a GPS-stamped storefront photo, collect the shopkeeper's digital signature, log quick meeting notes, and record competitor shelf insights on-site.",
    metrics: [
      { label: 'Verified Visits', sub: 'GPS & photo-verified store visits', val: '100%' },
      { label: 'Meeting Notes', sub: 'Structured meeting & stock notes', val: 'Complete' },
      { label: 'Market Insights', sub: 'Live competitor price & shelf alerts', val: 'Real-Time' },
      { label: 'Fake Logs Stopped', sub: 'Eliminates fake or unvisited call logs', val: '100%' }
    ],
    pillars: [
      { title: 'GPS & Time-Stamped Store Photos', desc: 'Captures live camera photos stamped with exact GPS location, date, and time—blocking gallery uploads or old photos.', badge: 'Verified Photos' },
      { title: 'On-Screen Shopkeeper Signature', desc: 'Collects a quick touchscreen signature from the store owner or manager to confirm the physical visit and discussion.', badge: 'Digital Sign-Off' },
      { title: 'Shelf Share & Competitor Price Checks', desc: 'Lets reps record competitor prices, display shelf space, and new rival schemes right during the shop visit.', badge: 'Market Intel' },
      { title: 'Customer Feedback & Issue Reporting', desc: 'Logs retailer complaints about damaged goods, late deliveries, or credit limits so support teams can act immediately.', badge: 'Issue Tracker' }
    ],
    workflow: [
      { step: '1', title: 'GPS Arrival Check at Customer Shop', desc: "App confirms the rep's live GPS location matches the retailer's registered shop address." },
      { step: '2', title: 'Live Storefront or Counter Photo', desc: 'Captures a quick live camera photo with automatic GPS coordinates and timestamp watermark.' },
      { step: '3', title: 'Quick Meeting & Competitor Notes', desc: 'Rep fills a simple checklist covering order discussions, payment follow-ups, and competitor prices.' },
      { step: '4', title: 'Shopkeeper Digital Signature & Close', desc: 'Retailer signs right on the phone screen to complete and lock the verified visit record.' }
    ],
    technicalSpecs: [
      { label: 'Photo Watermark Proof', value: 'Automatic GPS Coordinates, Date, Time & Rep ID Stamped on Every Photo' },
      { label: 'Customer Signature', value: 'Smooth On-Screen Touch Signature Saved with Visit Record' },
      { label: 'Custom Visit Checklists', value: 'Configurable Forms for Sales Calls, Competitor Audits & Quality Checks' },
      { label: 'Secure Photo History', value: 'Compressed Cloud Photo Archive with Instant Manager Search & Export' }
    ]
  },

  // =========================================================================
  // SOLUTIONS — CATEGORY 6: AGRI-COMMERCE & RURAL
  // =========================================================================
  'gram-unnati-marketplace': {
    id: 'gram-unnati-marketplace',
    name: 'GramUnnati Marketplace',
    category: 'AGRI-COMMERCE & RURAL',
    categorySlug: 'agri-commerce-rural',
    navigationOrigin: 'solutions',
    badge: 'Agri B2B Marketplace',
    tagline: 'Simple digital marketplace for farmers, SHGs, FPOs & local rural buyers',
    description: 'Connect farmers, Self-Help Groups (SHGs), FPOs, and rural buyers on one simple digital marketplace. List local farm produce and handmade goods, accept UPI or cash-on-delivery orders, track village deliveries, and settle payments directly to producer bank accounts.',
    metrics: [
      { label: 'Farmer Earnings', sub: 'Higher net earnings for local farmers', val: '+35%' },
      { label: 'Verified Delivery', sub: 'Verified QR & 4-digit OTP deliveries', val: '100%' },
      { label: 'Fast Payouts', sub: 'Fast direct bank & UPI payouts', val: '< 24 Hrs' },
      { label: 'Local Languages', sub: 'Marathi, Hindi & English voice-ready app', val: '3+ Languages' }
    ],
    pillars: [
      { title: 'Direct Farm-to-Buyer Trade', desc: 'Bypasses multi-tiered middlemen, allowing institutional buyers to procure directly from verified farmer clusters.', badge: 'Zero Middlemen' },
      { title: 'Quality Grading & Assay Logs', desc: 'Standardized commodity quality parameters: moisture content, foreign matter, grain size, and aflatoxin levels.', badge: 'Assay Quality' },
      { title: 'Escrow Payment Protection', desc: 'Buyer funds held safely in statutory escrow until physical delivery inspection is verified at destination warehouse.', badge: 'Escrow Safety' },
      { title: 'Multilingual Rural Interface', desc: 'Intuitive interface designed for rural producers with full voice search and vernacular Marathi/Hindi support.', badge: 'Vernacular' }
    ],
    workflow: [
      { step: '1', title: 'Commodity Listing & Grading', desc: 'Farmer or FPO uploads crop lot details, photos, estimated tonnage, and harvest moisture level.' },
      { step: '2', title: 'Buyer Discovery & Bidding', desc: 'Institutional buyers view assayed produce, submit purchase bids, or accept fixed mandi rates.' },
      { step: '3', title: 'Logistics Booking & Dispatch', desc: 'Contract middle-mile transporter picks up lot from farm gate with digital weighbridge slip.' },
      { step: '4', title: 'Weighment & Direct Bank Payout', desc: 'Destination warehouse verifies lot weight; escrow releases T+1 payment directly to farmer bank account.' }
    ],
    technicalSpecs: [
      { label: 'Marketplace Architecture', value: 'Multi-sided B2B marketplace platform with role separation' },
      { label: 'Quality Assaying', value: 'AGMARK / NCDEX agricultural commodity specification standards' },
      { label: 'Escrow Integration', value: 'Statutory nodal account integration with ICICI / HDFC Corporate Banking' },
      { label: 'Vernacular Framework', value: 'i18next localization engine with voice navigation support' }
    ]
  },

  'farmer-fpo-producer-app': {
    id: 'farmer-fpo-producer-app',
    name: 'Farmer & FPO Producer App',
    category: 'AGRI-COMMERCE & RURAL',
    categorySlug: 'agri-commerce-rural',
    navigationOrigin: 'solutions',
    badge: 'Farmer Empowerment',
    tagline: 'Farmer member onboarding, crop lot pooling, FPO equity shareholding & digital passbooks',
    description: 'Empowers Farmer Producer Organizations (FPOs) and Primary Agricultural Credit Societies (PACS). Features farmer KYC onboarding, share capital management, harvest lot aggregation, and digital passbooks tracking individual member payouts.',
    metrics: [
      { label: 'Onboarding Time', sub: 'Aadhaar & Land Record KYC', val: '< 3 Mins' },
      { label: 'Lot Aggregation', sub: 'Village-Level Pooling', val: '50,000 MT' },
      { label: 'Digital Passbook', sub: 'Transparent Member Ledger', val: '100% Mobile' },
      { label: 'Member Retention', sub: 'FPO Growth & Governance', val: '98.2%' }
    ],
    pillars: [
      { title: 'Aadhaar-Linked Farmer KYC', desc: 'Rapid farmer verification linking landholding records (7/12 extract) and bank account IFSC codes.', badge: 'Aadhaar KYC' },
      { title: 'Harvest Lot Aggregation', desc: 'Pools smallholder farmer produce into bulk commercial consignments commanding premium institutional rates.', badge: 'Lot Pooling' },
      { title: 'Digital Member Passbook', desc: 'Real-time ledger accessible on farmer phone showing delivered crop quantities, prices, and bank transfer UTRs.', badge: 'Passbook' },
      { title: 'FPO Share Capital Management', desc: 'Maintains statutory records of farmer equity shares, dividend distributions, and board resolutions.', badge: 'FPO Governance' }
    ],
    workflow: [
      { step: '1', title: 'Member Registration', desc: 'Scan farmer Aadhaar card, capture land acreage, and link verified bank account.' },
      { step: '2', title: 'Harvest Inward & Weighbridge', desc: 'Farmer delivers grain to FPO center; system records digital weighment and moisture.' },
      { step: '3', title: 'Batch Consolidation', desc: 'Combine individual farmer lots into 25-tonne truckload batches for institutional buyers.' },
      { step: '4', title: 'Digital Passbook Credit', desc: 'Farmer passbook credited immediately with payment confirmation and receipt voucher.' }
    ],
    technicalSpecs: [
      { label: 'KYC Verification', value: 'Aadhaar OCR, Karza Technologies API, Bank Account Penny Drop' },
      { label: 'Weighbridge Bridge', value: 'Direct RS-232 serial interface to electronic weighbridge indicators' },
      { label: 'Compliance Records', value: 'Indian Ministry of Agriculture FPO Portal schema compliant' },
      { label: 'Security', value: 'End-to-end encrypted financial ledger records with multi-factor authentication' }
    ]
  },

  'b2b-bulk-buyer-platform': {
    id: 'b2b-bulk-buyer-platform',
    name: 'B2B Bulk Buyer Platform',
    category: 'AGRI-COMMERCE & RURAL',
    categorySlug: 'agri-commerce-rural',
    navigationOrigin: 'solutions',
    badge: 'Institutional Procurement',
    tagline: 'Direct bulk crop buying with verified pre-dispatch lab reports & milestone escrow payments',
    description: 'Direct bulk buying portal for food processors, exporters, and wholesale mills. Post bulk crop orders, check verified lab quality reports before dispatch, pay safely in milestones, and access instant working-capital credit.',
    metrics: [
      { label: 'Sourcing Savings', sub: 'Lower bulk sourcing costs directly from FPOs', val: '-14%' },
      { label: 'Quality Control', sub: 'Near-zero quality rejections at factory gate', val: '< 0.8%' },
      { label: 'On-Time Delivery', sub: 'On-time contracted truck deliveries', val: '99.1%' },
      { label: 'Working Capital', sub: 'Instant 30–90 day invoice credit lines', val: 'Up to ₹5 Cr' }
    ],
    pillars: [
      { title: 'Post Bulk Tenders & Buy Orders (RFQ)', desc: 'Create bulk purchase requests specifying exact crop variety, moisture/quality grade, delivery location, and schedule.', badge: 'Bulk Orders' },
      { title: 'Verified Pre-Dispatch Lab Quality Reports', desc: 'Review certified lab test reports (moisture, purity, grain size) before trucks leave the village collection center.', badge: 'Lab Quality Check' },
      { title: 'Milestone-Based Safe Escrow Payments', desc: 'Protects buyer funds by releasing payments in stages—on loading, quality check, and verified factory weighbridge delivery.', badge: 'Milestone Safety' },
      { title: '30–90 Day Working Capital Credit', desc: 'Gives approved bulk buyers instant 30 to 90 day invoice credit through partner banks and NBFCs while paying farmers on time.', badge: 'Trade Credit' }
    ],
    workflow: [
      { step: '1', title: 'Post Bulk Order & Quality Specs', desc: 'Buyer publishes required crop quantity, quality parameters, delivery date, and target price.' },
      { step: '2', title: 'Match Verified FPOs & Compare Quotes', desc: 'System matches the order with certified FPOs and aggregators capable of supplying the exact grade.' },
      { step: '3', title: 'Safe Escrow Hold & Lab-Checked Dispatch', desc: 'Buyer funds the secure milestone account while FPOs load quality-tested produce onto GPS-tracked trucks.' },
      { step: '4', title: 'Factory Weighbridge Check & Payout', desc: 'Factory confirms weight and quality on arrival, triggering instant final payment release to the FPO.' }
    ],
    technicalSpecs: [
      { label: 'Buying Formats', value: 'Fixed-Price Orders, Reverse Auctions & Scheduled Multi-Delivery Contracts' },
      { label: 'Safe Milestone Banking', value: 'Bank-Backed Escrow Accounts (Yes Bank, ICICI Bank & RazorpayX)' },
      { label: 'Dispatch & Tax Documents', value: 'GST Invoices, E-Way Bills, Mandi Cess Receipts & Lab Quality Certificates' },
      { label: 'Working Capital Credit', value: '30 to 90 Day Instant Invoice Discounting via Partner Banks & NBFCs' }
    ]
  },

  'digital-mandi-price-discovery': {
    id: 'digital-mandi-price-discovery',
    name: 'Digital Mandi Price Discovery',
    category: 'AGRI-COMMERCE & RURAL',
    categorySlug: 'agri-commerce-rural',
    navigationOrigin: 'solutions',
    badge: 'Market Transparency',
    tagline: 'Live APMC auction rates, nearby mandi comparisons & morning WhatsApp price alerts',
    description: "Give farmers, FPOs, and agri-traders live mandi crop rates across India. Compare today's minimum, modal, and maximum auction prices across 3,000+ APMC markets—with arrival volume trends, nearby mandi comparisons, and morning WhatsApp price alerts.",
    metrics: [
      { label: 'Mandis Covered', sub: 'Live APMC mandis tracked across India', val: '3,000+' },
      { label: 'Crops Tracked', sub: 'Grains, pulses, vegetables & spices covered', val: '180+' },
      { label: 'Live Auctions', sub: 'Morning & afternoon auction updates', val: 'Real-Time' },
      { label: '7-Day Trends', sub: 'Accurate 7-day crop price trend forecasts', val: '91.4%' }
    ],
    pillars: [
      { title: 'Live Morning & Afternoon Mandi Rates', desc: 'Shows verified minimum, average (modal), and highest auction prices for every crop and variety directly from APMC yards.', badge: 'Live Mandi Rates' },
      { title: 'Best Nearby Mandi Price Comparison', desc: 'Compares crop prices across nearby mandis along with transport distance—helping farmers choose where they earn the highest net profit.', badge: 'Best Market Match' },
      { title: 'Market Supply & 7-Day Price Trends', desc: 'Tracks daily crop arrival volumes alongside price history to show whether mandi prices are likely to rise or soften next week.', badge: '7-Day Trends' },
      { title: 'Daily Morning WhatsApp Price Alerts', desc: "Sends personalized morning WhatsApp messages in Marathi, Hindi, or English with today's rates for each farmer's chosen crops.", badge: 'WhatsApp Alerts' }
    ],
    workflow: [
      { step: '1', title: 'Collect Live Mandi Auction Rates', desc: 'Pulls official daily price feeds and crop arrival numbers from Agmarknet, e-NAM, and state APMC portals.' },
      { step: '2', title: 'Standardize Weights & Crop Grades', desc: 'Converts regional weights (bags, maunds, quintals) and local crop names into uniform, easy-to-compare ₹/Quintal rates.' },
      { step: '3', title: 'Compare Nearby Mandis & Net Profit', desc: 'Calculates net earnings after transport cost across nearby mandis and updates 7-day price trend forecasts.' },
      { step: '4', title: 'Send Morning WhatsApp & App Alerts', desc: "Delivers personalized crop rate cards and sudden price-jump alerts straight to farmers' WhatsApp and mobile apps." }
    ],
    technicalSpecs: [
      { label: 'Official Market Sources', value: 'Agmarknet Feeds, e-NAM Portal, State APMC Boards & Verified Mandi Reporters' },
      { label: 'Tracked Price Metrics', value: 'Minimum Price, Average (Modal) Price, Peak Price (₹/Quintal) & Arrival Tonnage' },
      { label: 'Price Trend Forecasts', value: '7-Day Seasonal Price Trend & Supply Arrival Forecasting Models' },
      { label: 'Farmer Alert Channels', value: 'WhatsApp Price Cards, Mobile App Notifications & Regional SMS' }
    ]
  },

  'master-product-catalog': {
    id: 'master-product-catalog',
    name: 'Master Product Catalog',
    category: 'AGRI-COMMERCE & RURAL',
    categorySlug: 'agri-commerce-rural',
    navigationOrigin: 'solutions',
    badge: 'Universal Catalog',
    tagline: 'Ready-to-sell seeds, fertilizers & farm inputs with GST HSN codes & license records',
    description: 'Ready-to-use digital catalog of seeds, fertilizers, crop-care inputs, and farm commodities. Includes verified product details, per-acre usage guides, pack-to-carton conversions, GST HSN tax codes, and government license records.',
    metrics: [
      { label: 'Verified Items', sub: 'Ready-to-sell seeds, fertilizers & farm inputs', val: '25,000+' },
      { label: 'License Valid', sub: 'Verified CIBRC & Fertilizer Control licenses', val: '100% Valid' },
      { label: 'GST & Brands', sub: 'GST HSN tax codes & manufacturer brands', val: 'Pre-Mapped' },
      { label: 'Media & Guides', sub: 'Crop usage guides, pack photos & safety sheets', val: 'Included' }
    ],
    pillars: [
      { title: 'Government License & GST HSN Verification', desc: 'Pre-tagged with official agriculture registration numbers, CIBRC/FCO license records, and exact GST HSN tax slabs.', badge: 'License & GST Check' },
      { title: 'Clear Crop Usage & Per-Acre Dosage Guides', desc: 'Lists active ingredients, recommended per-acre dosage, target pests, and mandatory safety intervals in simple farmer-friendly language.', badge: 'Usage Guides' },
      { title: 'Bottle-to-Box & Bag-to-Quintal Pack Conversions', desc: 'Links single retail bottles or seed packets directly to wholesale cartons (e.g., 10 × 500ml Bottles = 1 Master Box) for accurate billing.', badge: 'Multi-Unit Packs' },
      { title: 'One-Click Import into Billing & Inventory', desc: 'Agri-dealers and FPOs can import verified product lists straight into their POS and stock software—saving weeks of manual typing.', badge: '1-Click Import' }
    ],
    workflow: [
      { step: '1', title: 'Verify Manufacturer & License Details', desc: 'Imports official brand catalogs and validates government registration numbers and batch compliance.' },
      { step: '2', title: 'Add Crop Usage & GST Tax Details', desc: 'Adds recommended crops, per-acre dosage guides, GST HSN codes, and wholesale-to-retail pack sizes.' },
      { step: '3', title: 'Attach Pack Photos & Safety Sheets', desc: 'Links clean product bottle/bag images, label back-panels, and downloadable safety sheets.' },
      { step: '4', title: 'Sync to Dealer Billing & Online Stores', desc: 'Publishes ready-to-sell items directly into dealer POS billing, online storefronts, and field sales apps.' }
    ],
    technicalSpecs: [
      { label: 'Product Categories', value: 'Seeds, Fertilizers, Crop Protection, Bio-Stimulants, Farm Tools & Grains' },
      { label: 'License & Tax Compliance', value: 'CIBRC / FCO Registration Numbers, Mandatory Safety Warnings & GST HSN Codes' },
      { label: 'Multi-Pack Conversions', value: 'Piece, Bottle, Pouch, Carton, Bag & Quintal Unit Hierarchy' },
      { label: 'Included Product Media', value: 'High-Res Pack Photos, Multilingual Usage Guides & Safety Data Sheets (PDF)' }
    ]
  },

  't1-direct-bank-payouts': {
    id: 't1-direct-bank-payouts',
    name: 'Direct Bank Settlement',
    category: 'AGRI-COMMERCE & RURAL',
    categorySlug: 'agri-commerce-rural',
    navigationOrigin: 'solutions',
    badge: 'Instant Liquidity',
    tagline: 'Next-day direct bank transfers (IMPS, NEFT, RTGS) & instant SMS UTR receipts',
    description: 'Guarantees next-day direct bank payments for farmers, FPOs, and SHG partners. Eliminates middleman payment delays by sending verified NEFT, RTGS, and IMPS payouts straight to farmer bank accounts within 24 hours of produce weighing.',
    metrics: [
      { label: 'Next-Day Payouts', sub: 'Direct bank payout after produce weighing', val: '< 24 Hours' },
      { label: 'Success Rate', sub: 'Successful first-attempt bank transfers', val: '99.8%' },
      { label: 'Payment Modes', sub: 'IMPS, NEFT, RTGS & instant UPI support', val: 'All Methods' },
      { label: 'SMS & UTR Proof', sub: 'Instant bank UTR number & SMS receipt', val: 'Immediate' }
    ],
    pillars: [
      { title: 'Instant Bank Account & IFSC Verification', desc: "Confirms the farmer's or SHG's bank account and IFSC code via a ₹1 test transfer before payout so money never bounces.", badge: 'Account Check' },
      { title: 'Automatic Next-Day (T+1) Payout Batches', desc: 'Groups approved produce purchase bills and schedules bulk bank transfers automatically without manual banking portal uploads.', badge: 'Auto Batches' },
      { title: 'Local-Language SMS & Bank UTR Receipt', desc: 'Sends an automatic SMS in Marathi, Hindi, or English with the exact amount credited and official bank UTR reference number.', badge: 'Instant UTR SMS' },
      { title: 'Backup Account & Failed-Transfer Guard', desc: 'Automatically retries or routes payment to a verified backup family/SHG bank account if a primary bank branch is temporarily down.', badge: 'Fail-Safe Guard' }
    ],
    workflow: [
      { step: '1', title: 'Confirm Weight & Purchase Receipt', desc: 'Hub manager approves the produce weight slip and quality grade, generating a verified farmer purchase bill.' },
      { step: '2', title: 'Group Approved Next-Day Payouts', desc: 'System bundles all verified farmer and SHG bills into a secure next-day bank payout batch.' },
      { step: '3', title: 'Execute Direct Bank Transfer (IMPS/NEFT)', desc: "Connected bank gateway transfers funds directly to each farmer's account and captures the bank UTR number." },
      { step: '4', title: 'Update Accounts & Send Farmer SMS', desc: "Marks the farmer's ledger as Paid automatically and sends a regional-language SMS with the bank UTR receipt." }
    ],
    technicalSpecs: [
      { label: 'Connected Banks', value: 'ICICI Bank, HDFC Bank, Axis Bank, Yes Bank, SBI & RazorpayX Payouts' },
      { label: 'Transfer Modes', value: 'IMPS (Instant), NEFT, RTGS & Direct UPI Bank Transfers' },
      { label: 'Banking Security', value: 'Bank-Grade Encryption, Two-Factor Approval & IP-Locked API Security' },
      { label: 'Auto Accounting Sync', value: 'Automatic Bank Statement Reconciliation & Farmer Ledger Settlement' }
    ]
  },

  // =========================================================================
  // SOLUTIONS — CATEGORY 7: TASK MANAGEMENT (SYNKRO)
  // =========================================================================
  'synkroboard-workspace': {
    id: 'synkroboard-workspace',
    name: 'SynkroBoard Workspace',
    category: 'TASK MANAGEMENT (SYNKRO)',
    categorySlug: 'task-management-synkro',
    navigationOrigin: 'solutions',
    badge: 'Enterprise Workspace',
    tagline: 'Plan projects, assign team tasks, track deadlines & balance team workload in one workspace',
    description: 'Plan projects, assign team tasks, track deadlines, and monitor daily progress in one unified workspace—replacing scattered spreadsheets, missed follow-ups, and endless status meetings.',
    metrics: [
      { label: 'Faster Delivery', sub: 'Faster project & task completion', val: '+42%' },
      { label: 'Fewer Meetings', sub: 'Fewer status follow-up meetings', val: '-65%' },
      { label: 'Project Views', sub: 'Kanban, Timeline, List, Calendar & Workload', val: '5 Views' },
      { label: 'Clear Ownership', sub: 'Clear task ownership & deadline visibility', val: '100%' }
    ],
    pillars: [
      { title: 'Unified Project Workspaces', desc: 'Organize organizational initiatives into dedicated departmental workspaces with custom access boundaries.', badge: 'Workspaces' },
      { title: 'Multi-Perspective Task Views', desc: 'Switch seamlessly between interactive Kanban boards, Gantt timeline charts, calendar matrices, and spreadsheet grids.', badge: 'Multi-View' },
      { title: 'Real-Time Collaborative State', desc: 'Sub-15ms WebSocket updates ensure all team members see card moves, edits, and comments instantly.', badge: 'Live Collab' },
      { title: 'Automated Milestone Tracking', desc: 'Rolls up individual task completion percentages into executive-level milestone progress bars.', badge: 'Milestones' }
    ],
    workflow: [
      { step: '1', title: 'Workspace & Team Setup', desc: 'Create workspace, assign team members, and define role-based editing privileges.' },
      { step: '2', title: 'Task Definition & Assignment', desc: 'Draft tasks with descriptions, priority levels, estimated hours, checklists, and assignees.' },
      { step: '3', title: 'Active Sprint Execution', desc: 'Move cards through customizable workflow stages (Backlog, In Progress, Review, Done).' },
      { step: '4', title: 'Velocity & Retrospective Review', desc: 'Analyze sprint burndown charts, cycle times, and team member workload distribution.' }
    ],
    technicalSpecs: [
      { label: 'Architecture', value: 'React 18 + WebSocket real-time pub/sub state synchronization' },
      { label: 'Data Store', value: 'PostgreSQL with Redis distributed in-memory cache' },
      { label: 'Views Supported', value: 'Kanban Board, Interactive Gantt, Calendar, List Grid, Matrix' },
      { label: 'Integration Hooks', value: 'Webhooks, REST APIs, Slack, Microsoft Teams, G Mark ERP' }
    ]
  },

  'interactive-kanban-sprints': {
    id: 'interactive-kanban-sprints',
    name: 'Interactive Kanban & Sprints',
    category: 'TASK MANAGEMENT (SYNKRO)',
    categorySlug: 'task-management-synkro',
    navigationOrigin: 'solutions',
    badge: 'Agile Execution',
    tagline: 'Visual drag-and-drop task boards, column task limits & live weekly sprint charts',
    description: 'Visual task boards and weekly sprint planners for fast-moving teams. Drag and drop tasks across custom workflow stages, limit work overload per column, plan weekly priorities, and track daily completion progress automatically.',
    metrics: [
      { label: 'Instant Moves', sub: 'Instant drag-and-drop task movement', val: '< 15ms' },
      { label: 'Work Limits', sub: 'Column task limits prevent team overload', val: 'Enforced' },
      { label: 'Sprint Chart', sub: 'Real-time weekly sprint completion chart', val: 'Live' },
      { label: 'Auto Rollover', sub: 'Unfinished tasks carry over automatically', val: 'Automated' }
    ],
    pillars: [
      { title: 'Smooth Drag-and-Drop Task Boards', desc: "Move tasks across columns effortlessly with instant live updates across every team member's screen.", badge: 'Fluid Boards' },
      { title: 'Column Task Limits (WIP Guards)', desc: "Set maximum task limits on 'In Progress' or 'Review' columns so teams finish active work before starting new tasks.", badge: 'WIP Limits' },
      { title: 'Custom Team Workflow Stages', desc: 'Build stages tailored to your department—such as To Do, In Progress, Client Review, QA Check, and Approved.', badge: 'Custom Stages' },
      { title: 'Live Sprint Progress & Pace Chart', desc: 'Automatically compares remaining tasks against sprint deadlines so managers spot delays days in advance.', badge: 'Sprint Pace' }
    ],
    workflow: [
      { step: '1', title: 'Prioritize & Size Backlog Tasks', desc: 'Team leads rank upcoming tasks by urgency, assign owners, and set clear effort estimates.' },
      { step: '2', title: 'Start Weekly Sprint & Set Stage Limits', desc: "Lock in the week's target tasks and set column limits so nobody gets overloaded mid-week." },
      { step: '3', title: 'Move Cards Across Stages Daily', desc: 'Team members drag tasks from To Do to Done while attaching files, checklists, and comments.' },
      { step: '4', title: 'Wrap Up Sprint & Roll Over Open Items', desc: 'Reviews completed work, updates team pace metrics, and moves unfinished tasks cleanly into the next sprint.' }
    ],
    technicalSpecs: [
      { label: 'Interactive Card Controls', value: 'Smooth Multi-Column Drag-and-Drop, Bulk Move & Instant Live Sync' },
      { label: 'Bottleneck Protection', value: 'Soft Warning Highlights & Hard Column Limits to Prevent Overload' },
      { label: 'Sprint Progress Charts', value: 'Live Burndown Chart, Team Completion Pace & Cumulative Flow View' },
      { label: 'Keyboard Shortcuts', value: 'Full Keyboard Navigation, Quick Card Creation & Instant Search' }
    ]
  },

  'raci-governance-matrix': {
    id: 'raci-governance-matrix',
    name: 'RACI Governance Matrix',
    category: 'TASK MANAGEMENT (SYNKRO)',
    categorySlug: 'task-management-synkro',
    navigationOrigin: 'solutions',
    badge: 'Accountability Governance',
    tagline: 'Clear R, A, C, and I role ownership, single final approver & automated milestone updates',
    description: "Give every task and project milestone crystal-clear ownership. Eliminate confusion over 'who is doing what' by defining who is Responsible (R) to do the work, Accountable (A) to approve it, Consulted (C) for advice, and Informed (I) on progress.",
    metrics: [
      { label: 'Clear Owners', sub: 'Zero tasks left without a clear owner', val: '0.0%' },
      { label: 'Single Approver', sub: 'Strictly one final approver per task', val: 'Enforced' },
      { label: 'Approval Logs', sub: 'Complete sign-off & approval history', val: '100%' },
      { label: 'Smart Alerts', sub: 'Smart milestone summaries for stakeholders', val: 'Zero Spam' }
    ],
    pillars: [
      { title: '1. Single Accountable Owner (A)', desc: 'Every task or milestone requires exactly ONE final owner who reviews and approves completion—preventing split responsibility.', badge: 'Accountable (A)' },
      { title: '2. Responsible Task Doers (R)', desc: 'Assigns one or more team members to execute the task with clear due dates and step-by-step checklists.', badge: 'Responsible (R)' },
      { title: '3. Consulted Subject Experts (C)', desc: 'Gives specialists (finance, legal, engineering, or QA) direct review checkpoints before a task moves forward.', badge: 'Consulted (C)' },
      { title: '4. Informed Stakeholders (I)', desc: 'Sends clean milestone completion updates to leadership and connected teams automatically—without cluttering their task lists.', badge: 'Informed (I)' }
    ],
    workflow: [
      { step: '1', title: 'Set Up Project RACI Role Grid', desc: 'Assign R, A, C, and I roles across departments and deliverables in one simple matrix.' },
      { step: '2', title: 'Auto-Check Task Owners Before Launch', desc: 'System ensures every task has at least one Responsible doer and strictly one Accountable approver.' },
      { step: '3', title: 'Expert Review & Approval Sign-Off', desc: 'Consulted specialists add feedback and the Accountable owner signs off before closing the milestone.' },
      { step: '4', title: 'Send Automatic Stakeholder Updates', desc: 'Notifies Informed leaders and dependent teams the moment a milestone is approved.' }
    ],
    technicalSpecs: [
      { label: 'Governance Framework', value: 'Standard PMI RACI Framework (Responsible, Accountable, Consulted, Informed)' },
      { label: 'Role Validation Rules', value: 'Enforces Strictly One Accountable (A) & Minimum One Responsible (R) per Task' },
      { label: 'Approval Audit Trail', value: 'Timestamped Record of Every Review Comment, Sign-Off & Status Change' },
      { label: 'Smart Notifications', value: 'In-App, Email & Mobile Alerts with Daily Digest & Quiet-Mode Controls' }
    ]
  },

  'gantt-timelines-calendar': {
    id: 'gantt-timelines-calendar',
    name: 'Gantt Timelines & Calendar',
    category: 'TASK MANAGEMENT (SYNKRO)',
    categorySlug: 'task-management-synkro',
    navigationOrigin: 'solutions',
    badge: 'Project Timelines',
    tagline: 'Drag-and-drop Gantt timelines, task dependency links & two-way Google/Outlook calendar sync',
    description: 'Plan multi-week projects on an interactive timeline. Drag task bars to adjust dates, link tasks that depend on each other, spot schedule delays early, and keep Google Calendar and Outlook in sync automatically.',
    metrics: [
      { label: 'Live Shifting', sub: 'Dates shift automatically when a task moves', val: 'Real-Time' },
      { label: 'Task Links', sub: 'Finish-to-start, parallel & overlap rules', val: '4 Link Types' },
      { label: 'Timeline Scale', sub: 'Switch between Day, Week, Month & Quarter', val: '4 Zoom Views' },
      { label: 'Calendar Sync', sub: 'Works live with Google Calendar & Outlook', val: '2-Way Sync' }
    ],
    pillars: [
      { title: 'Drag-and-Drop Timeline Bars', desc: 'Pull a task bar to extend its duration or move it to a new date—dependent tasks shift forward automatically.', badge: 'Visual Gantt' },
      { title: 'Visual Task Dependencies', desc: 'Draw simple connector lines between tasks (like Finish-to-Start or Start-to-Start) so teams know what must finish first.', badge: 'Dependencies' },
      { title: 'Critical Delay Highlights', desc: 'Highlights the chain of must-finish tasks in red so you see immediately if one late task will push back your final launch date.', badge: 'Delay Alerts' },
      { title: 'Two-Way Calendar Sync', desc: "Syncs project milestones and task deadlines straight to your team's Google Calendar and Microsoft Outlook.", badge: 'Calendar Sync' }
    ],
    workflow: [
      { step: '1', title: 'Break Work into Phases & Milestones', desc: 'Group tasks under clear project stages with start dates, target deadlines, and assigned owners.' },
      { step: '2', title: 'Link Dependent Tasks Together', desc: 'Connect tasks that rely on earlier steps so nobody starts work before prerequisites are ready.' },
      { step: '3', title: 'Spot Critical Deadline Bottlenecks', desc: 'See at a glance which delays directly impact your final delivery date and where you have buffer time.' },
      { step: '4', title: 'Track Progress & Share Updates', desc: 'Compare planned dates against actual progress and notify owners automatically if a task slips.' }
    ],
    technicalSpecs: [
      { label: 'Large Project Speed', value: 'Smooth scrolling and zooming across timelines with 10,000+ tasks' },
      { label: 'Schedule Auto-Adjust', value: 'Automatic date shifting with built-in loop protection so tasks never deadlock' },
      { label: 'Calendar Connections', value: 'Live two-way sync with Google Calendar, Microsoft Outlook & Apple iCal' },
      { label: 'Client & Team Exports', value: 'One-click export to PDF, Printable PNG, Excel CSV & MS Project XML' }
    ]
  },

  'absence-leave-scheduling': {
    id: 'absence-leave-scheduling',
    name: 'Absence & Leave Scheduling Sync',
    category: 'TASK MANAGEMENT (SYNKRO)',
    categorySlug: 'task-management-synkro',
    navigationOrigin: 'solutions',
    badge: 'Capacity Planning',
    tagline: 'Connect staff leave requests, shift rotations & holidays directly to project schedules',
    description: 'Connect employee leave and shift schedules directly with your project timelines. When someone requests time off or takes an unplanned leave, SynkroBoard updates available team hours automatically and prompts managers to reassign upcoming deadlines.',
    metrics: [
      { label: 'Hours Synced', sub: 'Approved leave deducts from team hours automatically', val: '100%' },
      { label: 'Early Warnings', sub: 'Warns managers early if a shift is short-staffed', val: 'Proactive' },
      { label: 'Fast Sign-Off', sub: 'Fast mobile leave requests & manager approvals', val: '< 1 Hr' },
      { label: 'Zero Conflicts', sub: 'Never assign tasks on holidays or off-days', val: 'Guaranteed' }
    ],
    pillars: [
      { title: 'Real-Time Team Availability', desc: 'Deducts approved vacations, sick leave, and public holidays from weekly team capacity so managers never over-promise deadlines.', badge: 'Capacity Check' },
      { title: 'Morning, Evening & Night Shift Planner', desc: 'Schedule rotating factory or support shifts cleanly while respecting weekly rest days and minimum handoff gaps.', badge: 'Shift Planner' },
      { title: 'One-Click Task Handover Prompts', desc: 'Alerts project leads immediately if a team member has due tasks during their approved leave so work can be reassigned on time.', badge: 'Task Handover' },
      { title: 'Multi-Branch Holiday Calendars', desc: 'Supports separate regional holiday calendars across different offices, warehouses, and manufacturing plants.', badge: 'Branch Holidays' }
    ],
    workflow: [
      { step: '1', title: 'Submit Leave from Web or Mobile', desc: 'Employees request paid leave, sick days, or half-days in seconds while checking their live leave balance.' },
      { step: '2', title: 'Check Shift Coverage & Conflicts', desc: 'System checks if other teammates are already off on those dates and flags any shift coverage gaps.' },
      { step: '3', title: 'Manager Approval & Calendar Block', desc: 'Once approved, those dates are blocked on the team calendar and marked unavailable for new tasks.' },
      { step: '4', title: 'Update Sprint Hours & Reassign Work', desc: 'Adjusts weekly team capacity automatically and prompts leads to hand over any overlapping deadlines.' }
    ],
    technicalSpecs: [
      { label: 'Supported Leave Types', value: 'Paid Time Off (PTO), Casual Leave, Sick Leave, Parental Leave & Comp-Off' },
      { label: 'Shift Schedules', value: 'Fixed Office Hours, General Shifts, Weekend Rosters & 24/7 Rotating Shifts' },
      { label: 'Approval Rules', value: 'Single-Manager or Multi-Level HR Approval with Backup Approver Routing' },
      { label: 'Payroll Sync', value: 'Direct Export to G-Mark Payroll & Attendance Registers (Excel / CSV)' }
    ]
  },

  'role-based-dashboards': {
    id: 'role-based-dashboards',
    name: 'Role-Based Dashboards',
    category: 'TASK MANAGEMENT (SYNKRO)',
    categorySlug: 'task-management-synkro',
    navigationOrigin: 'solutions',
    badge: 'Executive Visibility',
    tagline: 'Focused dashboards tailored for leadership, team leads, individual contributors, and external clients',
    description: "Give every role a focused screen instead of cluttered menus. Leadership tracks budgets and major milestones, team leads watch sprint pace and workload bottlenecks, and individual team members see only today's tasks and upcoming deadlines.",
    metrics: [
      { label: 'Dashboard Roles', sub: 'Tailored screens for Leaders, Managers, Staff & Clients', val: '4 Role Views' },
      { label: 'Data Freshness', sub: 'Live charts & task counters update instantly', val: '< 100ms' },
      { label: 'Report Generation', sub: 'One-click PDF & Excel status reports', val: 'Instant' },
      { label: 'Focus Lift', sub: 'Faster daily focus with zero screen clutter', val: '+35%' }
    ],
    pillars: [
      { title: 'Executive Portfolio Summary', desc: 'Shows company-wide project health, budget spend, department progress, and major milestone risks in one clean view.', badge: 'Executive View' },
      { title: 'Team Lead Operations View', desc: 'Tracks sprint pace, overloaded team members, overdue tasks, and pending approvals needing a quick sign-off.', badge: 'Manager View' },
      { title: 'Personal Daily Focus List', desc: "Gives each team member a clean list of today's priorities, upcoming deadlines, and active review requests.", badge: 'Daily Focus' },
      { title: 'Client & Partner Progress Portal', desc: 'A branded, read-only view where external clients check milestone status and approved deliverables without seeing internal notes.', badge: 'Client Portal' }
    ],
    workflow: [
      { step: '1', title: 'Check User Role & Access Rules', desc: 'Loads the matching dashboard layout and hides restricted financial or private department data automatically.' },
      { step: '2', title: 'Pull Live Task & Budget Metrics', desc: 'Fetches up-to-the-second completion rates, overdue counts, and budget totals across active projects.' },
      { step: '3', title: 'Drag & Resize Custom Widgets', desc: 'Users rearrange, pin, or hide summary cards to match how they review work each morning.' },
      { step: '4', title: 'Send Scheduled Weekly Email Digests', desc: 'Delivers clean PDF and Excel progress snapshots to leadership and clients every Monday morning automatically.' }
    ],
    technicalSpecs: [
      { label: 'Custom Card Layouts', value: 'Drag-and-drop widget grid with resizable charts, counters & task lists' },
      { label: 'Data Privacy & Access', value: 'Strict role permissions so users only see projects and budgets cleared for their role' },
      { label: 'Report Downloads', value: 'One-click export to print-ready PDF, PNG charts, and Excel CSV summaries' },
      { label: 'Display Modes', value: 'Full desktop, tablet & mobile support with clean Light and Dark viewing modes' }
    ]
  },

  // =========================================================================
  // SOLUTIONS — CATEGORY 8: PLATFORM & EDGE CLOUD
  // =========================================================================
  'real-time-websocket-bus': {
    id: 'real-time-websocket-bus',
    name: 'Real-Time WebSocket Bus',
    category: 'PLATFORM & EDGE CLOUD',
    categorySlug: 'platform-edge-cloud',
    navigationOrigin: 'solutions',
    badge: 'Real-Time Infrastructure',
    tagline: 'Two-way live messaging powered by WebSockets and clustered Redis to update screens in under 15ms',
    description: 'The live messaging backbone behind G-Mark Cloud. Pushes task moves, live GPS vehicle trails, and factory machine alerts to every connected browser and mobile app in under 15 milliseconds—no page refresh needed.',
    metrics: [
      { label: 'Event Latency', sub: 'Instant screen updates across web & mobile', val: '< 15ms' },
      { label: 'Concurrent Sockets', sub: 'Simultaneous live user & device connections', val: '100,000+' },
      { label: 'Packet Drop Rate', sub: 'Near-zero dropped live messages', val: '0.001%' },
      { label: 'Reconnect Speed', sub: 'Automatic reconnect after brief signal drops', val: '< 1.5 Sec' }
    ],
    pillars: [
      { title: 'Two-Way Live Connections', desc: 'Replaces slow page polling with persistent two-way connections so updates appear the moment an event happens.', badge: 'Full Duplex' },
      { title: 'Multi-Server Pub/Sub Routing', desc: 'Uses clustered Redis messaging so a user connected to one server receives updates triggered on any other server.', badge: 'Redis Cluster' },
      { title: 'Auto-Reconnect & Catch-Up Sync', desc: 'When a mobile phone switches from Wi-Fi to 4G or loses signal briefly, it reconnects automatically and catches up on missed updates.', badge: 'Auto-Recover' },
      { title: 'Private Company & Room Channels', desc: 'Isolates live data streams by company, project board, and vehicle fleet so users only receive updates they are authorized to see.', badge: 'Isolated Rooms' }
    ],
    workflow: [
      { step: '1', title: 'Verify Login Token & Connect', desc: "Browser or mobile app opens a secure encrypted connection using the user's verified session token." },
      { step: '2', title: 'Join Authorized Project & Fleet Rooms', desc: 'Client subscribes only to the specific boards, vehicles, or factory lines cleared for its company role.' },
      { step: '3', title: 'Broadcast Event Across Cluster', desc: 'When a task moves or a sensor triggers, Redis broadcasts the event to every active subscriber in milliseconds.' },
      { step: '4', title: 'Update Live UI Without Refreshing', desc: 'Connected apps apply the change directly on screen—updating pins, counters, and alerts smoothly.' }
    ],
    technicalSpecs: [
      { label: 'Encrypted Transport', value: 'Standard WebSocket (RFC 6455) secured with TLS 1.3 encryption' },
      { label: 'Message Cluster', value: 'High-availability Redis Cluster with Pub/Sub and durable event streams' },
      { label: 'Compact Payloads', value: 'Lightweight JSON and binary message frames to save mobile bandwidth' },
      { label: 'Connection Health', value: 'Automatic heartbeat checks with graceful fallback on restricted networks' }
    ]
  },

  'multichannel-alert-engine': {
    id: 'multichannel-alert-engine',
    name: 'Multi-Channel Alert Engine',
    category: 'PLATFORM & EDGE CLOUD',
    categorySlug: 'platform-edge-cloud',
    navigationOrigin: 'solutions',
    badge: 'Notification Dispatch',
    tagline: 'Urgent alerts sent via WhatsApp, SMS, automated voice calls, push, and email with auto-escalation',
    description: "Send urgent alerts across WhatsApp, SMS, automated voice calls, mobile push, and email—with smart repeat-alert filtering and automatic supervisor escalation when an emergency isn't acknowledged in time.",
    metrics: [
      { label: 'Dispatch Speed', sub: 'Instant dispatch from trigger to phone', val: '< 500ms' },
      { label: 'Delivery Reliability', sub: 'Multi-carrier failover delivery reliability', val: '99.98%' },
      { label: 'Noise Filtering', sub: 'Smart duplicate-alert suppression', val: 'Active' },
      { label: 'Supported Channels', sub: 'WhatsApp, SMS, Voice Call, Push & Email', val: '5 Channels' }
    ],
    pillars: [
      { title: 'Step-by-Step Escalation Rules', desc: 'Notifies the on-duty operator first; if nobody responds within 5 minutes, escalates automatically to the shift supervisor and plant head.', badge: 'Escalations' },
      { title: 'Duplicate Alert Grouping', desc: "Groups repeated sensor spikes into a single clean summary so operators aren't flooded with 200 identical messages during one fault.", badge: 'Noise Filter' },
      { title: 'Interactive WhatsApp Action Buttons', desc: "Sends verified WhatsApp alerts with one-tap 'Acknowledge' and 'Assign to Me' buttons right inside the chat.", badge: 'WhatsApp API' },
      { title: 'Automated Emergency Voice Call Fallback', desc: 'Places an automated phone call with spoken alert details for critical fire, safety, or cold-storage alarms that stay unread.', badge: 'Voice Alert' }
    ],
    workflow: [
      { step: '1', title: 'Detect Event or Urgent Trigger', desc: 'Receives real-time triggers from machine sensors, GPS boundary breaches, or pending invoice approvals.' },
      { step: '2', title: 'Check Urgency & Filter Duplicates', desc: 'Classifies the alert as Critical, Major, or Info and suppresses duplicate repeats within your cooldown window.' },
      { step: '3', title: 'Deliver via WhatsApp, SMS or Voice', desc: "Dispatches formatted messages across the recipient's active channels—switching to voice call if urgent alerts go unread." },
      { step: '4', title: 'Log Acknowledgment & Response Time', desc: 'Records exactly who acknowledged the alert, when they replied, and escalates automatically if overdue.' }
    ],
    technicalSpecs: [
      { label: 'Connected Gateways', value: 'WhatsApp Business API, Multi-Carrier SMS, Automated Voice IVR, Firebase Push & Email' },
      { label: 'Dispatch Speed', value: 'Up to 5,000 alerts per second with automatic carrier failover' },
      { label: 'Quiet Hours & Grouping', value: 'Configurable cooldown timers, duplicate grouping & non-urgent night quiet hours' },
      { label: 'Delivery & Reply Logs', value: 'Timestamped delivery receipts, read status, operator replies & escalation history' }
    ]
  },

  'timescaledb-timeseries': {
    id: 'timescaledb-timeseries',
    name: 'TimescaleDB Timeseries',
    category: 'PLATFORM & EDGE CLOUD',
    categorySlug: 'platform-edge-cloud',
    navigationOrigin: 'solutions',
    badge: 'Database Architecture',
    tagline: 'High-speed time-series storage built on PostgreSQL with automatic chunking and over 90% compression',
    description: 'High-speed time-series database built on PostgreSQL. Stores millions of machine sensor readings, GPS pings, and meter logs per minute—compressing older history by over 90% while keeping multi-year trend charts fast.',
    metrics: [
      { label: 'Write Throughput', sub: 'Live sensor & GPS readings saved per second', val: '100,000+' },
      { label: 'Storage Savings', sub: 'Automatic compression shrinks cloud storage bills', val: '93% Saved' },
      { label: 'Query Speed', sub: 'Fast multi-month chart & average queries', val: '< 20ms' },
      { label: 'SQL Compatibility', sub: 'Standard PostgreSQL queries & BI tool support', val: '100% SQL' }
    ],
    pillars: [
      { title: 'Automatic Time-Chunk Partitioning', desc: 'Splits incoming sensor streams into neat daily and weekly chunks automatically so recent inserts stay fast even after years of data.', badge: 'Hypertables' },
      { title: '90%+ Historical Data Compression', desc: 'Compresses sensor logs older than 7 days automatically—cutting cloud disk costs by up to 93% while keeping every record queryable.', badge: 'Compression' },
      { title: 'Pre-Computed Hourly & Daily Summaries', desc: 'Maintains live rollups of min, max, and average readings so 12-month trend dashboards load in milliseconds.', badge: 'Fast Rollups' },
      { title: 'Join Sensor Logs with Business Tables', desc: 'Combines live machine and vehicle readings directly with your asset, customer, and shift tables using standard PostgreSQL queries.', badge: 'Standard SQL' }
    ],
    workflow: [
      { step: '1', title: 'Save Live Sensor & GPS Batches', desc: 'Writes thousands of machine readings, meter ticks, and GPS coordinates per second without slowing down.' },
      { step: '2', title: 'Organize by Time Window Automatically', desc: 'Places incoming rows into time-indexed partitions automatically—zero manual table maintenance required.' },
      { step: '3', title: 'Compress Older Data in the Background', desc: 'After 7 days, older chunks compress by over 90% in the background without blocking live reads or writes.' },
      { step: '4', title: 'Serve Fast Charts & Reports', desc: 'Delivers sub-20ms historical trend charts, anomaly queries, and compliance exports to dashboards and BI tools.' }
    ],
    technicalSpecs: [
      { label: 'Core Database Engine', value: 'PostgreSQL 16 with TimescaleDB Enterprise Time-Series Engine' },
      { label: 'Lossless Compression', value: 'Automatic Columnar Compression (Gorilla & Zstandard) Saving up to 93% Disk Space' },
      { label: 'Retention & Archival', value: 'Automated Data Retention Rules, Downsampling Policies & Cold S3 Archival' },
      { label: 'SQL & BI Compatibility', value: '100% Standard SQL with Native Support for Grafana, Power BI & Tableau' }
    ]
  },

  'digital-document-vault': {
    id: 'digital-document-vault',
    name: 'Digital Document Vault',
    category: 'PLATFORM & EDGE CLOUD',
    categorySlug: 'platform-edge-cloud',
    navigationOrigin: 'solutions',
    badge: 'Secure Document Vault',
    tagline: 'Encrypted cloud vault with automatic text search on scanned files and 8-year compliance archiving',
    description: 'Centralized, encrypted cloud vault for tax invoices, vendor contracts, HR records, vehicle permits, and machine manuals. Automatically reads text from scanned PDFs and photos so your team finds any document in seconds—with full view and download logs.',
    metrics: [
      { label: 'File Encryption', sub: 'Bank-grade encryption for every uploaded file', val: 'AES-256' },
      { label: 'OCR Text Search', sub: 'Search inside scanned bills & photos by text', val: 'Automated' },
      { label: 'Cloud Durability', sub: 'Multi-zone cloud backup prevents file loss', val: '11-Nines' },
      { label: 'Preview & Downloads', sub: 'Fast, expiring secure download & preview links', val: '< 100ms' }
    ],
    pillars: [
      { title: 'Encrypted Multi-Zone Cloud Storage', desc: 'Encrypts every PDF, image, and contract before saving across redundant cloud servers so files stay safe from leaks or hardware failure.', badge: 'AES-256 Vault' },
      { title: 'Automatic Text Search on Scanned Files', desc: 'Reads vendor names, invoice numbers, GSTINs, and dates from scanned receipts and phone photos so you can search by keyword.', badge: 'OCR Search' },
      { title: 'Role Permissions & Dynamic Watermarks', desc: 'Controls who can view, download, or print each folder—and stamps viewer name and timestamp watermarks on confidential contracts.', badge: 'Access & Watermark' },
      { title: '8-Year Statutory Retention Lock', desc: 'Locks GST invoices, audit reports, and legal agreements against accidental or unauthorized deletion to meet 8-year tax compliance rules.', badge: 'Compliance Lock' }
    ],
    workflow: [
      { step: '1', title: 'Upload & Scan for Malware', desc: 'Checks uploaded PDFs, Office files, and phone scans for viruses and verifies file integrity immediately.' },
      { step: '2', title: 'Extract Text & Auto-Tag Fields', desc: 'Reads text inside scanned pages automatically and tags invoice dates, vendor names, and reference numbers.' },
      { step: '3', title: 'Encrypt & Back Up Across Zones', desc: 'Encrypts the file and stores redundant copies across separate cloud zones with optional retention locks.' },
      { step: '4', title: 'Share Securely & Log Every View', desc: 'Verifies user role permissions, generates a short-lived secure link, and logs who opened or downloaded the file.' }
    ],
    technicalSpecs: [
      { label: 'Cloud Storage & Encryption', value: 'Encrypted Multi-Zone Object Storage with Automatic Key Rotation' },
      { label: 'Scanned Text Recognition', value: 'Built-in OCR Supporting 100+ Languages Including English, Hindi & Marathi' },
      { label: 'Compliance & Privacy', value: 'Aligned with ISO 27001, SOC 2 Type II, GDPR & India DPDP Act Standards' },
      { label: 'Complete Activity Trail', value: 'Unalterable Log of Every Upload, Preview, Print, Download & Permission Change' }
    ]
  },

  'enterprise-rest-webhook-apis': {
    id: 'enterprise-rest-webhook-apis',
    name: 'Enterprise REST & Webhook APIs',
    category: 'PLATFORM & EDGE CLOUD',
    categorySlug: 'platform-edge-cloud',
    navigationOrigin: 'solutions',
    badge: 'Integration Architecture',
    tagline: 'OpenAPI 3.0 documented RESTful endpoints, event-driven webhooks & secure third-party ERP integration',
    description: 'Universal interoperability bridge connecting G Mark with third-party software, SAP systems, banking portals, government e-way bill servers, and custom corporate applications through high-speed OpenAPI 3.0 REST endpoints and retry-enabled webhooks.',
    metrics: [
      { label: 'API Uptime SLA', sub: 'High-Availability Gateway', val: '99.95%' },
      { label: 'Response Latency', sub: 'Average P95 API Response', val: '< 45ms' },
      { label: 'Webhook Reliability', sub: 'Exponential Backoff Retries', val: '99.99%' },
      { label: 'Rate Limiting Guard', sub: 'DDoS & Burst Protection', val: '10,000 req/m' }
    ],
    pillars: [
      { title: 'OpenAPI 3.0 Standardized Schemas', desc: 'Thoroughly documented REST endpoints with automated Swagger UI interactive testing console.', badge: 'OpenAPI 3.0' },
      { title: 'Event-Driven Webhook Dispatch', desc: 'Pushes real-time JSON payloads to external URLs upon invoice creation, payment receipt, or machine alarm.', badge: 'Webhooks' },
      { title: 'API Key & HMAC Signature Security', desc: 'Secures external communications with rotating API keys and cryptographic HMAC-SHA256 signature headers.', badge: 'HMAC Security' },
      { title: 'Token Bucket Rate Limiting', desc: 'Protects backend microservices from traffic spikes using Redis-backed token bucket rate limiters.', badge: 'Rate Limiter' }
    ],
    workflow: [
      { step: '1', title: 'API Key Generation', desc: 'Admin generates scoped API credential key with granular read/write resource permissions.' },
      { step: '2', title: 'External System Invocation', desc: 'Third-party ERP or custom app issues HTTPS request with Bearer authorization header.' },
      { step: '3', title: 'Schema Validation & Execution', desc: 'API gateway validates payload against JSON schema and commits transaction in database.' },
      { step: '4', title: 'Webhook Event Broadcast', desc: 'System fires asynchronous webhook notifying external systems of downstream workflow state changes.' }
    ],
    technicalSpecs: [
      { label: 'API Framework', value: 'NestJS TypeScript with Fastify high-performance HTTP adapter' },
      { label: 'Specification', value: 'OpenAPI 3.0 (Swagger) with auto-generated client SDKs' },
      { label: 'Authentication', value: 'OAuth 2.0 Client Credentials, API Keys, and HMAC-SHA256 signatures' },
      { label: 'Webhook Retries', value: 'Exponential backoff schedule (5 attempts over 24 hours)' }
    ]
  },

  'edge-microservice-gateways': {
    id: 'edge-microservice-gateways',
    name: 'Edge Microservice Gateways',
    category: 'PLATFORM & EDGE CLOUD',
    categorySlug: 'platform-edge-cloud',
    navigationOrigin: 'solutions',
    badge: 'Edge Computing',
    tagline: 'On-site industrial gateways running local safety shutoffs in under 50ms with 30-day offline buffering',
    description: 'Rugged on-site industrial gateways installed right inside your factory floor or pump room. Run safety shutoff rules locally in under 50 milliseconds and store up to 30 days of machine data on-device—so operations never stop even during complete internet outages.',
    metrics: [
      { label: 'Offline Operation', sub: 'Runs safety & pump rules without cloud internet', val: '100% Local' },
      { label: 'Relay Response', sub: 'Instant local relay trip on fault detection', val: '< 50ms' },
      { label: 'Offline Buffer', sub: 'Built-in flash storage during internet cuts', val: '30 Days' },
      { label: 'Firmware Updates', sub: 'Safe remote firmware updates with auto-rollback', val: 'Automated' }
    ],
    pillars: [
      { title: '100% Offline Safety & Machine Control', desc: 'Executes emergency stop relays, pump interlocks, and threshold alarms right inside the plant panel—zero reliance on internet speed.', badge: 'Local Control' },
      { title: '30-Day Local Flash Data Buffer', desc: 'Saves every sensor reading on industrial flash memory when internet drops, then uploads the full history automatically once reconnected.', badge: 'Flash Buffer' },
      { title: 'Remote Over-the-Air (OTA) Updates', desc: 'Push security patches and updated machine rules across hundreds of sites remotely—with automatic rollback if an update ever fails.', badge: 'Remote OTA' },
      { title: 'Hardware Watchdog & Self-Recovery', desc: 'Built-in hardware watchdog monitors system health 24/7 and restarts frozen processes in under 2 seconds without manual site visits.', badge: 'Self-Healing' }
    ],
    workflow: [
      { step: '1', title: 'Read Wired Plant Sensors & Meters', desc: 'Collects live signals directly from 4–20mA sensors, RS-485 Modbus meters, and PLC registers.' },
      { step: '2', title: 'Check Local Safety Limits Immediately', desc: 'Compares temperature, pressure, and current readings against safety thresholds right on the gateway.' },
      { step: '3', title: 'Trigger Emergency Relay in < 50ms', desc: 'Switches physical relay outputs in under 50 milliseconds to shut down pumps or sound alarms before damage occurs.' },
      { step: '4', title: 'Batch & Sync Logs to G-Mark Cloud', desc: 'Compresses readings and uploads them to the cloud dashboard—buffering safely on-device if internet is offline.' }
    ],
    technicalSpecs: [
      { label: 'Industrial Hardware', value: 'Fanless Quad-Core ARM / x86 Gateway Rated for -20°C to 70°C Factory Floors' },
      { label: 'Operating System', value: 'Hardened Embedded Linux with Real-Time Control & Dual-Partition OTA Recovery' },
      { label: 'Sensor & Relay Ports', value: 'RS-485 Modbus RTU, 4–20mA Analog Inputs, Digital Inputs & Safety Relay Outputs' },
      { label: 'Network Failover', value: 'Dual Ethernet, Dual-SIM 4G LTE Cellular Failover & Industrial Wi-Fi' }
    ]
  },

  // =========================================================================
  // TECHNOLOGY — CATEGORY 1: CORE STACK & CLOUD PLATFORM
  // =========================================================================
  'tech-react-vite': {
    id: 'tech-react-vite',
    name: 'React 18 & Vite Architecture',
    category: 'CORE STACK & CLOUD PLATFORM',
    categorySlug: 'core-stack-cloud-platform',
    navigationOrigin: 'technology',
    badge: 'Frontend Engineering',
    tagline: 'Responsive React 18 interface with fast Vite code splitting and smooth 60fps transitions',
    description: "The fast web foundation behind G-Mark's user interface. Combines React 18's responsive screen updates with Vite's smart module loading and smooth hardware-accelerated animations—so dashboards open quickly and feel instant on both desktop and mobile.",
    metrics: [
      { label: 'Initial Page Load', sub: 'Fast initial page load even on 4G mobile data', val: '< 0.8 Sec' },
      { label: 'Input Latency', sub: 'Instant button clicks & live filter responses', val: '< 50ms' },
      { label: 'Lighthouse Score', sub: 'High Lighthouse speed & accessibility score', val: '98 / 100' },
      { label: 'Bundle Efficiency', sub: 'Loads only the screen you open—nothing extra', val: 'Zero Bloat' }
    ],
    pillars: [
      { title: 'Non-Blocking React 18 Updates', desc: 'Keeps typing, searching, and clicking completely responsive—even when large tables or live telemetry feeds refresh in the background.', badge: 'Concurrent UI' },
      { title: 'Fast Vite Build & Instant Updates', desc: "Uses Vite's modern ES module pipeline so new features and bug fixes build cleanly in seconds and load fast in every browser.", badge: 'Vite Speed' },
      { title: 'Smart Page-by-Page Code Loading', desc: "Splits the app by route so a field rep opening Attendance doesn't wait to download heavy factory analytics screens.", badge: 'Route Splitting' },
      { title: 'Smooth 60fps Screen Transitions', desc: 'Uses GPU-accelerated CSS transitions and Framer Motion physics so drawers, tabs, and modals glide smoothly without lag.', badge: 'GPU Smooth' }
    ],
    workflow: [
      { step: '1', title: 'Build Clean, Reusable UI Components', desc: 'Structures every screen out of tested, modular React components for consistent behavior across desktop and mobile.' },
      { step: '2', title: 'Cache Data & Sync Live Screen State', desc: 'Caches recently viewed lists and updates only the exact card or counter that changed—avoiding full-page reloads.' },
      { step: '3', title: 'Strip Unused Code & Compress Files', desc: "Vite's production tree-shaking removes dead code and compresses assets into lightweight bundles for fast downloads." },
      { step: '4', title: 'Serve Instantly via Global Edge CDN', desc: 'Delivers cached app bundles from the nearest edge server so offices and field teams load screens in under a second.' }
    ],
    technicalSpecs: [
      { label: 'UI Framework', value: 'React 18.3 with Concurrent Rendering & Strict TypeScript Safety' },
      { label: 'Fast Build & Bundling', value: 'Vite Next-Gen ES Module Bundler with Automatic Route Code-Splitting' },
      { label: 'Responsive Styling', value: 'Tailwind CSS Design System Built for Desktop, Tablet & Field Mobile Screens' },
      { label: 'Smooth Motion Engine', value: 'Framer Motion & GPU-Accelerated CSS Transitions Locked at 60fps' }
    ]
  },

  'tech-nestjs-backend': {
    id: 'tech-nestjs-backend',
    name: 'NestJS Enterprise Backend',
    category: 'CORE STACK & CLOUD PLATFORM',
    categorySlug: 'core-stack-cloud-platform',
    navigationOrigin: 'technology',
    badge: 'Backend Architecture',
    tagline: 'Scalable TypeScript microservices architecture with dependency injection, CQRS & event-driven buses',
    description: 'The enterprise backend engine powering G Mark software. Built with NestJS and TypeScript, utilizing modular architecture, robust dependency injection, schema validation pipes, and asynchronous job processing queues for institutional scalability.',
    metrics: [
      { label: 'Type Safety', sub: 'Full-Stack TypeScript Typing', val: '100% Strict' },
      { label: 'Throughput Capacity', sub: 'High-Concurrency Fastify Core', val: '25,000 req/s' },
      { label: 'Test Coverage', sub: 'Unit & Integration Suite', val: '> 88%' },
      { label: 'Microservice Bus', sub: 'RabbitMQ Event Streaming', val: 'Decoupled' }
    ],
    pillars: [
      { title: 'Inversion of Control (IoC)', desc: 'Enterprise dependency injection architecture ensuring modular separation of concerns, testability, and maintainability.', badge: 'IoC Engine' },
      { title: 'Strict DTO Validation Pipes', desc: 'Validates incoming network payloads against strict class-validator schemas before executing business logic.', badge: 'Schema Guard' },
      { title: 'Microservice Message Brokers', desc: 'Decoupled asynchronous event communication connecting billing, telemetry, and notification services via RabbitMQ.', badge: 'Event Bus' },
      { title: 'Automated OpenAPI Documentation', desc: 'Generates live Swagger documentation directly from TypeScript decorators and entity schemas.', badge: 'Live Swagger' }
    ],
    workflow: [
      { step: '1', title: 'Controller Request Routing', desc: 'Receive incoming HTTP or WebSocket request through authenticated gateway guard.' },
      { step: '2', title: 'Validation Pipe Execution', desc: 'Validate payload types and sanitize inputs to prevent injection attacks.' },
      { step: '3', title: 'Service Business Logic', desc: 'Execute business rules, database queries, and inter-service event publishing.' },
      { step: '4', title: 'Response Transformation', desc: 'Format standardized response envelope with performance execution headers.' }
    ],
    technicalSpecs: [
      { label: 'Backend Runtime', value: 'Node.js 20 LTS with TypeScript 5.x in strict mode' },
      { label: 'HTTP Adapter', value: 'Fastify ultra-low overhead HTTP engine' },
      { label: 'Message Broker', value: 'RabbitMQ 3.12 with dead-letter exchange queues' },
      { label: 'Architectural Style', value: 'Modular Domain-Driven Design (DDD) with CQRS pattern' }
    ]
  },

  'tech-postgresql-timescaledb': {
    id: 'tech-postgresql-timescaledb',
    name: 'PostgreSQL & TimescaleDB',
    category: 'CORE STACK & CLOUD PLATFORM',
    categorySlug: 'core-stack-cloud-platform',
    navigationOrigin: 'technology',
    badge: 'Relational & Timeseries',
    tagline: 'Dual-engine persistence uniting ACID relational ledger guarantees with high-throughput timeseries telemetry',
    description: 'The unified data backbone of G Mark. Couples PostgreSQL\'s strict ACID compliance for financial accounting and inventory balances with TimescaleDB\'s specialized hypertable architecture for high-frequency IoT sensor telemetry.',
    metrics: [
      { label: 'ACID Compliance', sub: 'Transactional Ledger Guarantee', val: '100% Strict' },
      { label: 'Telemetry Ingestion', sub: 'Sensor Readings Per Second', val: '100,000+' },
      { label: 'Data Compression', sub: 'Columnar Compression Ratio', val: '92% Saved' },
      { label: 'Data Reliability', sub: 'WAL Multi-Zone Replication', val: '99.999%' }
    ],
    pillars: [
      { title: 'Full ACID Ledger Integrity', desc: 'Guarantees that financial journal postings, inventory transfers, and billing records are atomic, consistent, isolated, and durable.', badge: 'ACID Core' },
      { title: 'Automatic Hypertables Partitioning', desc: 'Partitions sensor telemetry into transparent time chunks to prevent index bloat on multi-billion row tables.', badge: 'Hypertables' },
      { title: 'Advanced JSONB Indexing', desc: 'Enables flexible semi-structured document storage with high-speed GIN indexes for dynamic equipment attributes.', badge: 'JSONB Power' },
      { title: 'Write-Ahead Logging (WAL)', desc: 'Zero data loss guarantees through continuous write-ahead log archiving and point-in-time recovery (PITR).', badge: 'PITR Recovery' }
    ],
    workflow: [
      { step: '1', title: 'Connection Pooling', desc: 'Client requests routed through PgBouncer connection pooler for sub-millisecond query execution.' },
      { step: '2', title: 'Transactional Committal', desc: 'Execute database transactions with strict isolation levels to prevent race conditions.' },
      { step: '3', title: 'Timeseries Ingestion Pipeline', desc: 'Stream high-frequency sensor readings into TimescaleDB hypertables.' },
      { step: '4', title: 'Continuous Aggregate Maintenance', desc: 'Background workers refresh materialized aggregates for instant dashboard analytics.' }
    ],
    technicalSpecs: [
      { label: 'Database Version', value: 'PostgreSQL 16.2 with TimescaleDB 2.14' },
      { label: 'Connection Pooler', value: 'PgBouncer in transaction pooling mode' },
      { label: 'Indexing Methods', value: 'B-Tree, GIN (JSONB), BRIN (Block Range Index for massive tables)' },
      { label: 'Backup Architecture', value: 'pgBackRest with automated continuous WAL archiving to AWS S3' }
    ]
  },

  'tech-redis-streaming': {
    id: 'tech-redis-streaming',
    name: 'Redis Event Streaming & Cache',
    category: 'CORE STACK & CLOUD PLATFORM',
    categorySlug: 'core-stack-cloud-platform',
    navigationOrigin: 'technology',
    badge: 'In-Memory Telemetry',
    tagline: 'Sub-1.5ms memory cache, distributed inventory locks, and durable event streams across servers',
    description: 'High-speed in-memory data layer behind G-Mark Cloud. Serves frequently viewed dashboards in under 1.5 milliseconds, prevents double-booking on live inventory, protects APIs from traffic spikes, and streams real-time events across servers.',
    metrics: [
      { label: 'Memory Read Speed', sub: 'Instant reads from high-speed memory cache', val: '< 1.5ms' },
      { label: 'Operations Per Second', sub: 'Live operations & events handled per second', val: '500,000+' },
      { label: 'Inventory Locking', sub: 'Distributed stock locks prevent overselling', val: 'Zero Double-Sell' },
      { label: 'Cluster Failover', sub: 'Automatic cluster failover with zero downtime', val: '< 3 Sec' }
    ],
    pillars: [
      { title: 'Sub-1.5ms Memory Cache', desc: 'Keeps frequently checked product lists, price tables, and user sessions in fast RAM—cutting database load by up to 85%.', badge: 'RAM Speed' },
      { title: 'Safe Distributed Inventory Locks (Redlock)', desc: 'Coordinates concurrent checkouts across servers so two buyers or field reps can never reserve the last unit at the exact same second.', badge: 'Redlock Lock' },
      { title: 'Durable Event Streams Across Services', desc: 'Delivers order updates, sensor triggers, and background jobs reliably across services—even if a worker restarts briefly.', badge: 'Redis Streams' },
      { title: 'Smart Traffic & API Rate Protection', desc: 'Uses token-bucket rate guards to absorb sudden traffic spikes or misconfigured integrations without slowing down active users.', badge: 'Rate Guard' }
    ],
    workflow: [
      { step: '1', title: 'Check Memory Cache First', desc: 'Looks up requested dashboard summaries and catalogs in Redis first—returning results in under 1.5ms without querying disk.' },
      { step: '2', title: 'Lock Critical Stock & Ledger Rows', desc: 'Acquires a short-lived distributed lock during order confirmation or wallet payout so concurrent requests never clash.' },
      { step: '3', title: 'Publish Event to Worker Streams', desc: 'Appends completed actions to Redis Streams so notifications, webhooks, and audit logs process asynchronously.' },
      { step: '4', title: 'Auto-Refresh Stale Cache Entries', desc: 'Updates or clears affected cache keys the moment a price, stock count, or task status changes—keeping every screen accurate.' }
    ],
    technicalSpecs: [
      { label: 'In-Memory Engine', value: 'Redis 7.2 Cluster Mode with Encrypted TLS Connections' },
      { label: 'Supported Structures', value: 'Hashes, Sorted Sets, HyperLogLog, Streams & Geospatial Indexes' },
      { label: 'Crash & Disk Backup', value: 'RDB Point-in-Time Snapshots + Append-Only File (AOF) Every Second' },
      { label: 'Automatic Failover', value: 'Multi-Node Primary/Replica Cluster with Sub-3-Second Sentinel Failover' }
    ]
  },

  'tech-prisma-multitenancy': {
    id: 'tech-prisma-multitenancy',
    name: 'Prisma ORM & Multi-Tenancy',
    category: 'CORE STACK & CLOUD PLATFORM',
    categorySlug: 'core-stack-cloud-platform',
    navigationOrigin: 'technology',
    badge: 'Data Layer',
    tagline: 'Type-safe Prisma ORM database access with strict multi-tenant company isolation and zero-downtime updates',
    description: 'Type-safe database access using Prisma ORM and TypeScript with automatic row-level company scoping—guaranteeing one company or branch can never see another’s data, schema upgrades roll out without downtime, and reports load 40% faster.',
    metrics: [
      { label: 'Queries Checked', sub: 'Queries verified before deployment', val: '100% Checked' },
      { label: 'Tenant Isolation', sub: 'Strict per-company row isolation', val: 'Guaranteed' },
      { label: 'Database Updates', sub: 'Safe versioned database upgrades', val: 'Zero Downtime' },
      { label: 'Delivery Speed', sub: 'Auto-typed queries cut delivery time', val: '+40% Faster' }
    ],
    pillars: [
      { title: 'Compile-Time Query Safety', desc: 'Every database read and write is validated against TypeScript types before code ships, preventing runtime query errors and missing-field crashes.', badge: 'Type Safe' },
      { title: 'Automatic Company Isolation', desc: 'Prisma query middleware automatically injects the signed-in company’s tenantId into every SELECT, UPDATE, and DELETE—so one company can never see another’s data.', badge: 'Tenant Guard' },
      { title: 'Zero-Downtime Database Updates', desc: 'Versioned schema migrations run through Prisma Migrate with automated shadow-database verification, so updates roll out without locking out live teams.', badge: 'Migrations' },
      { title: 'Fast Batch Data Loading', desc: 'Prevents slow N+1 query loops across related tables by batching lookups cleanly, keeping multi-branch dashboards and financial reports up to 40% faster.', badge: 'Query Optimizer' }
    ],
    workflow: [
      { step: '1', title: 'Define Clean Data Models', desc: 'Model tables, relationships, indexes, and constraints inside a single version-controlled schema.prisma blueprint.' },
      { step: '2', title: 'Generate Typed Client', desc: 'Build a strict TypeScript Prisma Client tailored to your exact database tables so mismatches fail before deployment.' },
      { step: '3', title: 'Scope Active Company', desc: 'Isolation middleware automatically binds the authenticated user’s company tenantId to every database request.' },
      { step: '4', title: 'Execute Safe Transactions', desc: 'Run queries inside managed ACID database transactions with automatic rollback if any step hits an error.' }
    ],
    technicalSpecs: [
      { label: 'ORM Engine', value: 'Prisma 5.x powered by a high-throughput Query Engine written in Rust' },
      { label: 'Type System', value: 'Full integration with the TypeScript 5 strict compiler for compile-time query checks' },
      { label: 'Multi-Tenancy Model', value: 'Shared database architecture with automatic row-level tenant isolation middleware' },
      { label: 'Migration Tooling', value: 'Prisma Migrate with automated shadow-database verification for zero-downtime rollouts' },
      { label: 'Query Performance', value: 'Built-in N+1 query batching and managed ACID database transactions' }
    ]
  },

  // =========================================================================
  // TECHNOLOGY — CATEGORY 2: EDGE TELEMETRY & PROTOCOLS
  // =========================================================================
  'tech-mqtt-broker': {
    id: 'tech-mqtt-broker',
    name: 'MQTT Telemetry Broker (QoS 2)',
    category: 'EDGE TELEMETRY & PROTOCOLS',
    categorySlug: 'edge-telemetry-protocols',
    navigationOrigin: 'technology',
    badge: 'IoT Protocol',
    tagline: 'Guaranteed edge sensor messaging hub with QoS 2 once-only delivery and TLS 1.3 security',
    description: 'Lightweight industrial messaging hub built for remote cellular and factory sensors. Uses QoS Level 2 delivery so critical fire alarms, pump trips, and booster readings arrive once—never lost and never duplicated, even on weak rural mobile networks.',
    metrics: [
      { label: 'Delivery Guarantee', sub: 'Guaranteed once-only delivery for critical alarms', val: 'QoS Level 2' },
      { label: 'Packet Overhead', sub: 'Tiny packet header saves cellular SIM data', val: '2 Bytes' },
      { label: 'Device Security', sub: 'Hardware certificate security per gateway', val: 'TLS 1.3' },
      { label: 'Concurrent Devices', sub: 'Simultaneous live field devices & meters', val: '100,000+' }
    ],
    pillars: [
      { title: 'Guaranteed Once-Only Delivery (QoS 2)', desc: 'Uses a four-step confirmation handshake so critical fire or machine trip alerts arrive safely once—never dropped and never repeated when signal flickers.', badge: 'QoS 2 Handshake' },
      { title: 'Ultra-Light 2-Byte Packet Overhead', desc: 'Minimal message headers keep cellular SIM data costs low and ensure fast transmission across rural 2G, 4G LTE, and satellite links.', badge: 'Low Bandwidth' },
      { title: 'Instant Offline & Power-Cut Alerts (LWT)', desc: 'Automatically notifies supervisors the moment a remote pump house or gateway loses power or drops offline unexpectedly.', badge: 'LWT Watchdog' },
      { title: 'Mutual TLS Device Certificate Security', desc: 'Verifies each gateway’s unique X.509 security certificate before accepting data—blocking unauthorized or spoofed hardware from connecting.', badge: 'mTLS X.509' }
    ],
    workflow: [
      { step: '01', title: 'Verify Gateway Certificate (mTLS)', desc: 'Checks the field device’s encrypted TLS 1.3 certificate and assigns its company permissions on connection.' },
      { step: '02', title: 'Confirm Delivery with QoS 2 Handshake', desc: 'Completes the four-step QoS 2 acknowledgment so urgent alarms are confirmed once and cleared from the device queue.' },
      { step: '03', title: 'Route Messages to Dashboards & Storage', desc: 'Routes incoming sensor topics simultaneously to live dashboards, alert engines, and time-series storage.' },
      { step: '04', title: 'Monitor Heartbeats & Trigger Offline Alerts', desc: 'Tracks periodic keep-alive pings from every site and fires an offline alert if a gateway stops responding.' }
    ],
    technicalSpecs: [
      { label: 'MQTT Broker Engine', value: 'EMQX Enterprise Distributed Broker Supporting MQTT 5.0 & 3.1.1' },
      { label: 'Delivery Guarantees', value: 'QoS 0 (Fast Telemetry), QoS 1 (At-Least-Once) & QoS 2 (Guaranteed Once-Only)' },
      { label: 'Device Security & ACLs', value: 'TLS 1.3 Encryption, X.509 Client Certificates & Topic-Level Permissions' },
      { label: 'High-Availability Cluster', value: 'Multi-Node Shared-Nothing Cluster with Automatic Session Replication' }
    ]
  },

  'tech-modbus-fieldbus': {
    id: 'tech-modbus-fieldbus',
    name: 'Modbus RTU / TCP Field Bus',
    category: 'EDGE TELEMETRY & PROTOCOLS',
    categorySlug: 'edge-telemetry-protocols',
    navigationOrigin: 'technology',
    badge: 'Industrial Fieldbus',
    tagline: 'Standard RS-485 serial and Ethernet industrial protocol connecting PLCs, digital meters & VFD inverters',
    description: 'The standard industrial protocol linking G-Mark gateways directly to your existing shop-floor machinery. Reads and writes live data across Schneider, Siemens, ABB, and Delta PLCs, digital energy meters, and variable frequency drives (VFDs) without replacing existing hardware.',
    metrics: [
      { label: 'Baud Rates Supported', sub: 'Standard RS-485 serial speeds up to 1,200m', val: '115,200 bps' },
      { label: 'Register Polling Speed', sub: 'Fast multi-register reads per machine scan', val: '< 25ms' },
      { label: 'Checksum Verification', sub: 'CRC-16 check rejects electrical noise errors', val: '100% Guard' },
      { label: 'PLC Compatibility', sub: 'Works with Siemens, Schneider, ABB & Delta', val: 'Universal' }
    ],
    pillars: [
      { title: 'Noise-Resistant RS-485 Wiring (Up to 1,200m)', desc: 'Uses shielded two-wire differential signaling to link up to 32 daisy-chained meters or PLCs across noisy factory floors without signal loss.', badge: 'RS-485 Noise Shield' },
      { title: 'Automatic CRC-16 Error Verification', desc: 'Verifies every incoming packet with a CRC-16 checksum and discards corrupted frames immediately so electrical interference never triggers false alarms.', badge: 'CRC-16 Check' },
      { title: 'Fast Multi-Register Block Reads', desc: 'Reads voltage, current, kWh, RPM, and fault registers in contiguous blocks—cutting bus wait times and doubling polling speed.', badge: 'Block Polling' },
      { title: 'Unified Modbus TCP & Serial RTU Bridge', desc: 'Connects modern Ethernet Modbus TCP controllers and legacy RS-485 serial devices through one unified gateway.', badge: 'TCP/RTU Bridge' }
    ],
    workflow: [
      { step: '01', title: 'Configure Port Speed & Device IDs', desc: 'Sets RS-485 baud rate, parity, and unique slave addresses for each connected PLC, energy meter, or VFD.' },
      { step: '02', title: 'Request Holding & Input Registers', desc: 'Sends clean Modbus read commands (FC03 / FC04) to fetch status coils and contiguous sensor register blocks.' },
      { step: '03', title: 'Verify Checksum & Reject Noise', desc: 'Validates the device’s response with CRC-16 verification—retrying automatically if motor interference corrupts a frame.' },
      { step: '04', title: 'Convert Raw Values to Real Units', desc: 'Scales raw 16-bit and 32-bit integers into readable engineering units like °C, Bar, kWh, and Amps.' }
    ],
    technicalSpecs: [
      { label: 'Supported Protocols', value: 'Modbus RTU (RS-485 / RS-232), Modbus ASCII & Modbus TCP/IP (Ethernet)' },
      { label: 'Read & Write Commands', value: 'FC01 (Coils), FC02 (Discrete Inputs), FC03 (Holding Registers), FC04, FC05, FC06 & FC16' },
      { label: 'Industrial Port Isolation', value: 'Optically Isolated RS-485 Transceivers with 2.5kV Surge & ESD Protection' },
      { label: 'Device Bus Capacity', value: 'Up to 32 Daisy-Chained Devices per RS-485 Port (247 with Repeaters)' }
    ]
  },

  'tech-websocket-engine': {
    id: 'tech-websocket-engine',
    name: 'Real-Time WebSocket Engine',
    category: 'EDGE TELEMETRY & PROTOCOLS',
    categorySlug: 'edge-telemetry-protocols',
    navigationOrigin: 'technology',
    badge: 'Socket Architecture',
    tagline: 'Bidirectional client-server communication engine powering live SCADA mimic animations & collaborative Kanban',
    description: 'High-throughput WebSocket engine. Maintains persistent full-duplex TCP socket connections between web/mobile clients and backend clusters, streaming sub-second telemetry updates, interactive card moves, and live alarms with minimal overhead.',
    metrics: [
      { label: 'Frame Latency', sub: 'Client-to-Client Roundtrip', val: '< 15ms' },
      { label: 'Socket Density', sub: 'Concurrent Connections / Node', val: '50,000+' },
      { label: 'Frame Compression', sub: 'Per-Message Deflate', val: '70% Saved' },
      { label: 'Reconnection Grace', sub: 'Buffered Message Queue', val: '60 Seconds' }
    ],
    pillars: [
      { title: 'Full-Duplex Communication', desc: 'Allows bidirectional data transfer simultaneously without the HTTP request-response round-trip penalty.', badge: 'Full Duplex' },
      { title: 'Per-Message Deflate Compression', desc: 'Compresses payload frames transparently, reducing data consumption on low-bandwidth mobile devices.', badge: 'Frame Deflate' },
      { title: 'Connection Heartbeat Watchdog', desc: 'Exchanges periodic ping/pong frames every 25 seconds to detect half-open sockets and trigger auto-reconnect.', badge: 'Ping/Pong' },
      { title: 'Client Session Multiplexing', desc: 'Multiple application tabs on a single device share a single multiplexed socket connection to conserve memory.', badge: 'Multiplexing' }
    ],
    workflow: [
      { step: '1', title: 'HTTP Upgrade Handshake', desc: 'Browser initiates HTTP GET with `Upgrade: websocket` header; server upgrades connection.' },
      { step: '2', title: 'Binary / JSON Frame Framing', desc: 'Wrap outgoing telemetry and UI state updates in compact WebSocket protocol frames.' },
      { step: '3', title: 'Pub/Sub Channel Distribution', desc: 'Distribute frames across subscribed client sessions according to topic channels.' },
      { step: '4', title: 'Client DOM Render', desc: 'Client application updates live charts and SCADA diagrams without page reloading.' }
    ],
    technicalSpecs: [
      { label: 'Specification', value: 'IETF RFC 6455 & W3C WebSocket API standard' },
      { label: 'Server Adapter', value: 'ws / uWebSockets.js for high-speed C++ socket performance' },
      { label: 'Encoding Formats', value: 'JSON, UTF-8 text strings, binary ArrayBuffers' },
      { label: 'Security Layer', value: 'WSS (WebSocket Secure) with TLS 1.3 encryption and origin header validation' }
    ]
  },

  'tech-aipcu-hardware': {
    id: 'tech-aipcu-hardware',
    name: 'AIPCU Hardware Edge Gateways',
    category: 'EDGE TELEMETRY & PROTOCOLS',
    categorySlug: 'edge-telemetry-protocols',
    navigationOrigin: 'solutions',
    badge: 'Industrial Edge Hardware',
    tagline: 'Rugged ARM Cortex-M4 industrial IoT controller with 2.5kV surge isolation, 4G/2G modem & 18h backup',
    description: 'Purpose-built industrial IoT controller designed and manufactured by G-Mark. Engineered with ruggedized electronics to withstand factory heat, dust, and electrical surges while reading sensors and tripping safety relays in real time.',
    metrics: [
      { label: 'Processor Core', sub: 'Dedicated ARM Cortex-M4 processor with FPU', val: '168 MHz' },
      { label: 'Galvanic Isolation', sub: 'Surge & ground-loop isolation on every port', val: '2.5 kV' },
      { label: 'Operating Temp', sub: 'Rated for uncooled factory & pump rooms', val: '-20° to +70°C' },
      { label: 'Cellular Connectivity', sub: 'Global cellular modem with automatic fallback', val: '4G + 2G' }
    ],
    pillars: [
      { title: '2.5kV Surge & Ground-Loop Protection', desc: 'Optically isolated inputs and outputs shield the controller board from heavy motor voltage spikes and panel ground noise.', badge: '2.5kV Isolated' },
      { title: '24/7 Hardware Watchdog Auto-Recovery', desc: 'An independent supervisor chip monitors processor health around the clock and restarts frozen firmware in under 2 seconds.', badge: 'Auto-Recovery' },
      { title: 'Built-In High-Current Control Relays', desc: 'Includes industrial relays rated at 250VAC / 10A to trip pump contactors, sound hooters, and shut down machines without external relay boards.', badge: '10A Relays' },
      { title: '18-Hour LiFePO4 Blackout Backup Battery', desc: 'Built-in safe lithium-iron-phosphate battery keeps the gateway running for up to 18 hours during grid power cuts so outage alerts always go through.', badge: '18h Backup' }
    ],
    workflow: [
      { step: '01', title: 'Snap onto Standard 35mm DIN Rail', desc: 'Clips straight onto standard 35mm DIN rails inside existing electrical control panels—no custom brackets needed.' },
      { step: '02', title: 'Wire Sensors, Meters & Safety Relays', desc: 'Connects directly to 4–20mA sensors, RS-485 energy meters, limit switches, and emergency shutoff relays.' },
      { step: '03', title: 'Power Up & Auto-Connect to Cloud', desc: 'Accepts wide 9V–36V DC industrial power and connects automatically to G-Mark Cloud via cellular SIM or Ethernet.' },
      { step: '04', title: 'Run Safety Checks & Live Telemetry 24/7', desc: 'Monitors thresholds locally every millisecond while streaming live readings to your dashboard and mobile alerts.' }
    ],
    technicalSpecs: [
      { label: 'Industrial Processor', value: '168 MHz ARM Cortex-M4 with Floating-Point Unit (FPU) & Hardware Watchdog' },
      { label: 'Sensor & Meter Inputs', value: '4× 4–20mA Analog Inputs, 4× Optically Isolated Digital Inputs & RS-485 Modbus Port' },
      { label: 'Control Relay Outputs', value: '4× Heavy-Duty SPDT Relays (250VAC / 10A Rated) + Dedicated Alarm Buzzer Output' },
      { label: 'Rugged Enclosure', value: 'Flame-Retardant IP40 Industrial ABS/Aluminum Case for 35mm DIN-Rail Mounting' }
    ]
  },

  'tech-gps-telemetry': {
    id: 'tech-gps-telemetry',
    name: 'GPS Telemetry & Geo-Fencing',
    category: 'EDGE TELEMETRY & PROTOCOLS',
    categorySlug: 'edge-telemetry-protocols',
    navigationOrigin: 'technology',
    badge: 'Geospatial Engineering',
    tagline: 'High-precision NavIC + GPS positioning, H3 spatial indexing & sub-second geo-fencing alerts',
    description: 'High-precision location and boundary engine powering G-Track field teams and middle-mile delivery fleets. Combines Indian NavIC + GPS satellite positioning with instant custom polygon geo-fences to trigger arrival, departure, and route deviation alerts in under half a second.',
    metrics: [
      { label: 'Point-in-Polygon Speed', sub: 'Instant custom polygon boundary checks', val: '< 2µs' },
      { label: 'Spatial Indexing', sub: 'Fast city & highway spatial clustering', val: 'H3 Grid 9' },
      { label: 'Geofence Breach Notice', sub: 'Real-time zone entry & exit alert dispatch', val: '< 500ms' },
      { label: 'Satellite Support', sub: 'Indian & global multi-satellite accuracy', val: 'NavIC + GPS' }
    ],
    pillars: [
      { title: 'Custom Polygon Geo-Fence Detection', desc: 'Checks in microseconds whether a truck or field rep is inside or outside complex factory gates, delivery hubs, or restricted zones.', badge: 'Ray-Casting' },
      { title: 'Fast Hexagonal Map Indexing (Uber H3)', desc: 'Divides service territories into uniform hexagonal cells so nearby vehicle lookups and regional density heatmaps load instantly.', badge: 'H3 Spatial' },
      { title: 'Live Speed, Heading & Harsh-Braking Alerts', desc: 'Tracks live speed, direction changes, and sudden deceleration to flag overspeeding, sharp turns, or unsafe driving immediately.', badge: 'Vector Analytics' },
      { title: 'Route Distance & Corridor Deviation Checks', desc: 'Uses PostgreSQL PostGIS spatial queries to calculate exact road distances, nearest hub matches, and off-route highway alerts.', badge: 'PostGIS Engine' }
    ],
    workflow: [
      { step: '01', title: 'Capture Multi-Satellite NavIC & GPS Fix', desc: 'Receives sub-meter coordinates, speed, heading, and satellite lock quality from vehicle trackers and mobile apps.' },
      { step: '02', title: 'Filter Nearby Zones via Spatial Index', desc: 'Uses R-Tree and H3 spatial indexes to narrow down candidate customer sites and geo-fences in milliseconds.' },
      { step: '03', title: 'Verify Boundary Entry or Exit', desc: 'Runs exact point-in-polygon checks with anti-jitter buffering so vehicles parked near a gate never trigger false alarms.' },
      { step: '04', title: 'Update Live Map Trail & Dispatch Alerts', desc: 'Draws smooth vehicle trails on the live dispatcher map and sends instant WhatsApp or push alerts on boundary breaches.' }
    ],
    technicalSpecs: [
      { label: 'Spatial Database Engine', value: 'PostgreSQL 16 with PostGIS 3.4 Spatial Extension & Route History' },
      { label: 'Geo-Fence Calculation', value: 'Optimized Point-in-Polygon Engine (< 2µs Check Latency) with Anti-Drift Buffering' },
      { label: 'Coordinate & Map Standards', value: 'WGS 84 (EPSG:4326) GPS/NavIC Coordinates with Metric Distance Projections' },
      { label: 'Fast Spatial Indexing', value: 'GiST R-Tree Indexes + Uber H3 Hexagonal Grid (Resolutions 7–11)' }
    ]
  },

  // =========================================================================
  // TECHNOLOGY — CATEGORY 3: ENTERPRISE LOGIC & GOVERNANCE
  // =========================================================================
  'tech-raci-governance': {
    id: 'tech-raci-governance',
    name: 'RACI Governance & Sprint Engine',
    category: 'ENTERPRISE LOGIC & GOVERNANCE',
    categorySlug: 'enterprise-logic-governance',
    navigationOrigin: 'technology',
    badge: 'Governance Architecture',
    tagline: 'Formal institutional role assignment rules, approval state machines & automated sprint governance',
    description: 'The algorithmic governance layer of SynkroBoard. Enforces mathematical ownership invariants, strict finite state machine (FSM) task transitions, dual-authorization approval sign-offs, and team sprint velocity computations.',
    metrics: [
      { label: 'State Machine Rigor', sub: 'Deterministic Workflow Engine', val: '100% Strict' },
      { label: 'Approval Verification', sub: 'Cryptographic Audit Footprint', val: 'Tamper-Proof' },
      { label: 'Ownership Integrity', sub: 'Strictly One Accountable Owner', val: 'Enforced' },
      { label: 'Sprint Governance', sub: 'Automated Burndown & Velocity', val: 'Algorithmic' }
    ],
    pillars: [
      { title: 'Deterministic Finite State Machine (FSM)', desc: 'Governs task card lifecycles through strictly validated transitions, preventing illegal state jumps.', badge: 'FSM Engine' },
      { title: 'Dual-Key Approval Gates', desc: 'Requires cryptographic sign-off from both Engineering Lead and QA Specialist before marking critical tasks done.', badge: 'Dual Approval' },
      { title: 'Automated Velocity Tracking', desc: 'Calculates rolling 3-sprint average team velocity to prevent over-committing during sprint planning.', badge: 'Velocity Formula' },
      { title: 'Role Invariant Enforcement', desc: 'Rejects task commits where the Accountable role is vacant or shared, maintaining absolute clarity.', badge: 'Role Invariant' }
    ],
    workflow: [
      { step: '1', title: 'Task Definition & RACI Binding', desc: 'Task created; system enforces 1 Accountable and validates assigned Responsible members.' },
      { step: '2', title: 'FSM State Transition', desc: 'Move card; FSM validates transition rules (e.g. Cannot move to QA without passing unit tests).' },
      { step: '3', title: 'Consultation Checkpoint', desc: 'System requires sign-off from designated Consulted expert before unblocking deployment.' },
      { step: '4', title: 'Milestone Closure & Velocity Committal', desc: 'Close sprint milestone and log earned story points into historical velocity table.' }
    ],
    technicalSpecs: [
      { label: 'State Machine Engine', value: 'XState deterministic finite state machine and statecharts' },
      { label: 'Governance Rule Engine', value: 'Custom TypeScript rule evaluator with declarative YAML policies' },
      { label: 'Audit Logging', value: 'Immutable event log recording user ID, old state, new state, and reason' },
      { label: 'Velocity Algorithms', value: 'Story Point Burndown, Cycle Time, Lead Time, Work-in-Progress (WIP) formulas' }
    ]
  },

  'tech-4m-asset-framework': {
    id: 'tech-4m-asset-framework',
    name: '4M Asset Governance Framework',
    category: 'ENTERPRISE LOGIC & GOVERNANCE',
    categorySlug: 'enterprise-logic-governance',
    navigationOrigin: 'technology',
    badge: 'Industrial Framework',
    tagline: 'Man, Machine, Material & Method relational governance engine for Total Productive Maintenance (TPM)',
    description: 'The shop-floor operating model behind G-Mark Maintenance (CMMS). Digitizes the proven Japanese 4M manufacturing standard—connecting technician skills (Man), live machine health (Machine), spare-part stock (Material), and safety checklists (Method) in one workflow.',
    metrics: [
      { label: 'Framework Pillars', sub: 'Man, Machine, Material & Method linked live', val: '4 Pillars' },
      { label: 'TPM Alignment', sub: 'Built for international asset management audits', val: 'ISO 55000' },
      { label: 'OEE Optimization', sub: 'Higher machine uptime & faster repairs', val: '+18% OEE' },
      { label: 'Data Relationship', sub: 'One digital audit trail for every machine', val: 'Unified' }
    ],
    pillars: [
      { title: '1. Man: Technician Skill Matrix & Shift Roster', desc: 'Tracks electrician, fitter, and PLC certifications—assigning repairs only to qualified staff currently on shift.', badge: 'Man (Skills)' },
      { title: '2. Machine: Asset Hierarchy & Live Sensor Health', desc: 'Maps every production line, motor, and pump with live vibration, temperature, and runtime alerts.', badge: 'Machine (Health)' },
      { title: '3. Material: MRO Spare Parts & Reorder Alerts', desc: 'Links critical bearings, belts, and seals directly to machines—reserving stock on breakdown and posting usage straight to your ledger.', badge: 'Material (Spares)' },
      { title: '4. Method: Digital SOPs & LOTO Safety Checks', desc: 'Attaches step-by-step repair checklists, torque specs, and mandatory Lockout/Tagout (LOTO) safety sign-offs to every work order.', badge: 'Method (SOPs)' }
    ],
    workflow: [
      { step: '01', title: 'Link Machines, Skills, Spares & SOPs', desc: 'Connects every machine to its certified technicians, bill of spare parts, and standard repair checklists.' },
      { step: '02', title: 'Detect Fault or Scheduled Service Due', desc: 'Triggers a work order automatically from a sensor alarm, runtime hour counter, or operator breakdown report.' },
      { step: '03', title: 'Assign Technician, Reserve Parts & Load SOP', desc: 'Dispatches the right technician (Man) to the asset (Machine), reserves spares (Material), and opens the safety checklist (Method).' },
      { step: '04', title: 'Verify Repair & Update Uptime Score', desc: 'Logs LOTO sign-off, deducts used spare parts, and updates MTBF and OEE reliability scores automatically.' }
    ],
    technicalSpecs: [
      { label: 'Maintenance Methodology', value: 'Japanese Total Productive Maintenance (TPM) & 4M Governance Model' },
      { label: 'Connected 4M Links', value: 'Live Links Across Technician Skills, Equipment Trees, Spare Parts & Digital SOPs' },
      { label: 'Reliability Metrics', value: 'Automatic OEE, MTBF (Mean Time Between Failures) & MTTR Tracking' },
      { label: 'Safety & Audit Standards', value: 'Aligned with ISO 55000 Asset Management & OSHA LOTO Safety Rules' }
    ]
  },

  'tech-qrcode-otp-dispatch': {
    id: 'tech-qrcode-otp-dispatch',
    name: 'QR Code Scanning & OTP Dispatch',
    category: 'ENTERPRISE LOGIC & GOVERNANCE',
    categorySlug: 'enterprise-logic-governance',
    navigationOrigin: 'technology',
    badge: 'Verification Logic',
    tagline: 'Cryptographic package custody verification, two-party handshake & tamper-proof delivery completion',
    description: 'The core security protocol governing G Mark logistics. Eliminates parcel loss and fraudulent delivery claims through dynamic barcode verification, two-party cryptographic handshakes, and timed one-time password (OTP) buyer verification.',
    metrics: [
      { label: 'Custody Fraud', sub: 'Cryptographic Handshake Guard', val: '0.0%' },
      { label: 'OTP Generation', sub: 'Cryptographically Secure Pseudo-Random', val: '4-Digit TOTP' },
      { label: 'Validation Latency', sub: 'Cloud Verification Speed', val: '< 100ms' },
      { label: 'Audit Trail', sub: 'GPS Timestamped Signatures', val: 'Immutable' }
    ],
    pillars: [
      { title: 'Dynamic QR Package Encryption', desc: 'Package labels encode encrypted tracking IDs, destination pincodes, and checksum tokens preventing label counterfeiting.', badge: 'Dynamic QR' },
      { title: 'Mutual Custody Handshake', desc: 'Requires both transferring courier and receiving node manager to scan mutual barcodes to confirm package transfer.', badge: 'Two-Party Scan' },
      { title: 'Time-Based One-Time Password (TOTP)', desc: 'Generates secure 4-digit verification code delivered directly to recipient smartphone via SMS/WhatsApp.', badge: 'TOTP Code' },
      { title: 'Tamper-Evident Digital Delivery Slip', desc: 'Generates signed electronic proof of delivery (ePOD) with GPS coordinates, recipient name, and timestamp.', badge: 'Signed ePOD' }
    ],
    workflow: [
      { step: '1', title: 'Encrypted Label Generation', desc: 'Generate high-density QR code embedding shipment token and print onto parcel label.' },
      { step: '2', title: 'Hub Custody Handshake', desc: 'Transport driver and hub manager perform mutual scan to record legal change of custody.' },
      { step: '3', title: 'Doorstep OTP Trigger', desc: 'System dispatches 4-digit code to buyer phone when courier arrives within 100m of doorstep.' },
      { step: '4', title: 'Cryptographic Verification', desc: 'Courier enters OTP into app; central server verifies code and marks consignment delivered.' }
    ],
    technicalSpecs: [
      { label: 'QR Symbology', value: 'ISO/IEC 18004 QR Code Model 2 with Error Correction Level H (30% recovery)' },
      { label: 'OTP Algorithm', value: 'RFC 6238 TOTP (Time-Based One-Time Password) with 15-minute validity window' },
      { label: 'Transmission Security', value: 'HTTPS TLS 1.3 encrypted API payloads with SHA-256 HMAC request signing' },
      { label: 'Verification Guard', value: 'Rate-limited to 3 failed attempts before temporary account lockout' }
    ]
  },

  'tech-double-entry-gst': {
    id: 'tech-double-entry-gst',
    name: 'Double-Entry GST & Invoicing Engine',
    category: 'ENTERPRISE LOGIC & GOVERNANCE',
    categorySlug: 'enterprise-logic-governance',
    navigationOrigin: 'technology',
    badge: 'Statutory Engine',
    tagline: 'High-precision dual-entry general ledger rules, automated tax split algorithms & invoice locking',
    description: 'The algorithmic statutory accounting core. Executes mathematical double-entry balance validation, dynamically splits tax into CGST, SGST, and IGST based on place-of-supply rules, and locks generated invoices against retrospective modification.',
    metrics: [
      { label: 'Debit/Credit Balance', sub: 'Mathematical Invariant', val: 'Σ Dr === Σ Cr' },
      { label: 'Tax Calculation', sub: 'CGST, SGST, IGST Rules', val: '100% Compliant' },
      { label: 'Invoice Locking', sub: 'Tamper-Proof Audit Lock', val: 'Immutable' },
      { label: 'Numeric Precision', sub: 'Four-Decimal High Accuracy', val: 'Zero Rounding Err' }
    ],
    pillars: [
      { title: 'Mathematical Balance Invariant', desc: 'Database constraint strictly rejects any transaction where total debits do not equal total credits to the exact penny.', badge: 'Balance Gate' },
      { title: 'State-Aware Tax Computation', desc: 'Analyzes supplier GSTIN state code vs customer shipping state code to apply intra-state or inter-state tax logic.', badge: 'Tax Splitter' },
      { title: 'Statutory Invoice Locking', desc: 'Locks invoice rows and generates sequential statutory voucher numbers that cannot be deleted or re-ordered.', badge: 'Audit Lock' },
      { title: 'Granular General Ledger Posting', desc: 'Simultaneously writes balancing entries to Customer Ledger, Sales Revenue, Output CGST, and Output SGST accounts.', badge: 'Ledger Post' }
    ],
    workflow: [
      { step: '1', title: 'Commercial Line Calculation', desc: 'Calculate line item subtotals, apply approved trade discounts, and determine taxable base.' },
      { step: '2', title: 'Statutory Tax Decomposition', desc: 'Lookup HSN tax rate; split into 50% CGST + 50% SGST (intra-state) or 100% IGST (inter-state).' },
      { step: '3', title: 'Double-Entry Balancing Validation', desc: 'Verify Debit (Debtors) = Credit (Sales + Taxes) equality to 4 decimal places.' },
      { step: '4', title: 'Immutable Committal & QR Generation', desc: 'Commit ledger vouchers and generate government-compliant e-invoice QR code.' }
    ],
    technicalSpecs: [
      { label: 'Mathematical Logic', value: 'High-precision arbitrary-precision arithmetic (decimal.js) avoiding binary float errors' },
      { label: 'Tax Rules', value: 'Indian Central Goods and Services Tax (CGST) Act 2017 & IGST Act' },
      { label: 'Concurrency Isolation', value: 'PostgreSQL SERIALIZABLE / REPEATABLE READ transaction isolation' },
      { label: 'Audit Trail', value: 'System-generated irreversible audit trail tracking user, timestamp, and voucher ID' }
    ]
  },

  'tech-restful-webhooks': {
    id: 'tech-restful-webhooks',
    name: 'RESTful APIs & Webhook Webbus',
    category: 'ENTERPRISE LOGIC & GOVERNANCE',
    categorySlug: 'enterprise-logic-governance',
    navigationOrigin: 'technology',
    badge: 'Integration Architecture',
    tagline: 'Two-way JSON REST APIs, signed event webhooks & 24-hour retry queues for SAP, Tally & ERP sync',
    description: 'Two-way integration bridge connecting G-Mark with SAP, Oracle, Tally, Salesforce, and custom corporate tools. Uses clean JSON REST APIs and signed webhook events with automatic retries so invoice, order, and payment updates stay in sync across every system.',
    metrics: [
      { label: 'API Uptime SLA', sub: 'Reliable API gateway uptime for live sync', val: '99.95%' },
      { label: 'Webhook Delivery', sub: 'Guaranteed webhook delivery with auto-retry', val: '99.99%' },
      { label: 'Response Latency', sub: 'Fast event dispatch the moment records save', val: '< 40ms' },
      { label: 'Payload Security', sub: 'Cryptographic signature on every webhook', val: 'SHA-256' }
    ],
    pillars: [
      { title: 'Clean, Predictable RESTful JSON APIs', desc: 'Standard REST endpoints with clear HTTP status codes, pagination, and JSON payloads—making it straightforward to pull or push invoices, stock, and customer records.', badge: 'REST JSON' },
      { title: 'Instant Event Webhooks (No Polling Delays)', desc: 'Pushes real-time JSON updates to SAP, Tally, or custom apps the exact second an invoice is generated, payment clears, or machine alarm fires.', badge: 'Async Webhooks' },
      { title: 'Tamper-Proof HMAC-SHA256 Signatures', desc: 'Signs every outgoing webhook with a secret HMAC-SHA256 header so your receiving server can verify the message came directly from G-Mark.', badge: 'HMAC Signing' },
      { title: '24-Hour Smart Retry Queue (Up to 8 Attempts)', desc: 'If a partner server is down for maintenance, G-Mark queues the webhook and retries automatically with exponential backoff for up to 24 hours.', badge: 'Auto Retry' }
    ],
    workflow: [
      { step: '01', title: 'Register Partner URL & Event Triggers', desc: 'Configures the destination HTTPS webhook URL, chooses exact events (Invoice Paid, Order Created), and generates a shared signing secret.' },
      { step: '02', title: 'Capture Live ERP or Sensor Event', desc: 'Queues a clean, structured JSON payload in under 40ms whenever a matching business record or machine status updates.' },
      { step: '03', title: 'Sign Payload with HMAC-SHA256', desc: 'Computes a unique cryptographic signature from the payload and secret key and attaches it to the request header.' },
      { step: '04', title: 'Deliver & Confirm HTTP 200 Receipt', desc: 'Posts the signed event to your server, logs the HTTP 200 confirmation, or schedules automatic retries if delivery times out.' }
    ],
    technicalSpecs: [
      { label: 'API Server Engine', value: 'NestJS with High-Speed Fastify HTTP Adapter & OpenAPI / Swagger Docs' },
      { label: 'Persistent Retry Queue', value: 'BullMQ & Redis Job Queue with Up to 8 Exponential Backoff Retries over 24 Hours' },
      { label: 'Webhook Security', value: 'HMAC-SHA256 Payload Signatures + Mandatory HTTPS / TLS 1.3 Encryption' },
      { label: 'Traffic & Rate Protection', value: 'Token-Bucket Rate Limiter per API Key with Instant Burst Headers' }
    ]
  }
};

// Helper to find any module or app across Solutions and Technology
export function getModuleById(id) {
  if (!id) return null;
  const cleanId = String(id).toLowerCase().trim();

  if (cleanId === 'cmms' || cleanId === '4m-smart-cmms-suite') {
    return MODULES_REGISTRY['cmms-suite'];
  }
  if (cleanId === 'machine-health' || cleanId === 'mtbf' || cleanId === 'mttr') {
    return MODULES_REGISTRY['machine-health-mtbf'];
  }
  if (cleanId === 'preventive' || cleanId === 'pm' || cleanId === 'preventive-maintenance') {
    return MODULES_REGISTRY['preventive-maintenance'];
  }
  if (cleanId === 'digital-sops-checklists' || cleanId === 'sops' || cleanId === 'checklists' || cleanId === 'digital-sops') {
    return MODULES_REGISTRY['digital-sops-checklists'];
  }
  if (cleanId === 'spare-parts-inventory' || cleanId === 'spare-parts' || cleanId === 'spares') {
    return MODULES_REGISTRY['spare-parts-inventory'];
  }
  if (cleanId === 'downtime-reduction-engine' || cleanId === 'downtime' || cleanId === 'downtime-reduction') {
    return MODULES_REGISTRY['downtime-reduction-engine'];
  }
  if (cleanId === 'g-nova-iot' || cleanId === 'iot' || cleanId === 'industrial-iot' || cleanId === 'smart-factory-monitoring' || cleanId === 'smart-factory') {
    return MODULES_REGISTRY['g-nova-iot-dashboard'];
  }
  if (cleanId === 'sub-second-telemetry' || cleanId === '50hz' || cleanId === 'sub-second') {
    return MODULES_REGISTRY['sub-second-telemetry'];
  }
  if (cleanId === 'terrace-booster-automation' || cleanId === 'terrace-booster' || cleanId === 'booster') {
    return MODULES_REGISTRY['terrace-booster-automation'];
  }
  if (cleanId === 'stp-water-automation' || cleanId === 'stp' || cleanId === 'stp-automation') {
    return MODULES_REGISTRY['stp-water-automation'];
  }

  // Direct match in registry
  if (MODULES_REGISTRY[cleanId]) {
    return MODULES_REGISTRY[cleanId];
  }

  // Check aliases / normalized key
  const match = Object.values(MODULES_REGISTRY).find(m => {
    return m.id === cleanId ||
      m.id.replace(/-/g, '') === cleanId.replace(/-/g, '') ||
      m.name.toLowerCase() === cleanId ||
      m.name.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanId.replace(/[^a-z0-9]/g, '');
  });

  return match || null;
}

// Get all modules belonging to a specific category slug
export function getModulesByCategory(categorySlug) {
  if (!categorySlug) return [];
  const cleanSlug = String(categorySlug).toLowerCase().trim();
  return Object.values(MODULES_REGISTRY).filter(m => m.categorySlug === cleanSlug);
}

// Get all modules for Solutions
export function getAllSolutionsModules() {
  return Object.values(MODULES_REGISTRY).filter(m => m.navigationOrigin === 'solutions');
}

// Get all modules for Technology
export function getAllTechnologyModules() {
  return Object.values(MODULES_REGISTRY).filter(m => m.navigationOrigin === 'technology');
}
