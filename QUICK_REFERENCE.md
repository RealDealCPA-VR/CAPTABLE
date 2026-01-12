# Equity Calculator - Quick Reference Card

## 🚀 Access the App
**Live URL**: https://3000-669d6194-947b-4078-a988-d7935fcd4a3e.proxy.daytona.works

---

## 📋 Key Formulas

### Valuation
```
Post-Money = Pre-Money + Investment
Revenue Multiple = Revenue × Industry Multiple
```

### Ownership
```
Investor % = Investment ÷ Post-Money
Dilution = Old Shares ÷ (Old Shares + New Shares)
```

### Shares
```
New Shares = (Existing Shares × Investor %) ÷ (1 - Investor %)
Price/Share = Valuation ÷ Total Shares
```

---

## 🏭 Industry Multiples (Revenue)

| Industry | Multiple Range |
|----------|---------------|
| SaaS | 5-15x (avg 10x) |
| Fintech | 8-20x (avg 12x) |
| Technology | 4-12x (avg 7x) |
| Healthcare | 3-8x (avg 5x) |
| Real Estate | 2-5x (avg 3x) |
| E-commerce | 1-3x (avg 2x) |
| Consulting | 1-3x (avg 2x) |
| Manufacturing | 0.5-2x (avg 1x) |

---

## 📊 Typical Funding Rounds

| Round | Investment | Valuation | Dilution |
|-------|-----------|-----------|----------|
| Pre-Seed | $100K-500K | $1-3M | 10-20% |
| Seed | $500K-2M | $3-10M | 15-25% |
| Series A | $2-10M | $10-30M | 20-30% |
| Series B | $10-30M | $30-100M | 15-25% |
| Series C+ | $30M+ | $100M+ | 10-20% |

---

## 🎯 Quick Example

**Scenario**: SaaS Startup Seed Round

**Inputs**:
- Revenue: $1M ARR
- Industry: SaaS (10x)
- Founders: 2 × 5M shares
- Investment: $2M
- Pre-Money: $8M

**Results**:
- Post-Money: $10M
- Investor Ownership: 20%
- New Shares: 2.5M
- Total Shares: 12.5M
- Founder Dilution: 50% → 40% each
- Price/Share: $0.80

---

## 🔢 Common Calculations

### Calculate Pre-Money from Ownership Target
```
Pre-Money = (Investment ÷ Target %) - Investment
Example: ($2M ÷ 20%) - $2M = $8M
```

### Calculate Investment from Ownership Target
```
Investment = Post-Money × Target %
Example: $10M × 20% = $2M
```

### Calculate Dilution
```
Dilution = 1 - (Old Shares ÷ New Total Shares)
Example: 1 - (10M ÷ 12.5M) = 20% dilution
```

---

## 💡 Pro Tips

### For Founders
- **Model 3 scenarios**: Conservative, moderate, optimistic
- **Include option pool**: 10-20% for employees
- **Plan 2-3 rounds ahead**: See long-term dilution
- **Use industry multiples**: Justify your valuation

### For Investors
- **Verify the math**: Check dilution calculations
- **Compare to benchmarks**: Use industry multiples
- **Model pro-rata**: Plan for follow-on rounds
- **Check price/share**: Track valuation progression

### For Advisors
- **Educate clients**: Show dilution impact visually
- **Benchmark valuations**: Use industry data
- **Model alternatives**: Compare different structures
- **Export results**: Share with stakeholders

---

## 📤 Export Options

### CSV Export
- Complete cap table
- Shareholder details
- Ownership percentages
- Share values
- Round summaries

**Use For**:
- Excel/Google Sheets analysis
- Investor presentations
- Board meetings
- Legal documentation

---

## 🎨 UI Navigation

### Step 1: Business Metrics
- Select industry
- Enter current revenue
- Enter projected revenue
- Set growth rate
→ See suggested valuation range

### Step 2: Shareholders
- Add founders/employees
- Assign share counts
- Set shareholder types
→ See ownership percentages

### Step 3: Funding Rounds
- Name the round
- Set investment amount
- Set pre-money valuation
→ See post-money & ownership

### Step 4: Results
- View final cap table
- Analyze charts
- Export to CSV
- Start new calculation

---

## 🔧 Technical Commands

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

---

## 📚 Documentation Files

- `README.md` - Full project overview
- `USAGE_GUIDE.md` - Step-by-step tutorial
- `PROJECT_SUMMARY.md` - Technical details
- `QUICK_REFERENCE.md` - This file

---

## ⚡ Keyboard Shortcuts

- **Tab**: Navigate between fields
- **Enter**: Submit form/continue
- **Esc**: Close modals (future feature)

---

## 🐛 Troubleshooting

### Issue: Numbers not calculating
- **Solution**: Ensure all required fields are filled
- **Check**: Values are positive numbers

### Issue: Charts not displaying
- **Solution**: Complete all steps to see results
- **Check**: At least one funding round is added

### Issue: Export not working
- **Solution**: Ensure browser allows downloads
- **Check**: Pop-up blocker settings

---

## 📞 Quick Help

**Need Help?**
1. Check `USAGE_GUIDE.md` for detailed walkthrough
2. Review example scenarios in documentation
3. Try the live demo with sample data

**Common Questions?**
- See FAQ section in `USAGE_GUIDE.md`
- Review calculation formulas above
- Check industry multiples table

---

## 🎯 Success Checklist

Before investor meetings:
- [ ] Model 3 different scenarios
- [ ] Include option pool in cap table
- [ ] Calculate dilution through Series B
- [ ] Export cap table to CSV
- [ ] Verify math with advisor
- [ ] Prepare to justify valuation
- [ ] Understand your ownership trajectory

---

**Print this page for quick reference during fundraising! 📄**
