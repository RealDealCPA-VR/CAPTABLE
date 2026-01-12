# Equity Calculator - Business Valuation & Cap Table Tool

A professional Next.js application for calculating business valuations, modeling equity dilution, and generating cap tables for funding rounds.

## 🚀 Features

### Core Functionality
- **Business Valuation Models**
  - Revenue Multiple Method (industry-specific multiples)
  - Discounted Cash Flow (DCF) analysis
  - Comparable Company valuation
  - Suggested valuation ranges based on industry

- **Equity & Dilution Calculator**
  - Pre-money and post-money valuation calculations
  - Multi-round funding scenario modeling
  - Automatic dilution tracking across rounds
  - Price per share calculations

- **Cap Table Generation**
  - Complete ownership breakdown
  - Shareholder type categorization (founder, investor, employee, advisor)
  - Real-time ownership percentage calculations
  - Value calculations per shareholder

- **Visual Analytics**
  - Ownership distribution pie charts
  - Valuation growth bar charts
  - Dilution tracking line charts
  - Round-by-round comparison views

- **Export Capabilities**
  - CSV export of cap tables
  - Detailed round summaries
  - Shareholder value reports

## 🏗️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Database Ready**: Drizzle ORM + Neon Postgres (optional)

## 📊 How It Works

### Step 1: Business Metrics
Enter your company's financial information:
- Industry (SaaS, E-commerce, Fintech, etc.)
- Current annual revenue
- Projected revenue
- Growth rate

The app provides suggested valuation ranges based on industry-standard multiples.

### Step 2: Initial Shareholders
Define your cap table before funding:
- Add founders, employees, advisors
- Assign initial share counts
- See real-time ownership percentages

### Step 3: Funding Rounds
Model your fundraising scenarios:
- Add multiple funding rounds (Seed, Series A, B, C, etc.)
- Set investment amounts
- Define pre-money valuations
- See automatic post-money calculations

### Step 4: Results Dashboard
Comprehensive analysis including:
- Final cap table with all shareholders
- Ownership distribution charts
- Valuation growth visualization
- Dilution tracking over rounds
- Detailed round-by-round breakdown
- CSV export functionality

## 🎯 Business Use Cases

### For Founders
- **Fundraising Planning**: Model different funding scenarios before talking to investors
- **Equity Preservation**: Understand dilution impact across multiple rounds
- **Valuation Negotiation**: Use industry multiples to justify your valuation
- **Cap Table Management**: Track ownership as you grow

### For Investors
- **Deal Analysis**: Quickly calculate ownership percentages and valuations
- **Portfolio Modeling**: Compare investment scenarios across companies
- **Due Diligence**: Verify cap table math and dilution calculations

### For Advisors
- **Client Education**: Show founders the impact of funding decisions
- **Scenario Planning**: Model multiple fundraising paths
- **Valuation Guidance**: Use industry benchmarks for realistic valuations

## 💼 Industry Valuation Multiples

The calculator includes typical revenue multiples for:
- **SaaS**: 5-15x (avg 10x)
- **E-commerce**: 1-3x (avg 2x)
- **Fintech**: 8-20x (avg 12x)
- **Healthcare**: 3-8x (avg 5x)
- **Real Estate**: 2-5x (avg 3x)
- **Manufacturing**: 0.5-2x (avg 1x)
- **Consulting**: 1-3x (avg 2x)
- **Technology**: 4-12x (avg 7x)

## 🔧 Installation & Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🌐 Live Demo

Access the app at: https://3000-669d6194-947b-4078-a988-d7935fcd4a3e.proxy.daytona.works

## 📁 Project Structure

```
equity-calculator/
├── app/
│   ├── page.tsx          # Main calculator interface
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── BusinessForm.tsx       # Business metrics input
│   ├── ShareholderForm.tsx    # Shareholder management
│   ├── FundingRoundForm.tsx   # Funding round builder
│   └── ResultsDashboard.tsx   # Results & analytics
├── lib/
│   ├── equity-calculator.ts   # Core calculation engine
│   └── utils.ts              # Utility functions
└── db/                   # Database schema (optional)
```

## 🧮 Calculation Examples

### Example 1: SaaS Startup Seed Round
- **Current Revenue**: $1M ARR
- **Industry**: SaaS (10x multiple)
- **Suggested Valuation**: $10M
- **Seed Investment**: $2M
- **Pre-Money**: $8M
- **Post-Money**: $10M
- **Investor Ownership**: 20%

### Example 2: Multi-Round Dilution
**Initial Cap Table**:
- Founder A: 5M shares (50%)
- Founder B: 5M shares (50%)

**Seed Round** ($2M at $8M pre):
- New investor gets 2.5M shares (20%)
- Founders diluted to 40% each

**Series A** ($5M at $20M pre):
- New investor gets 3.125M shares (20%)
- Previous investors diluted proportionally

## 🎨 UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Step-by-Step Wizard**: Guided workflow for easy data entry
- **Real-Time Calculations**: Instant feedback as you type
- **Professional Charts**: Beautiful visualizations using Recharts
- **Export Ready**: Download cap tables as CSV

## 🔐 Privacy & Data

- **Client-Side Only**: All calculations happen in your browser
- **No Data Storage**: Nothing is saved to external servers
- **Session-Based**: Data clears when you close the browser
- **Optional Database**: Can be extended with Drizzle ORM for persistence

## 🚀 Future Enhancements

Potential features for v2:
- [ ] User authentication (NextAuth.js)
- [ ] Save/load scenarios to database
- [ ] PDF export of full reports
- [ ] Option pool modeling (employee equity)
- [ ] Vesting schedule calculations
- [ ] Waterfall analysis for exits
- [ ] Multi-currency support
- [ ] Comparison mode (side-by-side scenarios)

## 📝 License

Built for founders and investors to make informed equity decisions.

## 🤝 Contributing

This is a business tool designed to help founders understand equity and valuation. Contributions welcome!

---

**Built with ❤️ for the startup ecosystem**
