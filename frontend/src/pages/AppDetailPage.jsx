import React from 'react';
import ShgAppDetailPage from '../components/apps/ShgAppDetailPage';
import TransporterAppDetailPage from '../components/apps/TransporterAppDetailPage';
import ErpAppDetailPage from '../components/apps/ErpAppDetailPage';
import DoubleEntryAccountingPage from '../components/apps/DoubleEntryAccountingPage';
import GstInvoicingPage from '../components/apps/GstInvoicingPage';
import SalesPurchaseOrdersPage from '../components/apps/SalesPurchaseOrdersPage';
import MultiWarehouseInventoryPage from '../components/apps/MultiWarehouseInventoryPage';
import BranchLedgerCashflowPage from '../components/apps/BranchLedgerCashflowPage';
import IotAppDetailPage from '../components/apps/IotAppDetailPage';
import GramUnnatiAppDetailPage from '../components/apps/GramUnnatiAppDetailPage';
import GTrackAppDetailPage from '../components/apps/GTrackAppDetailPage';
import SynkroBoardAppDetailPage from '../components/apps/SynkroBoardAppDetailPage';
import CmmsSuitePage from '../components/apps/CmmsSuitePage';
import MachineHealthPage from '../components/apps/MachineHealthPage';
import PreventiveMaintenancePage from '../components/apps/PreventiveMaintenancePage';
import DigitalSopsChecklistsPage from '../components/apps/DigitalSopsChecklistsPage';
import SparePartsInventoryPage from '../components/apps/SparePartsInventoryPage';
import DowntimeReductionPage from '../components/apps/DowntimeReductionPage';
import SubSecondTelemetryPage from '../components/apps/SubSecondTelemetryPage';
import TerraceBoosterPage from '../components/apps/TerraceBoosterPage';
import StpWaterPage from '../components/apps/StpWaterPage';
import AiVibrationDiagnosticsPage from '../components/apps/AiVibrationDiagnosticsPage';
import QrBarcodeScanPage from '../components/apps/QrBarcodeScanPage';
import ClusterBatchRoutingPage from '../components/apps/ClusterBatchRoutingPage';
import VillageNodeIngestionPage from '../components/apps/VillageNodeIngestionPage';
import DoorstepBuyerOtpPage from '../components/apps/DoorstepBuyerOtpPage';
import LiveGpsTelemetryPage from '../components/apps/LiveGpsTelemetryPage';
import GeoFencedAttendancePage from '../components/apps/GeoFencedAttendancePage';
import BeatRoutePlanningPage from '../components/apps/BeatRoutePlanningPage';
import OnFieldOrderBookingPage from '../components/apps/OnFieldOrderBookingPage';
import ClientVisitVerificationPage from '../components/apps/ClientVisitVerificationPage';
import B2bBulkBuyerPage from '../components/apps/B2bBulkBuyerPage';
import DigitalMandiPricePage from '../components/apps/DigitalMandiPricePage';
import MasterProductCatalogPage from '../components/apps/MasterProductCatalogPage';
import T1DirectPayoutsPage from '../components/apps/T1DirectPayoutsPage';
import InteractiveKanbanSprintsPage from '../components/apps/InteractiveKanbanSprintsPage';
import RaciGovernanceMatrixPage from '../components/apps/RaciGovernanceMatrixPage';
import GanttTimelinesCalendarPage from '../components/apps/GanttTimelinesCalendarPage';
import AbsenceLeaveSchedulingPage from '../components/apps/AbsenceLeaveSchedulingPage';
import RoleBasedDashboardsPage from '../components/apps/RoleBasedDashboardsPage';
import RealTimeWebsocketBusPage from '../components/apps/RealTimeWebsocketBusPage';
import MultiChannelAlertEnginePage from '../components/apps/MultiChannelAlertEnginePage';
import TimescaleDbTimeseriesPage from '../components/apps/TimescaleDbTimeseriesPage';
import DigitalDocumentVaultPage from '../components/apps/DigitalDocumentVaultPage';
import EdgeMicroserviceGatewaysPage from '../components/apps/EdgeMicroserviceGatewaysPage';
import ReactViteArchitecturePage from '../components/apps/ReactViteArchitecturePage';
import RedisEventStreamingPage from '../components/apps/RedisEventStreamingPage';
import PrismaMultiTenancyPage from '../components/apps/PrismaMultiTenancyPage';
import MqttTelemetryBrokerPage from '../components/apps/MqttTelemetryBrokerPage';
import ModbusFieldBusPage from '../components/apps/ModbusFieldBusPage';
import AipcuEdgeGatewaysPage from '../components/apps/AipcuEdgeGatewaysPage';
import GpsTelemetryGeofencingPage from '../components/apps/GpsTelemetryGeofencingPage';
import FourMAssetGovernancePage from '../components/apps/FourMAssetGovernancePage';
import RestApiWebhookWebbusPage from '../components/apps/RestApiWebhookWebbusPage';
import UniversalModuleDetailPage from '../components/apps/UniversalModuleDetailPage';
import { getModuleById } from '../data/modulesRegistry';
import DetailSubNavBar from '../components/DetailSubNavBar';
import {
  ArrowLeft,
  CheckCircle2,
  Layers,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  Wallet
} from 'lucide-react';

