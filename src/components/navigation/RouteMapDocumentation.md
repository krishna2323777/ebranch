# Application Route Map Documentation
This document provides a comprehensive map of application routes WITHOUT modifying any components.
## Primary Routes
| Route Path | Component | Description | Parent Route |
|------------|-----------|-------------|--------------|
| `/` | `Home` | Dashboard and primary entry point | None |
| `/discover` | `Discover` | Discovery and exploration interface | None |
| `/settings/*` | `Settings` | User and account settings (nested routes) | None |
| `/tasks` | `Tasks` | Task management interface | None |
| `/corporate` | `Company` | Company management overview | None |
| `/corporate/documents` | `Documents` | Document management for company | `/corporate` |
| `/corporate/directors` | `Directors` | Director management interface | `/corporate` |
| `/corporate/mailbox` | `Mailbox` | Company mailbox interface | `/corporate` |
| `/financial` | `Finance` | Financial management interface | None |
| `/taxes` | `TaxOverview` | Tax management overview | None |
| `/taxes/corporate-tax` | `CorporateTax` | Corporate tax management | `/taxes` |
| `/taxes/international-planner` | `InternationalTaxPlanner` | International tax planning tool | `/taxes` |
| `/taxes/memo/full-view` | `FullMemoView` | Detailed tax memo view | `/taxes` |
| `/marketing` | `Marketing` | Marketing management interface | None |
| `/services/eu` | `EUServicesPage` | EU-specific services | `/services` |
| `/plans` | `PlansPage` | Subscription and service plans | None |
| `/products/dutch-bv` | `DutchBV` | Dutch BV product information | `/products` |
| `/legal-drafts` | `LegalDrafts` | Legal document drafting | None |
| `/registration/branch` | `BranchRegistrationOverview` | Branch registration process | `/registration` |
| `/agreements/nda` | `NDAPage` | NDA creation and management | `/agreements` |
| `/kyc` | `KYCOverview` | Know Your Customer processes | None |
| `/mailbox` | `Mailbox` | Global mailbox interface | None |
| `/calendar` | `Calendar` | Calendar and scheduling | None |
| `/events` | `Events` | Event management | None |
| `/library` | `Library` | Document and resource library | None |
| `/ai-agent` | `AIAgent` | AI assistant interface | None |
## Route Groupings
### Company Management
- `/corporate`
- `/corporate/documents`
- `/corporate/directors`
- `/corporate/mailbox`
- `/kyc`
### Financial Management
- `/financial`
- `/taxes`
- `/taxes/corporate-tax`
- `/taxes/international-planner`
- `/taxes/memo/full-view`
### Service Management
- `/services/eu`
- `/plans`
- `/products/dutch-bv`
- `/registration/branch`
### Legal Management
- `/legal-drafts`
- `/agreements/nda`
### Communication
- `/mailbox`
- `/marketing`
- `/calendar`
- `/events`
### Resources
- `/library`
- `/discover`
- `/ai-agent`
### User Management
- `/settings/*`
- `/tasks`
## Route Relationships
### Parent-Child Relationships
- `/corporate` → `/corporate/documents`, `/corporate/directors`, `/corporate/mailbox`
- `/taxes` → `/taxes/corporate-tax`, `/taxes/international-planner`, `/taxes/memo/full-view`
- `/products` → `/products/dutch-bv`
- `/registration` → `/registration/branch`
- `/agreements` → `/agreements/nda`
### Related Routes
- `/corporate/documents` ↔ `/library` (document management)
- `/calendar` ↔ `/events` (time-based management)
- `/taxes` ↔ `/financial` (financial management)
- `/marketing` ↔ `/services/eu` (business development)
## Route Access Patterns
### Direct Navigation
- Primary sidebar navigation
- Header quick links
- Dashboard shortcuts
- Breadcrumb navigation
### Contextual Navigation
- Related content links
- Next step workflows
- Recommended actions
- Notification links
### Search-Based Navigation
- Global search results
- Filtered list navigation
- AI assistant suggestions
- Quick commands
## Route-Specific Behaviors
### Modal Routes
Some routes display their content in modals rather than full page transitions:
- Document previews
- Quick edit forms
- Confirmation dialogs
- Help content
### Multi-Step Workflows
Routes that represent multi-step processes:
- `/registration/branch` (Branch Registration)
- `/products/dutch-bv` (Dutch BV Setup)
- `/agreements/nda` (NDA Creation)
- `/taxes/corporate-tax` (Tax Filing)
### Data-Dependent Routes
Routes that adapt based on data context:
- Company-specific views
- Tax period-specific views
- User role-specific views
- Subscription level-specific views
## Route Authentication and Authorization
### Public Routes
- `/` (with limited view)
- `/plans`
- `/discover`
### Authentication Required
- All other routes require user authentication
### Role-Based Access
- Admin routes within `/settings/*`
- Financial routes based on permissions
- Company management based on role
## Route Navigation Patterns
### Hub and Spoke
- `/corporate` as hub to company management spokes
- `/taxes` as hub to tax management spokes
- `/settings` as hub to configuration spokes
### Sequential Workflows
- Registration processes
- Document creation workflows
- Compliance processes
- Setup wizards
### Independent Tools
- `/calendar`
- `/library`
- `/ai-agent`
- `/mailbox`
This documentation describes the existing route structure without modifying any components.