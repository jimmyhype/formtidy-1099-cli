# formtidy-1099

100% offline, zero-upload **2026 IRS 1099-NEC & 1099-MISC IRIS CSV/TSV** validator, auto-fixer, OBBBA **$2,000 threshold** flagger, duplicate TIN aggregator, W-9 chase list exporter, and **250-row / 100-form** batch splitter.

Zero runtime dependencies. Zero network calls. Contractor SSNs and EINs never leave your machine.

- **Visual Web App (also 100% browser-local, Ctrl+V from Excel/Sheets)**: https://formtidy1099.com/
- **License**: MIT (Hype Support — `jimmywosupport@proton.me`)
- **Notice**: Not tax or legal advice. Not an IRS A2A transmitter. You upload cleaned CSVs into your own free IRS IRIS Taxpayer Portal account (approved IRIS TCC required; IRS advises up to 45 calendar days processing) or an IRS-authorized third-party e-file provider.

## Quick Start

```bash
# Generate 280 synthetic dirty demo rows (fake TINs only)
npx formtidy-1099 sample --out demo.csv

# Validate locally (exit code 1 when blocking errors exist)
npx formtidy-1099 validate demo.csv

# PII-safe summary for Slack / email / CPA handoff (ZERO SSNs/TINs printed)
npx formtidy-1099 validate demo.csv --summary

# Machine-readable JSON output for local scripts / AI agents
npx formtidy-1099 validate demo.csv --json

# Fix, strip $/commas/0.00, restore ZIP zeros & split into 250-row CSVs + 100-form batches + ZIP
npx formtidy-1099 fix demo.csv --out ./clean-iris --zip
```

## Works With Exports From Any Accounting Tool

Auto-maps common columns exported from **QuickBooks Online**, **Xero**, **Bill.com**, **Gusto**, **Wave**, Excel, and Google Sheets (CSV, TSV, and semicolon delimited):

- `Vendor`, `Vendor Name`, `Supplier`, `Contact Display Name`, `Legal Business Name`
- `Tax ID`, `Federal Tax ID`, `FEIN`, `SSN`, `EIN`, `W-9 TIN`
- `Billing Street`, `Billing City`, `Billing State/Province`, `Billing Postal Code`
- `1099-NEC Box 1 Total`, `Nonemployee Comp`, `Total Paid`, `MISC Box 1 Rents`, `Box 2 Royalties`, `Box 10 Attorney Gross Proceeds`, `Backup Withholding`

## Local Script / AI-Agent Automation Pattern

Because `formtidy-1099` makes **zero network calls** and returns standard exit codes (`0` ready, `1` blocking errors, `2` usage error), accountants and engineers can wire it into local shell workflows or agent toolchains without sending client TINs to a cloud API:

```bash
# 1. Print a PII-safe audit report (safe to paste into tickets/Slack)
npx formtidy-1099 validate ./client-vendors.csv --summary

# 2. Gate a batch build on clean TINs & thresholds
npx formtidy-1099 validate ./client-vendors.csv --json > /tmp/audit.json
```

## 2026 Rules Built In

- **IRS FIRE retired end of 2026** — IRIS is now the sole electronic intake system (legacy FIRE TCCs do not transfer).
- **2026 Form 1099-NEC deadline**: Monday, February 1, 2027 (statutory January 31 falls on Sunday).
- **OBBBA threshold jump (`$600 -> $2,000`)**: 1099-NEC Box 1, 1099-MISC Box 1 (Rents), Box 3 (Other Income), Box 6 (Medical); projected 2027 `$2,100`.
- **Exceptions strictly flagged**: Royalties (MISC Box 2) = `$10`, Attorney Gross Proceeds (MISC Box 10) = `$600`, Backup Withholding (Box 4) = any amount `> $0`.
- **IRS Pub 5717 CSV traps**: Strips UTF-8 BOM, removes `$` / `,`, blanks `0` / `0.00` unused boxes, restores leading zeros on ZIPs/TINs, strips hyphens from ZIP+4, detects Excel scientific-notation TINs (`1.23E+08`), aggregates duplicate TINs across split invoices, separates mixed form types & tax years, flags WI (`$600`) / MA / non-CF/SF states, and chunks at **250 rows/upload CSV** and **100 forms/transmittal batch**.
- **TIN output toggle**: `--tin-format digits` (default `123456789`) or `--tin-format hyphenated` (`XX-XXXXXXX` / `XXX-XX-XXXX`).

## 2026–2027 Filing Season Guides

- [2026 1099-NEC $2,000 Threshold Guide (OBBBA)](https://formtidy1099.com/2026-1099-nec-2000-threshold-guide/)
- [IRS FIRE Retired: Complete IRIS CSV Migration Checklist](https://formtidy1099.com/irs-fire-retired-iris-csv-migration/)
- [IRS IRIS TCC Application & Troubleshooting (45-Day Window, ID.me, A2A vs Portal)](https://formtidy1099.com/irs-iris-tcc-application-troubleshooting-guide/)
- [How to Fix Excel-Corrupted IRS IRIS 1099 CSV Errors](https://formtidy1099.com/fix-excel-iris-1099-csv-errors/)
- [QuickBooks, Xero, Bill.com, Gusto & Wave → IRS IRIS CSV](https://formtidy1099.com/quickbooks-xero-gusto-1099-csv-to-iris/)
- [2026 Form 1099-K vs 1099-NEC (Stripe, PayPal, Venmo, Zelle)](https://formtidy1099.com/1099-k-vs-1099-nec-stripe-paypal-venmo-guide/)
- [2026 1099-NEC State Conformity & CF/SF Guide](https://formtidy1099.com/2026-1099-nec-state-conformity-guide/)
- [W-9 Chase, CP2100 B-Notice & 24% Backup Withholding](https://formtidy1099.com/w9-chase-b-notice-backup-withholding-guide/)

## Browser UI vs Typical $99–$249/yr 1099 Suites

| Feature | FormTidy 1099 (CLI / Web) | Typical $99–$249/yr Suites |
|---|---|---|
| Season Cost | MIT CLI free • Web ZIP **$19** (≤1,000 rows) or **$39** (unlimited) one-time | $99–$249/yr + per-form fees |
| SSN / EIN Privacy | **100% local RAM** (0 bytes uploaded; CSP `connect-src 'self'`) | Mandatory cloud upload |
| Paste from Excel / Sheets | **Ctrl+V auto-TSV detection** | Manual template reformatting |
| W-9 Chase List + Email Drafts | Included | Paid add-on tier |

Visit **[formtidy1099.com](https://formtidy1099.com/)** — free unlimited audit + 5-row preview, interactive column mapper, W-9 email drafts, and optional one-time Tax Season Pass ($19) / CPA Unlimited Pass ($39) with zero subscriptions.
