# formtidy-1099

100% offline, zero-upload **2026 IRS 1099-NEC & 1099-MISC IRIS CSV** validator, auto-fixer, OBBBA **$2,000 threshold** flagger, duplicate TIN aggregator, W-9 chase list exporter, and **250-row / 100-form** batch splitter.

Zero runtime dependencies. Zero network calls. Contractor SSNs and EINs never leave your machine.

- **Visual Web App (also 100% browser-local)**: https://formtidy-1099.hype-support.workers.dev/
- **License**: MIT (Hype Support — `jimmywosupport@proton.me`)
- **Notice**: Not tax or legal advice. Not an IRS A2A transmitter. You upload cleaned CSVs into your own free IRS IRIS Taxpayer Portal account (approved IRIS TCC required; up to 45 days processing).

## Quick Start

```bash
# Generate 280 synthetic dirty demo rows (fake TINs only)
npx formtidy-1099 sample --out demo.csv

# Validate locally (exit code 1 when blocking errors exist)
npx formtidy-1099 validate demo.csv

# Machine-readable JSON output
npx formtidy-1099 validate demo.csv --json

# Fix, strip $/commas/0.00, restore ZIP zeros & split into 250-row CSVs + 100-form batches + ZIP
npx formtidy-1099 fix demo.csv --out ./clean-iris --zip
```

## 2026 Rules Built In

- **IRS FIRE retired end of 2026** — IRIS is now the sole electronic intake system (legacy FIRE TCCs do not transfer).
- **2026 Form 1099-NEC deadline**: Monday, February 1, 2027 (statutory January 31 falls on Sunday).
- **OBBBA threshold jump (`$600 -> $2,000`)**: 1099-NEC Box 1, 1099-MISC Box 1 (Rents), Box 3 (Other Income), Box 6 (Medical); projected 2027 `$2,100`.
- **Exceptions strictly flagged**: Royalties (MISC Box 2) = `$10`, Attorney Gross Proceeds (MISC Box 10) = `$600`, Backup Withholding (Box 4) = any amount `> $0`.
- **IRS Pub 5717 CSV traps**: Strips UTF-8 BOM, removes `$` / `,`, blanks `0` / `0.00` unused boxes, restores leading zeros on ZIPs/TINs, strips hyphens from ZIP+4, detects Excel scientific-notation TINs (`1.23E+08`), aggregates duplicate TINs across split invoices, separates mixed form types & tax years, and chunks at **250 rows/upload CSV** and **100 forms/transmittal batch**.
- **TIN output toggle**: `--tin-format digits` (default `123456789`) or `--tin-format hyphenated` (`XX-XXXXXXX` / `XXX-XX-XXXX`).

## Need a Browser UI, Column Mapper & Printable CPA Summary?

Visit **[formtidy-1099.hype-support.workers.dev](https://formtidy-1099.hype-support.workers.dev/)** — free unlimited audit + 5-row preview, or optional one-time Tax Season Pass ($19) / CPA Unlimited Pass ($39) with no subscription.
