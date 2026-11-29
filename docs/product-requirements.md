# BizLens – Product Requirements Document (PRD)

**Version:** 1.0  
**Product:** BizLens  
**Category:** E-commerce Profit Intelligence SaaS  
**Target Market:** Vietnam  
**Target Platforms:** Shopee and TikTok Shop

---

## 1. Product Overview

BizLens is a Profit Intelligence platform designed for Vietnamese e-commerce sellers.

The platform helps shop owners understand their actual estimated profitability by collecting, standardizing, and analyzing sales and expense data from Shopee and TikTok Shop.

The initial version supports CSV/Excel imports. Direct platform API integrations are planned for future releases.

## 2. Problem Statement

E-commerce sellers often rely on multiple reports, spreadsheets, and platform dashboards to understand their business performance.

They may know their revenue but struggle to determine their actual profit after accounting for:

- Product cost.
- Platform fees.
- Shipping expenses.
- Advertising expenses.
- Refunds and returns.
- Other variable costs.

This makes it difficult to identify unprofitable products and make informed business decisions.

## 3. Product Vision

Help Vietnamese e-commerce sellers understand their profitability and make better business decisions through reliable data analytics.

## 4. Target Users

Primary users:

- Shopee sellers.
- TikTok Shop sellers.
- Sellers operating on both platforms.
- Small and medium-sized online shops.
- Shop owners who currently use Excel or multiple reports.

## 5. Product Goals

1. Import sales data from supported platforms.
2. Standardize different report formats.
3. Manage product costs and business expenses.
4. Calculate estimated contribution profit.
5. Analyze profit by product, platform, and time.
6. Generate AI-assisted business insights.
7. Protect user and store data.

## 6. MVP Functional Requirements

### FR-01: User Authentication

- Users can register.
- Users can log in.
- Users can log out.
- Passwords must never be stored in plaintext.

### FR-02: Store Management

- Users can create stores.
- Users can select Shopee or TikTok Shop as the platform.
- Users can manage multiple stores.
- Store data must be isolated.

### FR-03: Data Import

- Users can upload CSV and XLSX files.
- The system validates uploaded files.
- Users can preview imported data.
- The system identifies invalid rows.
- The system prevents duplicate imports.
- The system stores import history.

### FR-04: Cost Management

- Users can define product costs.
- Users can record advertising expenses.
- Users can record shipping expenses.
- Users can record other variable expenses.

### FR-05: Profit Analytics

- Display revenue.
- Display expenses.
- Calculate estimated contribution profit.
- Calculate profit margin.
- Analyze profitability by SKU.
- Compare Shopee and TikTok Shop.
- Filter reports by time period.

### FR-06: AI Profit Assistant

- Summarize business performance.
- Explain changes in profitability.
- Answer questions based on available store data.
- Provide data-supported recommendations.

AI must not invent missing financial information.

### FR-07: Security and Audit

- Enforce authentication and authorization.
- Isolate store data.
- Validate uploaded files.
- Record important activities.
- Protect credentials and API secrets.

## 7. Non-Functional Requirements

### Security
- HTTPS in production.
- Secure password hashing.
- Server-side authorization.
- Tenant isolation.
- Input validation.
- Secret management.

### Performance
- Paginate large data sets.
- Avoid loading all transactions into memory.
- Optimize database queries.

### Reliability
- Handle failed imports safely.
- Record import errors.
- Prevent duplicate transactions.
- Preserve financial data consistency.

### Usability
- Responsive web interface.
- Clear error messages.
- Simple import workflow.
- Vietnamese user interface.

## 8. Profit Calculation Definition

Initial estimated contribution profit:

Profit = Net Revenue - COGS - Platform Fees - Shipping Cost - Advertising Cost - Other Variable Costs

The calculation must distinguish between:
- Created orders.
- Successfully delivered orders.
- Cancelled orders.
- Returned orders.
- Settled transactions.
- Unsettled transactions.

Missing costs must be clearly identified.

The platform must not claim that estimated contribution profit is equivalent to accounting net profit.

## 9. MVP Scope Exclusions

The MVP will not include:

- Direct automatic API synchronization.
- Inventory management.
- Full accounting functionality.
- Automatic advertising campaign control.
- Advanced machine learning forecasting.
- Native mobile applications.

## 10. Success Criteria

- Users can register and create stores.
- Shopee and TikTok Shop sample files can be imported.
- Invalid and duplicate records can be detected.
- Profit calculations match predefined test cases.
- Dashboard displays real imported data.
- AI insights are based on actual system data.
- Cross-store unauthorized access is prevented.
- The application can be deployed online.

## 11. Future Roadmap

Phase 1: CSV/Excel import and profit analytics.

Phase 2: Shopee and TikTok Shop API integrations.

Phase 3: Advanced expense and advertising analytics.

Phase 4: AI-assisted decision support and scenario simulation.

Phase 5: SaaS subscriptions and business expansion.