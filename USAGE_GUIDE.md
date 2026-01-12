# Equity Calculator - Usage Guide

## Quick Start Example

Let's walk through a complete example of a SaaS startup raising a Seed round.

### Scenario: TechCo SaaS Startup

**Company Profile:**
- Industry: SaaS
- Current ARR: $1,000,000
- Projected ARR (next year): $2,500,000
- Growth Rate: 150%

**Initial Cap Table:**
- Alice (Founder/CEO): 5,000,000 shares
- Bob (Founder/CTO): 5,000,000 shares
- Total: 10,000,000 shares

**Fundraising Goal:**
- Raise $2M Seed Round
- Target valuation: $8M pre-money

---

## Step-by-Step Walkthrough

### Step 1: Enter Business Metrics

1. **Select Industry**: Choose "SaaS" from dropdown
   - The app will show typical multiples: 5-15x revenue
   
2. **Current Annual Revenue**: Enter `1000000` ($1M)
   
3. **Projected Revenue**: Enter `2500000` ($2.5M)
   
4. **Growth Rate**: Enter `150` (%)

**What You'll See:**
- Suggested valuation range:
  - Conservative: $5M (5x multiple)
  - Market Average: $10M (10x multiple)
  - Optimistic: $15M (15x multiple)

Click **"Continue to Shareholders"**

---

### Step 2: Define Initial Shareholders

1. **First Shareholder (already added):**
   - Name: `Alice`
   - Shares: `5000000`
   - Type: `Founder`
   - Ownership: 50%

2. **Click "Add Shareholder"** for second founder:
   - Name: `Bob`
   - Shares: `5000000`
   - Type: `Founder`
   - Ownership: 50%

**What You'll See:**
- Total Shares: 10,000,000
- Each founder owns 50%
- Suggested valuation range displayed at top

Click **"Continue to Funding Rounds"**

---

### Step 3: Model Funding Rounds

**Seed Round:**
1. **Round Name**: `Seed Round` (pre-filled)
2. **Investment Amount**: Enter `2000000` ($2M)
3. **Pre-Money Valuation**: Enter `8000000` ($8M)

**What You'll See:**
- Post-Money Valuation: $10M (calculated automatically)
- Investor Ownership: 20% (calculated automatically)

**Optional: Add Series A**
Click **"Add Another Round"** to model future rounds:
- Round Name: `Series A`
- Investment Amount: `5000000` ($5M)
- Pre-Money Valuation: `20000000` ($20M)

Click **"Calculate Results"**

---

### Step 4: Analyze Results

You'll see a comprehensive dashboard with:

#### 📊 Key Metrics (Top Banner)
- **Final Valuation**: $25M (after Series A)
- **Total Shareholders**: 3 (2 founders + 2 investors)
- **Funding Rounds**: 2
- **Total Shares**: ~15.6M shares

#### 📋 Final Cap Table
| Name | Type | Shares | Ownership | Value |
|------|------|--------|-----------|-------|
| Alice | Founder | 5M | 32% | $8M |
| Bob | Founder | 5M | 32% | $8M |
| Seed Round | Investor | 2.5M | 16% | $4M |
| Series A | Investor | 3.125M | 20% | $5M |
| **Total** | | **15.625M** | **100%** | **$25M** |

#### 📈 Ownership Distribution (Pie Chart)
Visual breakdown showing:
- Founders: 64% combined (diluted from 100%)
- Seed Investor: 16%
- Series A Investor: 20%

#### 📊 Valuation Growth (Bar Chart)
Shows pre-money vs post-money for each round:
- Seed: $8M → $10M
- Series A: $20M → $25M

#### 📉 Dilution Over Rounds (Line Chart)
Tracks how each founder's ownership changes:
- Initial: Alice 50%, Bob 50%
- After Seed: Alice 40%, Bob 40%
- After Series A: Alice 32%, Bob 32%

#### 💰 Round Details
Detailed breakdown of each round:
- Investment amount
- Pre-money valuation
- Post-money valuation
- Price per share

---

## Understanding the Numbers

### Pre-Money vs Post-Money Valuation

**Pre-Money Valuation**: Company value BEFORE investment
- Example: $8M pre-money

**Post-Money Valuation**: Company value AFTER investment
- Formula: Pre-Money + Investment
- Example: $8M + $2M = $10M post-money

**Investor Ownership**:
- Formula: Investment ÷ Post-Money
- Example: $2M ÷ $10M = 20%

