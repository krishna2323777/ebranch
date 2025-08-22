import React, { useEffect, useState, Component } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, DownloadIcon, CodeIcon, CopyIcon, ZoomInIcon, ZoomOutIcon, MaximizeIcon, MinimizeIcon, InfoIcon, CheckIcon, XIcon } from 'lucide-react';
// Import all abstract visuals
import { ContextualArchiveOverview } from './ContextualArchiveOverview';
import { DocumentRelationshipMap } from './DocumentRelationshipMap';
import { MobileArchiveExperience } from './MobileArchiveExperience';
import { DocumentTimelineView } from './DocumentTimelineView';
import { SearchFilterAbstract } from './SearchFilterAbstract';
import { AIDocumentAssistant } from './AIDocumentAssistant';
import { DocumentContextZoom } from './DocumentContextZoom';
import { ComplianceTrackingAbstract } from './ComplianceTrackingAbstract';
import { MultiDeviceSynchronization } from './MultiDeviceSynchronization';
import { SecureDocumentStorage } from './SecureDocumentStorage';
// Import new abstract visuals
import { IntelligentInboxOverview } from './IntelligentInboxOverview';
import { WorkflowAutomationOverview } from './WorkflowAutomationOverview';
import { AIAgentOverview } from './AIAgentOverview';
import { TaxComplianceOverview } from './TaxComplianceOverview';
import { CorporateManagementOverview } from './CorporateManagementOverview';
import { DocumentUploadVisual } from './DocumentUploadVisual';
import { DocumentSearchVisual } from './DocumentSearchVisual';
import { DocumentProcessingVisual } from './DocumentProcessingVisual';
import { OnboardingWorkflowVisual } from './OnboardingWorkflowVisual';
import { DocumentAnalysisVisual } from './DocumentAnalysisVisual';
import { DeadlineCalendarVisual } from './DeadlineCalendarVisual';
import { EntityComparisonVisual } from './EntityComparisonVisual';
// Import additional Intelligent Inbox visuals
import { StackedChannelsVisual } from './StackedChannelsVisual';
import { PriorityRoutingVisual } from './PriorityRoutingVisual';
import { MultiEntityInboxVisual } from './MultiEntityInboxVisual';
import { MobileNotificationsVisual } from './MobileNotificationsVisual';
import { AICategorization } from './AICategorization';
import { CollaborativeInboxVisual } from './CollaborativeInboxVisual';
import { RegulatoryFilteringVisual } from './RegulatoryFilteringVisual';
import { TaxCorrespondenceStackedChannels } from './TaxCorrespondenceStackedChannels';
// Import additional Workflow Automation visuals
import { EntityFormationVisual } from './EntityFormationVisual';
import { TaxFilingWorkflowVisual } from './TaxFilingWorkflowVisual';
// Import additional Corporate Management visuals
import { DirectorManagementVisual } from './DirectorManagementVisual';
import { CorporateComplianceVisual } from './CorporateComplianceVisual';
import { GlobalEntityVisual } from './GlobalEntityVisual';
import { UBORegistryVisual } from './UBORegistryVisual';
import { KYCVerificationVisual } from './KYCVerificationVisual';
import { MobileCorporateVisual } from './MobileCorporateVisual';
import { EntityHealthMonitoringVisual } from './EntityHealthMonitoringVisual';
// Import blog abstract visuals
import { BackOfficeTransformationVisual } from './BackOfficeTransformationVisual';
import { WorkflowAutomationComparisonVisual } from './WorkflowAutomationComparisonVisual';
import { GrowthScalingVisual } from './GrowthScalingVisual';
export function AbstractVisualLibrary() {
  const [currentVisualIndex, setCurrentVisualIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeCategory, setActiveCategory] = useState('contextual-archive');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalZoom, setModalZoom] = useState(1);
  // Close modal when escape key is pressed
  useEffect(() => {
    const handleEsc = event => {
      if (event.keyCode === 27) {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);
  // Visual component categories
  const categories = [{
    id: 'contextual-archive',
    name: 'Contextual Archive',
    description: 'Abstract visualizations of the Contextual Archive feature'
  }, {
    id: 'intelligent-inbox',
    name: 'Intelligent Inbox',
    description: 'Abstract visualizations of the Intelligent Inbox feature'
  }, {
    id: 'workflow-automation',
    name: 'Workflow Automation',
    description: 'Abstract visualizations of the Workflow Automation feature'
  }, {
    id: 'ai-agent',
    name: 'AI Corporate Agent',
    description: 'Abstract visualizations of the AI Corporate Agent feature'
  }, {
    id: 'tax-compliance',
    name: 'Tax & Compliance',
    description: 'Abstract visualizations of the Tax & Compliance feature'
  }, {
    id: 'corporate-management',
    name: 'Corporate Management',
    description: 'Abstract visualizations of the Corporate Management feature'
  }, {
    id: 'automation-consulting',
    name: 'Automation Consulting',
    description: 'Abstract visualizations of automation consulting concepts'
  }];
  // Visual component library
  const categoryVisuals = {
    'contextual-archive': [{
      id: 'contextual-archive-overview',
      name: 'Contextual Archive Overview',
      description: 'Abstract visualization of the Contextual Archive dashboard showing document organization and relationship clusters.',
      component: ContextualArchiveOverview,
      tags: ['Dashboard', 'Overview', 'Document Clusters'],
      marketingUse: 'Brochures, Website, Presentations',
      dimensions: '1200x800'
    }, {
      id: 'document-relationship-map',
      name: 'Document Relationship Map',
      description: 'Abstract visualization showing how documents are contextually linked and related in the archive system.',
      component: DocumentRelationshipMap,
      tags: ['Document Relationships', 'Network', 'Context'],
      marketingUse: 'Feature Highlights, Presentations',
      dimensions: '1200x800'
    }, {
      id: 'mobile-archive-experience',
      name: 'Mobile Archive Experience',
      description: 'Abstract representation of the mobile experience for accessing the Contextual Archive on the go.',
      component: MobileArchiveExperience,
      tags: ['Mobile', 'On-the-go', 'Access'],
      marketingUse: 'Mobile Features, App Store',
      dimensions: '800x1200'
    }, {
      id: 'document-timeline-view',
      name: 'Document Timeline View',
      description: 'Abstract visualization of the document timeline feature showing chronological organization of business documents.',
      component: DocumentTimelineView,
      tags: ['Timeline', 'Chronological', 'History'],
      marketingUse: 'Feature Highlights, Case Studies',
      dimensions: '1600x900'
    }, {
      id: 'search-filter-abstract',
      name: 'Search & Filter Abstract',
      description: 'Abstract representation of the powerful search and filtering capabilities in the Contextual Archive.',
      component: SearchFilterAbstract,
      tags: ['Search', 'Filter', 'Discovery'],
      marketingUse: 'Feature Highlights, Website',
      dimensions: '1200x800'
    }, {
      id: 'ai-document-assistant',
      name: 'AI Document Assistant',
      description: 'Abstract visualization of the AI-powered document assistant helping users navigate the archive.',
      component: AIDocumentAssistant,
      tags: ['AI', 'Assistant', 'Help'],
      marketingUse: 'AI Features, Product Demos',
      dimensions: '1200x800'
    }, {
      id: 'document-context-zoom',
      name: 'Document Context Zoom',
      description: 'Zoomed-in abstract visualization of document context connections and metadata relationships.',
      component: DocumentContextZoom,
      tags: ['Zoom', 'Context', 'Metadata'],
      marketingUse: 'Technical Documentation, Feature Details',
      dimensions: '1200x800'
    }, {
      id: 'compliance-tracking-abstract',
      name: 'Compliance Tracking Abstract',
      description: 'Abstract representation of how the Contextual Archive tracks document compliance and regulatory requirements.',
      component: ComplianceTrackingAbstract,
      tags: ['Compliance', 'Tracking', 'Regulatory'],
      marketingUse: 'Compliance Features, Regulatory Marketing',
      dimensions: '1200x800'
    }, {
      id: 'multi-device-synchronization',
      name: 'Multi-Device Synchronization',
      description: 'Abstract visualization showing seamless synchronization of the Contextual Archive across multiple devices.',
      component: MultiDeviceSynchronization,
      tags: ['Multi-Device', 'Synchronization', 'Seamless'],
      marketingUse: 'Cross-Platform Features, Mobility Marketing',
      dimensions: '1600x900'
    }, {
      id: 'secure-document-storage',
      name: 'Secure Document Storage',
      description: 'Abstract representation of the secure document storage and encryption features in the Contextual Archive.',
      component: SecureDocumentStorage,
      tags: ['Security', 'Encryption', 'Storage'],
      marketingUse: 'Security Features, Trust Building',
      dimensions: '1200x800'
    }, {
      id: 'document-search-visual',
      name: 'Document Search Experience',
      description: 'Abstract visualization of the document search interface showing search results and filtering options.',
      component: DocumentSearchVisual,
      tags: ['Search', 'Filtering', 'Results'],
      marketingUse: 'Feature Highlights, User Guides, Blog Posts',
      dimensions: '1200x800'
    }],
    'intelligent-inbox': [{
      id: 'intelligent-inbox-overview',
      name: 'Intelligent Inbox Overview',
      description: 'Abstract visualization of the Intelligent Inbox showing stacked channels organized by business context.',
      component: IntelligentInboxOverview,
      tags: ['Inbox', 'Stacked Channels', 'Organization'],
      marketingUse: 'Feature Highlights, Product Demos',
      dimensions: '1200x800'
    }, {
      id: 'tax-correspondence-stacked-channels',
      name: 'Tax Correspondence Stacked Channels',
      description: 'Animated visualization showing how tax correspondence is automatically categorized and connected to related documents in contextual stacks.',
      component: TaxCorrespondenceStackedChannels,
      tags: ['Tax', 'Correspondence', 'Stacked Channels', 'Automation'],
      marketingUse: 'Social Media, Feature Highlights, Client Education',
      dimensions: '1200x800'
    }, {
      id: 'document-upload-visual',
      name: 'Document Upload Portal',
      description: 'Abstract visualization of the document upload portal for KYC verification and compliance requirements.',
      component: DocumentUploadVisual,
      tags: ['Document Upload', 'KYC', 'Verification'],
      marketingUse: 'Feature Highlights, User Guides',
      dimensions: '1200x800'
    }, {
      id: 'document-processing-visual',
      name: 'Document Processing Workflow',
      description: 'Abstract visualization of a document going through the processing stages in the Intelligent Inbox.',
      component: DocumentProcessingVisual,
      tags: ['Processing', 'Workflow', 'Verification'],
      marketingUse: 'Feature Highlights, Process Explanations, Blog Posts',
      dimensions: '1200x800'
    }, {
      id: 'stacked-channels-visual',
      name: 'Stacked Channels View',
      description: 'Abstract visualization of multi-layered communication channels organized by business context.',
      component: StackedChannelsVisual,
      tags: ['Channels', 'Communication', 'Organization'],
      marketingUse: 'Feature Highlights, User Guides, Presentations',
      dimensions: '1200x800'
    }, {
      id: 'priority-routing-visual',
      name: 'Priority Routing System',
      description: 'Abstract visualization of the intelligent routing system for critical communications and documents.',
      component: PriorityRoutingVisual,
      tags: ['Priority', 'Routing', 'Critical Communications'],
      marketingUse: 'Feature Highlights, Product Demos, Case Studies',
      dimensions: '1200x800'
    }, {
      id: 'multi-entity-inbox-visual',
      name: 'Multi-Entity Inbox View',
      description: 'Abstract visualization of a unified inbox across multiple business entities and jurisdictions.',
      component: MultiEntityInboxVisual,
      tags: ['Multi-Entity', 'Unified', 'Cross-Border'],
      marketingUse: 'Global Features, Product Demos, Enterprise Marketing',
      dimensions: '1200x800'
    }, {
      id: 'mobile-notifications-visual',
      name: 'Mobile Notifications System',
      description: 'Abstract visualization of priority alerts and notifications on mobile devices.',
      component: MobileNotificationsVisual,
      tags: ['Mobile', 'Notifications', 'Alerts'],
      marketingUse: 'Mobile Features, App Store, User Guides',
      dimensions: '800x1200'
    }, {
      id: 'ai-categorization-visual',
      name: 'AI Document Categorization',
      description: 'Abstract visualization of AI-powered automatic document categorization and tagging.',
      component: AICategorization,
      tags: ['AI', 'Categorization', 'Tagging'],
      marketingUse: 'AI Features, Product Demos, Technical Marketing',
      dimensions: '1200x800'
    }, {
      id: 'collaborative-inbox-visual',
      name: 'Collaborative Inbox System',
      description: 'Abstract visualization of team collaboration features for document processing and approvals.',
      component: CollaborativeInboxVisual,
      tags: ['Collaboration', 'Team', 'Approvals'],
      marketingUse: 'Team Features, Enterprise Marketing, Case Studies',
      dimensions: '1200x800'
    }, {
      id: 'regulatory-filtering-visual',
      name: 'Regulatory Communication Filtering',
      description: 'Abstract visualization of automatic filtering and prioritization of regulatory communications.',
      component: RegulatoryFilteringVisual,
      tags: ['Regulatory', 'Filtering', 'Compliance'],
      marketingUse: 'Compliance Features, Regulatory Marketing, Case Studies',
      dimensions: '1200x800'
    }],
    'workflow-automation': [{
      id: 'workflow-automation-overview',
      name: 'Workflow Automation Overview',
      description: 'Abstract visualization of the Workflow Automation builder showing process steps and automation flows.',
      component: WorkflowAutomationOverview,
      tags: ['Workflow', 'Automation', 'Process Builder'],
      marketingUse: 'Feature Highlights, Product Demos',
      dimensions: '1200x800'
    }, {
      id: 'onboarding-workflow-visual',
      name: 'Client Onboarding Workflow',
      description: 'Abstract visualization of the client onboarding workflow showing all steps in the process.',
      component: OnboardingWorkflowVisual,
      tags: ['Onboarding', 'Workflow', 'Process Steps'],
      marketingUse: 'Client Education, Blog Posts, Presentations',
      dimensions: '1200x800'
    }, {
      id: 'entity-formation-visual',
      name: 'Entity Formation Workflow',
      description: 'Abstract visualization of the automated company formation workflow and registration process.',
      component: EntityFormationVisual,
      tags: ['Entity Formation', 'Registration', 'Automation'],
      marketingUse: 'Service Marketing, Product Demos, Client Education',
      dimensions: '1200x800'
    }, {
      id: 'tax-filing-workflow-visual',
      name: 'Tax Filing Automation',
      description: 'Abstract visualization of the end-to-end tax filing automation process with compliance checks.',
      component: TaxFilingWorkflowVisual,
      tags: ['Tax Filing', 'Automation', 'Compliance'],
      marketingUse: 'Tax Services, Client Education, Case Studies',
      dimensions: '1200x800'
    }],
    'ai-agent': [{
      id: 'ai-agent-overview',
      name: 'AI Corporate Agent Overview',
      description: 'Abstract visualization of the AI Corporate Agent showing neural networks and conversational interface.',
      component: AIAgentOverview,
      tags: ['AI', 'Neural Network', 'Conversation'],
      marketingUse: 'Feature Highlights, Product Demos',
      dimensions: '1200x800'
    }, {
      id: 'document-analysis-visual',
      name: 'AI Document Analysis',
      description: 'Abstract visualization of the AI agent analyzing a document and providing insights.',
      component: DocumentAnalysisVisual,
      tags: ['AI', 'Analysis', 'Insights'],
      marketingUse: 'Feature Highlights, AI Capabilities, Blog Posts',
      dimensions: '1200x800'
    }],
    'tax-compliance': [{
      id: 'tax-compliance-overview',
      name: 'Tax & Compliance Overview',
      description: 'Abstract visualization of the Tax & Compliance dashboard showing multi-jurisdiction compliance status.',
      component: TaxComplianceOverview,
      tags: ['Tax', 'Compliance', 'Multi-Jurisdiction'],
      marketingUse: 'Feature Highlights, Product Demos',
      dimensions: '1200x800'
    }, {
      id: 'deadline-calendar-visual',
      name: 'Tax Deadline Calendar',
      description: 'Abstract visualization of the tax filing deadlines calendar with upcoming obligations.',
      component: DeadlineCalendarVisual,
      tags: ['Calendar', 'Deadlines', 'Compliance'],
      marketingUse: 'Client Education, Blog Posts, Reminder Materials',
      dimensions: '1200x800'
    }],
    'corporate-management': [{
      id: 'corporate-management-overview',
      name: 'Corporate Management Overview',
      description: 'Abstract visualization of the Corporate Management dashboard showing entity structure and health scores.',
      component: CorporateManagementOverview,
      tags: ['Corporate', 'Entity Structure', 'Directors'],
      marketingUse: 'Feature Highlights, Product Demos',
      dimensions: '1200x800'
    }, {
      id: 'entity-comparison-visual',
      name: 'Entity Structure Comparison',
      description: 'Abstract visualization comparing different entity structures for business expansion.',
      component: EntityComparisonVisual,
      tags: ['Entity Types', 'Comparison', 'Decision Support'],
      marketingUse: 'Client Education, Blog Posts, Consultative Materials',
      dimensions: '1200x800'
    }, {
      id: 'director-management-visual',
      name: 'Director Management System',
      description: 'Abstract visualization of director information and appointment management across entities.',
      component: DirectorManagementVisual,
      tags: ['Directors', 'Appointments', 'Management'],
      marketingUse: 'Corporate Governance, Product Demos, Client Education',
      dimensions: '1200x800'
    }, {
      id: 'entity-formation-visual',
      name: 'Entity Formation Process',
      description: 'Abstract visualization of the entity formation process with step-by-step registration tracking.',
      component: EntityFormationVisual,
      tags: ['Entity Formation', 'Registration', 'Process'],
      marketingUse: 'Service Marketing, Client Education, Onboarding Materials',
      dimensions: '1200x800'
    }, {
      id: 'corporate-compliance-visual',
      name: 'Corporate Compliance Dashboard',
      description: 'Abstract visualization of corporate compliance status across multiple jurisdictions.',
      component: CorporateComplianceVisual,
      tags: ['Compliance', 'Regulatory', 'Monitoring'],
      marketingUse: 'Compliance Services, Risk Management, Client Education',
      dimensions: '1200x800'
    }, {
      id: 'global-entity-visual',
      name: 'Global Entity Structure',
      description: 'Abstract visualization of worldwide corporate structure with cross-border relationships.',
      component: GlobalEntityVisual,
      tags: ['Global', 'Entity Structure', 'Cross-Border'],
      marketingUse: 'International Services, Expansion Planning, Client Education',
      dimensions: '1200x800'
    }, {
      id: 'ubo-registry-visual',
      name: 'UBO Registry Management',
      description: 'Abstract visualization of Ultimate Beneficial Owner registration and management system.',
      component: UBORegistryVisual,
      tags: ['UBO', 'Beneficial Owners', 'Compliance'],
      marketingUse: 'Compliance Services, Regulatory Marketing, Client Education',
      dimensions: '1200x800'
    }, {
      id: 'kyc-verification-visual',
      name: 'KYC Verification Process',
      description: 'Abstract visualization of the Know Your Customer verification workflow for corporate entities.',
      component: KYCVerificationVisual,
      tags: ['KYC', 'Verification', 'Compliance'],
      marketingUse: 'Onboarding Services, Compliance Marketing, Client Education',
      dimensions: '1200x800'
    }, {
      id: 'mobile-corporate-visual',
      name: 'Mobile Corporate Management',
      description: 'Abstract visualization of corporate management tools accessible on mobile devices.',
      component: MobileCorporateVisual,
      tags: ['Mobile', 'On-the-go', 'Management'],
      marketingUse: 'Mobile Features, App Store, Client Education',
      dimensions: '1200x800'
    }, {
      id: 'entity-health-monitoring-visual',
      name: 'Entity Health Monitoring',
      description: 'Abstract visualization of continuous monitoring and scoring of corporate entity health.',
      component: EntityHealthMonitoringVisual,
      tags: ['Monitoring', 'Health Score', 'Risk Management'],
      marketingUse: 'Risk Management, Monitoring Services, Client Education',
      dimensions: '1200x800'
    }],
    'automation-consulting': [{
      id: 'back-office-transformation',
      name: 'Back Office Transformation',
      description: 'Abstract visualization comparing traditional back office operations with automated operations, showing staffing and efficiency improvements.',
      component: BackOfficeTransformationVisual,
      tags: ['Transformation', 'Efficiency', 'Staffing'],
      marketingUse: 'Blog Posts, Case Studies, Presentations',
      dimensions: '1200x800'
    }, {
      id: 'workflow-automation-comparison',
      name: 'Workflow Automation Comparison',
      description: 'Abstract visualization comparing traditional and automated client onboarding processes, highlighting time savings and efficiency gains.',
      component: WorkflowAutomationComparisonVisual,
      tags: ['Workflow', 'Comparison', 'Onboarding'],
      marketingUse: 'Client Education, Sales Materials, Webinars',
      dimensions: '1200x800'
    }, {
      id: 'growth-scaling-visual',
      name: 'Growth Without Headcount',
      description: 'Abstract visualization showing how automation enables business growth without proportional increases in administrative staff.',
      component: GrowthScalingVisual,
      tags: ['Scaling', 'Growth', 'Efficiency'],
      marketingUse: 'Executive Presentations, Investment Materials, Blog Posts',
      dimensions: '1200x800'
    }]
  };
  // Get visuals for active category
  const visuals = categoryVisuals[activeCategory] || [];
  const currentVisual = visuals[currentVisualIndex];
  const VisualComponent = currentVisual?.component || ContextualArchiveOverview;
  const handlePrevious = () => {
    setCurrentVisualIndex(prev => prev === 0 ? visuals.length - 1 : prev - 1);
    setShowCode(false);
    setCopied(false);
  };
  const handleNext = () => {
    setCurrentVisualIndex(prev => prev === visuals.length - 1 ? 0 : prev + 1);
    setShowCode(false);
    setCopied(false);
  };
  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };
  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.25, 2));
  };
  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.25, 0.5));
  };
  const handleModalZoomIn = () => {
    setModalZoom(prev => Math.min(prev + 0.25, 3));
  };
  const handleModalZoomOut = () => {
    setModalZoom(prev => Math.max(prev - 0.25, 0.5));
  };
  const toggleCode = () => {
    setShowCode(!showCode);
    setCopied(false);
  };
  const handleCopyCode = () => {
    // In a real implementation, this would copy the component code
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const handleDownload = () => {
    // In a real implementation, this would download the SVG/PNG
    alert('Download functionality would be implemented here');
  };
  const handleCategoryChange = categoryId => {
    setActiveCategory(categoryId);
    setCurrentVisualIndex(0);
    setShowCode(false);
    setCopied(false);
  };
  const openFullView = () => {
    setModalOpen(true);
    setModalZoom(1);
  };
  const closeModal = () => {
    setModalOpen(false);
  };
  return <div className={`bg-[#0A0826] text-white min-h-screen ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Abstract Visual Library</h1>
          <div className="flex space-x-2">
            <button onClick={toggleFullscreen} className="p-2 rounded-md bg-[#2D2755] hover:bg-[#3D3765]">
              {isFullscreen ? <MinimizeIcon className="h-5 w-5" /> : <MaximizeIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {/* Category Navigation */}
        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map(category => <button key={category.id} onClick={() => handleCategoryChange(category.id)} className={`px-4 py-2 rounded-md text-sm ${activeCategory === category.id ? 'bg-[#4A2D80] text-white' : 'bg-[#1B1537] text-purple-200/70 hover:bg-[#2D2755]'}`}>
              {category.name}
            </button>)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left sidebar - Visual navigation */}
          <div className="lg:col-span-1 bg-[#1B1537] rounded-lg p-4 border border-[#2D2755]">
            <h2 className="text-xl font-semibold mb-2">
              {categories.find(c => c.id === activeCategory)?.name || 'Visual Components'}
            </h2>
            <p className="text-sm text-purple-200/70 mb-4">
              {categories.find(c => c.id === activeCategory)?.description}
            </p>
            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">
              {visuals.map((visual, index) => <button key={visual.id} onClick={() => {
              setCurrentVisualIndex(index);
              setShowCode(false);
              setCopied(false);
            }} className={`w-full text-left px-3 py-2 rounded-md ${currentVisualIndex === index ? 'bg-[#4A2D80] text-white' : 'hover:bg-[#2D2755] text-purple-200/70'}`}>
                  <div className="font-medium">{visual.name}</div>
                  <div className="text-xs text-purple-200/50 mt-1 truncate">
                    {visual.description}
                  </div>
                </button>)}
            </div>
          </div>
          {/* Main content - Visual display */}
          <div className="lg:col-span-2">
            <div className="bg-[#1B1537] rounded-lg border border-[#2D2755] overflow-hidden">
              {/* Visual controls */}
              <div className="flex justify-between items-center p-4 border-b border-[#2D2755]">
                <div className="flex items-center space-x-2">
                  <button onClick={handleZoomOut} className="p-2 rounded-md hover:bg-[#2D2755]" disabled={zoom <= 0.5}>
                    <ZoomOutIcon className="h-5 w-5" />
                  </button>
                  <span className="text-sm">{Math.round(zoom * 100)}%</span>
                  <button onClick={handleZoomIn} className="p-2 rounded-md hover:bg-[#2D2755]" disabled={zoom >= 2}>
                    <ZoomInIcon className="h-5 w-5" />
                  </button>
                </div>
                <div className="flex space-x-2">
                  <button onClick={toggleCode} className={`px-3 py-1 rounded-md text-sm ${showCode ? 'bg-[#EA3A70] text-white' : 'bg-[#2D2755] hover:bg-[#3D3765] text-white'}`}>
                    <CodeIcon className="h-4 w-4 inline mr-1" />
                    {showCode ? 'Hide Code' : 'View Code'}
                  </button>
                  <button onClick={handleDownload} className="px-3 py-1 rounded-md text-sm bg-[#2D2755] hover:bg-[#3D3765] text-white">
                    <DownloadIcon className="h-4 w-4 inline mr-1" />
                    Download
                  </button>
                </div>
              </div>
              {/* Visual display area */}
              <div className="relative">
                {/* Visual component */}
                <div className="p-4 flex justify-center items-center overflow-auto cursor-pointer" style={{
                height: showCode ? '300px' : '600px',
                transform: `scale(${zoom})`,
                transformOrigin: 'center center',
                transition: 'transform 0.2s ease'
              }} onClick={openFullView}>
                  <VisualComponent />
                </div>
                {/* Navigation arrows */}
                {visuals.length > 1 && <>
                    <button onClick={handlePrevious} className="absolute left-2 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-[#0A0826]/70 hover:bg-[#2D2755] text-white z-10">
                      <ArrowLeftIcon className="h-6 w-6" />
                    </button>
                    <button onClick={handleNext} className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-[#0A0826]/70 hover:bg-[#2D2755] text-white z-10">
                      <ArrowRightIcon className="h-6 w-6" />
                    </button>
                  </>}
              </div>
              {/* Code view (conditionally shown) */}
              {showCode && <div className="border-t border-[#2D2755]">
                  <div className="flex justify-between items-center p-2 bg-[#0F0B1F]">
                    <h3 className="text-sm font-medium">Component Code</h3>
                    <button onClick={handleCopyCode} className="px-2 py-1 rounded-md text-xs bg-[#2D2755] hover:bg-[#3D3765] text-white flex items-center">
                      {copied ? <>
                          <CheckIcon className="h-3 w-3 mr-1" />
                          Copied!
                        </> : <>
                          <CopyIcon className="h-3 w-3 mr-1" />
                          Copy Code
                        </>}
                    </button>
                  </div>
                  <div className="p-4 bg-[#0F0B1F] max-h-[300px] overflow-auto">
                    <pre className="text-xs text-purple-200/70 font-mono">
                      {`import React from 'react'
export function ${currentVisual?.component.name || 'AbstractVisual'}() {
  // Component implementation
  return (
    <div className="abstract-visual-container">
      {/* SVG or Canvas implementation of the abstract visual */}
    </div>
  )
}`}
                    </pre>
                  </div>
                </div>}
            </div>
            {/* Visual details */}
            <div className="mt-4 bg-[#1B1537] rounded-lg p-4 border border-[#2D2755]">
              <h2 className="text-xl font-semibold mb-2">
                {currentVisual?.name || 'Abstract Visual'}
              </h2>
              <p className="text-purple-200/70 mb-4">
                {currentVisual?.description || 'Abstract visualization of platform features.'}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium mb-2 flex items-center">
                    <InfoIcon className="h-4 w-4 mr-1 text-[#EA3A70]" />
                    Details
                  </h3>
                  <div className="text-sm text-purple-200/70">
                    <div className="flex justify-between py-1 border-b border-[#2D2755]">
                      <span>Dimensions</span>
                      <span>{currentVisual?.dimensions || '1200x800'}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#2D2755]">
                      <span>Component ID</span>
                      <span className="font-mono text-xs">
                        {currentVisual?.id || 'abstract-visual'}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#2D2755]">
                      <span>Format</span>
                      <span>React Component (SVG)</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-2">Usage</h3>
                  <div className="mb-2">
                    <div className="text-xs text-purple-200/70 mb-1">
                      Marketing Use:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {currentVisual?.marketingUse ? currentVisual.marketingUse.split(', ').map((use, index) => <span key={index} className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-[#4A2D80] text-purple-200">
                              {use}
                            </span>) : <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-[#4A2D80] text-purple-200">
                          Marketing Materials
                        </span>}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-purple-200/70 mb-1">Tags:</div>
                    <div className="flex flex-wrap gap-1">
                      {currentVisual?.tags ? currentVisual.tags.map((tag, index) => <span key={index} className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-[#2D2755] text-purple-200">
                            {tag}
                          </span>) : <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-[#2D2755] text-purple-200">
                          Abstract
                        </span>}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Full View Modal */}
      {modalOpen && <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onClick={closeModal}>
          <div className="relative bg-[#1B1537] rounded-lg max-w-[90vw] max-h-[90vh] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center p-4 border-b border-[#2D2755]">
              <h3 className="text-xl font-semibold">
                {currentVisual?.name || 'Abstract Visual'}
              </h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <button onClick={handleModalZoomOut} className="p-2 rounded-md hover:bg-[#2D2755]" disabled={modalZoom <= 0.5}>
                    <ZoomOutIcon className="h-5 w-5" />
                  </button>
                  <span className="text-sm">
                    {Math.round(modalZoom * 100)}%
                  </span>
                  <button onClick={handleModalZoomIn} className="p-2 rounded-md hover:bg-[#2D2755]" disabled={modalZoom >= 3}>
                    <ZoomInIcon className="h-5 w-5" />
                  </button>
                </div>
                <button onClick={handleDownload} className="px-3 py-1 rounded-md text-sm bg-[#2D2755] hover:bg-[#3D3765] text-white">
                  <DownloadIcon className="h-4 w-4 inline mr-1" />
                  Download
                </button>
                <button onClick={closeModal} className="p-2 rounded-md hover:bg-[#2D2755]">
                  <XIcon className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="p-4 overflow-auto" style={{
          maxHeight: 'calc(90vh - 70px)'
        }}>
              <div className="flex justify-center items-center" style={{
            transform: `scale(${modalZoom})`,
            transformOrigin: 'center center',
            transition: 'transform 0.2s ease'
          }}>
                <VisualComponent />
              </div>
            </div>
          </div>
        </div>}
    </div>;
}