export default function AppDetailPage({ app, onBack, onOpenExpertModal, onSelectApp, onNavigate }) {
  const renderDetailContent = () => {
    // ---------------------------------------------------------
    // Core ERP & Finance Sub-Modules
    // ---------------------------------------------------------
    // 1. Double-Entry Accounting
    if (app?.id === 'double-entry-accounting' || app?.id === 'double-entry' || app?.name?.toLowerCase().includes('double-entry')) {
      return (
        <DoubleEntryAccountingPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // 2. GST & E-Way Invoicing
    if (app?.id === 'gst-eway-invoicing' || app?.id === 'gst-invoicing' || app?.name?.toLowerCase().includes('gst')) {
      return (
        <GstInvoicingPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // 3. Sales & Purchase Orders
    if (app?.id === 'sales-purchase-orders' || app?.name?.toLowerCase().includes('purchase orders') || app?.name?.toLowerCase().includes('sales & purchase')) {
      return (
        <SalesPurchaseOrdersPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // 4. Multi-Warehouse Inventory
    if (app?.id === 'multi-warehouse-inventory' || app?.name?.toLowerCase().includes('multi-warehouse') || app?.name?.toLowerCase().includes('warehouse inventory')) {
      return (
        <MultiWarehouseInventoryPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // 5. Branch Ledger & Cashflow
    if (app?.id === 'branch-ledger-cashflow' || app?.name?.toLowerCase().includes('branch ledger') || app?.name?.toLowerCase().includes('cashflow')) {
      return (
        <BranchLedgerCashflowPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // 6. Enterprise ERP Core / ERP Overview
    if (app?.id === 'erp-core' || app?.id === 'erp' || app?.name?.toLowerCase().includes('enterprise erp core') || app?.name?.toLowerCase().includes('erp')) {
      return (
        <ErpAppDetailPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Client Visit Verification is selected, render dedicated ClientVisitVerificationPage
    if (
      app?.id === 'client-visit-verification' ||
      app?.name?.toLowerCase().includes('client visit') ||
      app?.name?.toLowerCase().includes('visit verification')
    ) {
      return (
        <ClientVisitVerificationPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If On-Field Digital Order Booking is selected, render dedicated OnFieldOrderBookingPage
    if (
      app?.id === 'on-field-order-booking' ||
      app?.name?.toLowerCase().includes('order booking') ||
      app?.name?.toLowerCase().includes('on-field')
    ) {
      return (
        <OnFieldOrderBookingPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Beat & Route Planning is selected, render dedicated BeatRoutePlanningPage
    if (
      app?.id === 'beat-route-planning' ||
      app?.id === 'dynamic-beat-planning' ||
      app?.name?.toLowerCase().includes('beat & route') ||
      app?.name?.toLowerCase().includes('beat planning')
    ) {
      return (
        <BeatRoutePlanningPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Geo-Fenced Mobile Attendance is selected, render dedicated GeoFencedAttendancePage
    if (
      app?.id === 'geofenced-mobile-attendance' ||
      app?.id === 'geo-punch-attendance' ||
      app?.name?.toLowerCase().includes('geo-fenced') ||
      app?.name?.toLowerCase().includes('mobile attendance')
    ) {
      return (
        <GeoFencedAttendancePage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Live GPS Telemetry & Trails is selected, render dedicated LiveGpsTelemetryPage
    if (
      app?.id === 'live-gps-telemetry-trails' ||
      app?.id === 'live-gps-trails' ||
      app?.id === 'gps-telemetry-trails' ||
      app?.name?.toLowerCase().includes('live gps') ||
      app?.name?.toLowerCase().includes('telemetry & trails')
    ) {
      return (
        <LiveGpsTelemetryPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If G-Track is selected, render full G Mark Tracking & Field Force Management page
    if (app?.id === 'g-track' || app?.id === 'gtrack' || app?.id === 'tracking' || app?.name?.toLowerCase().includes('track')) {
      return (
        <GTrackAppDetailPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If T+1 Direct Bank Payouts is selected, render dedicated T1DirectPayoutsPage
    if (
      app?.id === 't1-direct-bank-payouts' ||
      app?.name?.toLowerCase().includes('bank payout') ||
      app?.name?.toLowerCase().includes('t+1')
    ) {
      return (
        <T1DirectPayoutsPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Master Product Catalog is selected, render dedicated MasterProductCatalogPage
    if (
      app?.id === 'master-product-catalog' ||
      app?.name?.toLowerCase().includes('master product') ||
      app?.name?.toLowerCase().includes('product catalog')
    ) {
      return (
        <MasterProductCatalogPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Digital Mandi Price Discovery is selected, render dedicated DigitalMandiPricePage
    if (
      app?.id === 'digital-mandi-price-discovery' ||
      app?.name?.toLowerCase().includes('mandi price') ||
      app?.name?.toLowerCase().includes('price discovery')
    ) {
      return (
        <DigitalMandiPricePage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If B2B Bulk Buyer Platform is selected, render dedicated B2bBulkBuyerPage
    if (
      app?.id === 'b2b-bulk-buyer-platform' ||
      app?.name?.toLowerCase().includes('bulk buyer')
    ) {
      return (
        <B2bBulkBuyerPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If GramUnnati is selected, render full GramUnnati Agri-Commerce & Rural Marketplace page
    if (app?.id === 'gram-unnati' || app?.id === 'gramunnati' || app?.name?.toLowerCase().includes('gram') || app?.name?.toLowerCase().includes('unnati')) {
      return (
        <GramUnnatiAppDetailPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If G-Nova IoT is selected, render full IoT & 4M ERP System page
    if (app?.id === 'g-nova-iot' || app?.id === 'iot' || app?.id === 'smart-factory-monitoring' || app?.id === 'smart-factory' || app?.name?.toLowerCase().includes('iot') || app?.name?.toLowerCase().includes('g-nova') || app?.name?.toLowerCase().includes('smart factory')) {
      return (
        <IotAppDetailPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Transporter App is selected, render full 2-phase middle-mile transporter workflow page
    if (app?.id === 'transporter-app' || (app?.name?.toLowerCase().includes('transporter') && !app?.id?.includes('shg'))) {
      return (
        <TransporterAppDetailPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If SHG App is selected, render full 2-phase workflow details page
    if (app?.id === 'shg-app' || app?.id === 'shg-transporter' || app?.name?.toLowerCase().includes('shg')) {
      return (
        <ShgAppDetailPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Absence & Leave Scheduling Sync is selected, render dedicated AbsenceLeaveSchedulingPage
    if (
      app?.id === 'absence-leave-scheduling' ||
      app?.name?.toLowerCase().includes('absence') ||
      app?.name?.toLowerCase().includes('leave scheduling')
    ) {
      return (
        <AbsenceLeaveSchedulingPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Role-Based Dashboards is selected, render dedicated RoleBasedDashboardsPage
    if (
      app?.id === 'role-based-dashboards' ||
      app?.name?.toLowerCase().includes('role-based dashboard') ||
      app?.name?.toLowerCase().includes('role-based')
    ) {
      return (
        <RoleBasedDashboardsPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Gantt Timelines & Calendar is selected, render dedicated GanttTimelinesCalendarPage
    if (
      app?.id === 'gantt-timelines-calendar' ||
      app?.name?.toLowerCase().includes('gantt') ||
      app?.name?.toLowerCase().includes('timelines & calendar')
    ) {
      return (
        <GanttTimelinesCalendarPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If RACI Governance Matrix is selected, render dedicated RaciGovernanceMatrixPage
    if (
      app?.id === 'raci-governance-matrix' ||
      app?.name?.toLowerCase().includes('raci') ||
      app?.name?.toLowerCase().includes('role & approval matrix')
    ) {
      return (
        <RaciGovernanceMatrixPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Interactive Kanban & Sprints is selected, render dedicated InteractiveKanbanSprintsPage
    if (
      app?.id === 'interactive-kanban-sprints' ||
      app?.name?.toLowerCase().includes('kanban') ||
      app?.name?.toLowerCase().includes('sprint')
    ) {
      return (
        <InteractiveKanbanSprintsPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If SynkroBoard / Task Management is selected, render full SynkroBoard enterprise ecosystem page
    if (app?.id === 'task-management' || app?.id === 'synkroboard' || app?.id === 'synkro' || app?.name?.toLowerCase().includes('task') || app?.name?.toLowerCase().includes('synkro')) {
      return (
        <SynkroBoardAppDetailPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If 4M Smart CMMS Suite is selected, render full 4M Smart CMMS Suite page
    if (app?.id === 'cmms-suite' || app?.id === 'cmms' || app?.name?.toLowerCase().includes('cmms') || app?.name?.toLowerCase().includes('4m smart')) {
      return (
        <CmmsSuitePage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Machine Health & MTBF/MTTR is selected, render full MachineHealthPage
    if (app?.id === 'machine-health-mtbf' || app?.id === 'machine-health' || app?.name?.toLowerCase().includes('machine health') || app?.name?.toLowerCase().includes('mtbf') || app?.name?.toLowerCase().includes('mttr')) {
      return (
        <MachineHealthPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Preventive Maintenance is selected, render full PreventiveMaintenancePage
    if (app?.id === 'preventive-maintenance' || app?.id === 'pm' || app?.name?.toLowerCase().includes('preventive')) {
      return (
        <PreventiveMaintenancePage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Digital SOPs & Checklists is selected, render full DigitalSopsChecklistsPage
    if (app?.id === 'digital-sops-checklists' || app?.id === 'sops' || app?.name?.toLowerCase().includes('sop') || app?.name?.toLowerCase().includes('checklist')) {
      return (
        <DigitalSopsChecklistsPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Spare Parts & Inventory is selected, render full SparePartsInventoryPage
    if (app?.id === 'spare-parts-inventory' || app?.id === 'spare-parts' || app?.name?.toLowerCase().includes('spare') || app?.name?.toLowerCase().includes('parts')) {
      return (
        <SparePartsInventoryPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Downtime Reduction Engine is selected, render full DowntimeReductionPage
    if (app?.id === 'downtime-reduction-engine' || app?.id === 'downtime' || app?.name?.toLowerCase().includes('downtime') || app?.name?.toLowerCase().includes('reduction engine')) {
      return (
        <DowntimeReductionPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Sub-Second 50Hz Telemetry is selected, render full SubSecondTelemetryPage
    if (app?.id === 'sub-second-telemetry' || app?.id === '50hz' || app?.id === 'sub-second' || app?.name?.toLowerCase().includes('50hz') || (app?.name?.toLowerCase().includes('sub-second') && app?.name?.toLowerCase().includes('telemetry')) || app?.name?.toLowerCase().includes('50hz sensor monitoring')) {
      return (
        <SubSecondTelemetryPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Terrace Booster Automation is selected, render full TerraceBoosterPage
    if (app?.id === 'terrace-booster-automation' || app?.id === 'terrace-booster' || app?.id === 'booster' || app?.name?.toLowerCase().includes('terrace booster') || app?.name?.toLowerCase().includes('booster automation')) {
      return (
        <TerraceBoosterPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If STP & Water Automation is selected, render full StpWaterPage
    if (app?.id === 'stp-water-automation' || app?.id === 'stp' || app?.id === 'stp-automation' || app?.name?.toLowerCase().includes('stp') || (app?.name?.toLowerCase().includes('water') && app?.name?.toLowerCase().includes('automation'))) {
      return (
        <StpWaterPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If AI Vibration Diagnostics is selected, render full AiVibrationDiagnosticsPage
    if (app?.id === 'ai-vibration-diagnostics' || app?.id === 'vibration' || app?.id === 'vibration-diagnostics' || app?.name?.toLowerCase().includes('vibration')) {
      return (
        <AiVibrationDiagnosticsPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If QR & Barcode Scan Ingest is selected, render full QrBarcodeScanPage
    if (app?.id === 'qr-barcode-scan-ingest' || app?.id === 'qr-barcode' || (app?.name?.toLowerCase().includes('qr') && app?.name?.toLowerCase().includes('scan')) || (app?.name?.toLowerCase().includes('barcode') && app?.name?.toLowerCase().includes('scan'))) {
      return (
        <QrBarcodeScanPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Cluster Batch Routing is selected, render full ClusterBatchRoutingPage
    if (app?.id === 'cluster-batch-routing' || app?.id === 'cluster-routing' || app?.id === 'batch-routing' || (app?.name?.toLowerCase().includes('cluster') && app?.name?.toLowerCase().includes('routing')) || (app?.name?.toLowerCase().includes('batch') && app?.name?.toLowerCase().includes('routing'))) {
      return (
        <ClusterBatchRoutingPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Village Node Ingestion is selected, render full VillageNodeIngestionPage
    if (app?.id === 'village-node-ingestion' || app?.id === 'village-node' || (app?.name?.toLowerCase().includes('village') && app?.name?.toLowerCase().includes('node')) || (app?.name?.toLowerCase().includes('village') && app?.name?.toLowerCase().includes('ingestion'))) {
      return (
        <VillageNodeIngestionPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Doorstep Buyer OTP Handover is selected, render full DoorstepBuyerOtpPage
    if (app?.id === 'doorstep-buyer-otp-handover' || app?.id === 'doorstep-otp' || app?.id === 'buyer-otp' || (app?.name?.toLowerCase().includes('doorstep') && app?.name?.toLowerCase().includes('otp')) || (app?.name?.toLowerCase().includes('buyer') && app?.name?.toLowerCase().includes('otp')) || (app?.name?.toLowerCase().includes('otp') && app?.name?.toLowerCase().includes('handover'))) {
      return (
        <DoorstepBuyerOtpPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Real-Time WebSocket Bus is selected, render dedicated RealTimeWebsocketBusPage
    if (
      app?.id === 'real-time-websocket-bus' ||
      app?.name?.toLowerCase().includes('websocket') ||
      app?.name?.toLowerCase().includes('real-time live data sync')
    ) {
      return (
        <RealTimeWebsocketBusPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Multi-Channel Alert Engine is selected, render dedicated MultiChannelAlertEnginePage
    if (
      app?.id === 'multichannel-alert-engine' ||
      app?.name?.toLowerCase().includes('multi-channel alert') ||
      app?.name?.toLowerCase().includes('alert engine')
    ) {
      return (
        <MultiChannelAlertEnginePage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If TimescaleDB Timeseries is selected, render dedicated TimescaleDbTimeseriesPage
    if (
      app?.id === 'timescaledb-timeseries' ||
      app?.name?.toLowerCase().includes('timescaledb') ||
      app?.name?.toLowerCase().includes('high-speed historical logs')
    ) {
      return (
        <TimescaleDbTimeseriesPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Digital Document Vault is selected, render dedicated DigitalDocumentVaultPage
    if (
      app?.id === 'digital-document-vault' ||
      app?.name?.toLowerCase().includes('document vault')
    ) {
      return (
        <DigitalDocumentVaultPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Edge Microservice Gateways is selected, render dedicated EdgeMicroserviceGatewaysPage
    if (
      app?.id === 'edge-microservice-gateways' ||
      app?.name?.toLowerCase().includes('edge microservice') ||
      app?.name?.toLowerCase().includes('cloud & edge gateways')
    ) {
      return (
        <EdgeMicroserviceGatewaysPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If React 18 & Vite Architecture is selected, render dedicated ReactViteArchitecturePage
    if (
      app?.id === 'tech-react-vite' ||
      app?.name?.toLowerCase().includes('react 18 & vite') ||
      app?.name?.toLowerCase().includes('modern fast web interface')
    ) {
      return (
        <ReactViteArchitecturePage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Redis Event Streaming & Cache is selected, render dedicated RedisEventStreamingPage
    if (
      app?.id === 'tech-redis-streaming' ||
      app?.name?.toLowerCase().includes('redis event') ||
      app?.name?.toLowerCase().includes('high-speed live cache')
    ) {
      return (
        <RedisEventStreamingPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Prisma ORM & Multi-Tenancy is selected, render dedicated PrismaMultiTenancyPage
    if (
      app?.id === 'tech-prisma-multitenancy' ||
      app?.name?.toLowerCase().includes('prisma orm') ||
      app?.name?.toLowerCase().includes('isolated multi-company data security')
    ) {
      return (
        <PrismaMultiTenancyPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If MQTT Telemetry Broker (QoS 2) is selected, render dedicated MqttTelemetryBrokerPage
    if (
      app?.id === 'tech-mqtt-broker' ||
      app?.name?.toLowerCase().includes('mqtt telemetry') ||
      app?.name?.toLowerCase().includes('mqtt')
    ) {
      return (
        <MqttTelemetryBrokerPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If Modbus RTU / TCP Field Bus is selected, render dedicated ModbusFieldBusPage
    if (
      app?.id === 'tech-modbus-fieldbus' ||
      app?.name?.toLowerCase().includes('modbus')
    ) {
      return (
        <ModbusFieldBusPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If AIPCU Hardware Edge Gateways is selected, render dedicated AipcuEdgeGatewaysPage
    if (
      app?.id === 'tech-aipcu-hardware' ||
      app?.name?.toLowerCase().includes('aipcu')
    ) {
      return (
        <AipcuEdgeGatewaysPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If GPS Telemetry & Geo-Fencing is selected, render dedicated GpsTelemetryGeofencingPage
    if (
      app?.id === 'tech-gps-telemetry' ||
      app?.name?.toLowerCase().includes('gps telemetry') ||
      app?.name?.toLowerCase().includes('geo-fencing')
    ) {
      return (
        <GpsTelemetryGeofencingPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If 4M Asset Governance Framework is selected, render dedicated FourMAssetGovernancePage
    if (
      app?.id === 'tech-4m-asset-framework' ||
      app?.name?.toLowerCase().includes('4m asset governance')
    ) {
      return (
        <FourMAssetGovernancePage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // If RESTful APIs & Webhook Webbus is selected, render dedicated RestApiWebhookWebbusPage
    if (
      app?.id === 'tech-restful-webhooks' ||
      app?.name?.toLowerCase().includes('webhook webbus') ||
      app?.name?.toLowerCase().includes('restful apis & webhook')
    ) {
      return (
        <RestApiWebhookWebbusPage
          app={app}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    // Check if the requested app is any registered module in MODULES_REGISTRY
    const registeredModule = getModuleById(app?.id) || getModuleById(app?.name);
    if (registeredModule) {
      return (
        <UniversalModuleDetailPage
          module={registeredModule}
          onBack={onBack}
          onOpenExpertModal={onOpenExpertModal}
          onSelectApp={onSelectApp}
        />
      );
    }

    const FallbackIcon = app?.fallbackIcon || Layers;

    return (
      <div style={{ backgroundColor: '#F8FAFC', minHeight: '100vh', overflowX: 'clip', fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>

        {/* 1. HERO SECTION (HIGH-END MINIMALIST SAAS ATMOSPHERE) */}
        <section
          style={{
            backgroundColor: '#FFFFFF',
            textAlign: 'center',
            paddingTop: 'clamp(1.5rem, 3vw, 2.5rem)',
            paddingBottom: 'clamp(2.5rem, 4vw, 4rem)',
            paddingLeft: '1.5rem',
            paddingRight: '1.5rem',
            position: 'relative',
            overflow: 'hidden',
            borderBottom: '1px solid #F1F5F9'
          }}
        >
          {/* Ambient top radial gradient glow */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[360px] bg-gradient-to-b from-red-100/40 via-rose-50/20 to-transparent rounded-full blur-3xl pointer-events-none -z-0"
            aria-hidden="true"
          />

          {/* Subtle top subtle grid background */}
          <div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(to right, #f1f5f9 1px, transparent 1px), linear-gradient(to bottom, #f1f5f9 1px, transparent 1px)',
              backgroundSize: '4rem 4rem'
            }}
          />

          <div style={{ maxWidth: '880px', margin: '0 auto', position: 'relative', zIndex: 10 }}>


            {/* Headline matching homepage design language */}
            <h1
              className="text-balance text-slate-900 font-extrabold tracking-tight"
              style={{
                fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(2rem, 4.5vw, 3.87rem)',
                lineHeight: '1.15',
                letterSpacing: '-0.025em',
                paddingTop: '0.25rem',
                paddingBottom: '0.75rem',
                display: 'inline-block',
                position: 'relative',
                zIndex: 1
              }}
            >
              <span>{app?.name || 'Application'} </span>
              <br className="hidden sm:inline" />
              <span>Platform </span>
              <span className="text-[#FC787D]">
                Overview
              </span>
            </h1>

            <p
              className="text-balance text-slate-600 font-normal"
              style={{
                fontSize: 'clamp(0.95rem, 1.6vw, 1.125rem)',
                lineHeight: '1.65',
                maxWidth: '760px',
                margin: '1.25rem auto 2rem',
                position: 'relative',
                zIndex: 1
              }}
            >
              {app?.description || app?.tagline || 'Next-generation industrial software suite designed for modern enterprises.'}
            </p>

            {/* Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', marginBottom: '1.5rem', position: 'relative', zIndex: 1, flexWrap: 'wrap' }}>
              <button
                onClick={onOpenExpertModal}
                style={{
                  padding: '0.65rem 1.4rem',
                  borderRadius: '6px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  backgroundColor: '#FC787D',
                  color: '#FFFFFF',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: '0 2px 10px rgba(252, 120, 125, 0.25)'
                }}
                className="hover:bg-[#E86368] active:scale-[0.98] transition-all"
              >
                <span>Request {app?.name || 'Platform'} Demo</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

        </section>

        {/* 2. CAPABILITIES & FEATURES */}
        <section
          style={{
            backgroundColor: '#F8FAFC',
            borderBottom: '1px solid #E2E8F0',
            padding: '3rem 0 4.5rem'
          }}
        >
          <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

            <div style={{ marginBottom: '2rem' }}>
              <span style={{ fontSize: '0.75rem', color: '#FC787D', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                CAPABILITIES & ARCHITECTURE
              </span>
              <h2 style={{
                fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(1.35rem, 3.5vw, 2.16rem)',
                fontWeight: 700,
                color: '#0F172A',
                letterSpacing: '-0.02em',
                display: 'block',
                marginTop: '4px',
                position: 'relative'
              }}>
                Core Features & Technical Scope
                <span style={{
                  display: 'block',
                  height: '3px',
                  backgroundColor: '#FC787D',
                  borderRadius: '2px',
                  width: '60px',
                  marginTop: '8px'
                }} />
              </h2>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '1.25rem'
              }}
            >
              {(app?.features || [
                'High-speed real-time telemetry ingestion',
                'Enterprise-grade security and role-based access',
                'Full cloud synchronization and backup',
                'Modular API integration endpoints'
              ]).map((feat, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)'
                  }}
                >
                  <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: '#FFF1F2', color: '#FC787D', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '0.98rem', fontWeight: '600', color: '#0F172A', margin: 0, marginBottom: '4px' }}>
                      {feat}
                    </h3>
                    <p style={{ fontSize: '0.82rem', color: '#64748B', margin: 0, fontWeight: '400', lineHeight: '1.5' }}>
                      Production-tested feature delivering enterprise reliability and compliance.
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

      </div>
    );
  };

  return (
    <div className="app-detail-root-container min-h-screen bg-white overflow-x-clip" style={{ minHeight: '100vh', backgroundColor: '#FFFFFF', paddingTop: '64px', overflowX: 'clip' }}>
      <DetailSubNavBar app={app} onBack={onBack} onNavigate={onNavigate} onSelectApp={onSelectApp} />
      {renderDetailContent()}
    </div>
  );
}