### Dilution Calculation

When new shares are issued, existing shareholders get diluted:

**Before Seed Round:**
- Alice: 5M shares / 10M total = 50%
- Bob: 5M shares / 10M total = 50%

**After Seed Round ($2M at $8M pre):**
- New shares issued: 2.5M
- Total shares: 12.5M
- Alice: 5M / 12.5M = 40% (diluted from 50%)
- Bob: 5M / 12.5M = 40% (diluted from 50%)
- Investor: 2.5M / 12.5M = 20%

### Price Per Share

**Formula**: Valuation ÷ Total Shares

**After Seed Round:**
- Post-Money: $10M
- Total Shares: 12.5M
- Price/Share: $10M ÷ 12.5M = $0.80

**After Series A:**
- Post-Money: $25M
- Total Shares: 15.625M
- Price/Share: $25M ÷ 15.625M = $1.60

---

## Common Scenarios

### Scenario 1: Founder-Friendly Round
**Goal**: Minimize dilution
- Higher pre-money valuation
- Smaller investment amount
- Example: $2M at $18M pre = 10% dilution

### Scenario 2: Growth-Focused Round
**Goal**: Maximize capital for growth
- Lower pre-money valuation
- Larger investment amount
- Example: $5M at $10M pre = 33% dilution

### Scenario 3: Multiple Rounds
**Goal**: Model full fundraising journey
- Seed: $2M at $8M pre
- Series A: $5M at $20M pre
- Series B: $15M at $60M pre

---

## Tips for Using the Calculator

### 1. Start with Industry Benchmarks
- Use the suggested valuation range as a starting point
- Adjust based on your specific metrics (growth, margins, market)

### 2. Model Multiple Scenarios
- Conservative: Lower valuations, more dilution
- Moderate: Market-rate valuations
- Optimistic: Higher valuations, less dilution

### 3. Plan Ahead
- Model 2-3 rounds to see long-term dilution
- Consider option pool (typically 10-20% for employees)

### 4. Export Your Data
- Click "Export CSV" to save cap table
- Share with co-founders or advisors
- Use for board presentations

### 5. Understand Trade-offs
- Higher valuation = less dilution BUT harder to achieve
- Lower valuation = more dilution BUT easier to raise
- Balance ownership preservation with growth capital needs

---

## Valuation Methods Explained

### Revenue Multiple Method
**Formula**: Revenue × Industry Multiple

**Example (SaaS at 10x)**:
- Current Revenue: $1M
- Multiple: 10x
- Valuation: $10M

**When to Use**: Early-stage companies with revenue

### DCF (Discounted Cash Flow)
**Formula**: NPV of future cash flows + terminal value

**When to Use**: Mature companies with predictable cash flows

### Comparable Company Method
**Formula**: Similar to revenue multiple, but based on comparable companies

**When to Use**: When you have good comparable data

---

## Export & Sharing

### CSV Export
Click **"Export CSV"** to download:
- Complete cap table
- Shareholder details
- Ownership percentages
- Share values

**Use Cases**:
- Import into Excel/Google Sheets
- Share with investors
- Board meeting materials
- Legal documentation

---

## Frequently Asked Questions

### Q: How accurate are the industry multiples?
A: They're typical ranges based on market data. Your actual valuation depends on many factors: growth rate, margins, market size, team, etc.

### Q: Should I include an option pool?
A: Yes! Typically 10-20% for employee equity. Add it as a shareholder with type "Employee" before your first funding round.

### Q: What if my valuation is between rounds?
A: Use the calculator to model different scenarios. Investors will negotiate based on your metrics and market conditions.

### Q: How do I account for convertible notes?
A: Model them as a funding round when they convert. Use the conversion valuation cap as the pre-money valuation.

### Q: Can I save my scenarios?
A: Currently, data is stored in your browser session. For permanent storage, you'd need to add database functionality (Drizzle ORM is already configured).

---

## Next Steps

After using the calculator:

1. **Discuss with Co-Founders**: Share results and align on fundraising strategy
2. **Consult Advisors**: Get feedback on your valuation assumptions
3. **Prepare Materials**: Use insights for pitch deck and investor conversations
4. **Model Alternatives**: Try different scenarios to understand trade-offs
5. **Track Actual Results**: Compare projections to actual funding outcomes

---

**Remember**: This calculator is a planning tool. Actual valuations are negotiated based on many factors including market conditions, investor interest, and company performance.

**Good luck with your fundraising! 🚀**
