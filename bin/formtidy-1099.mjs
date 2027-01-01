#!/usr/bin/env node
/**
 * FormTidy 1099 — 100% Offline, Zero-Upload IRS IRIS 1099-NEC / 1099-MISC CSV CLI
 * Hosted browser UI & batch ZIP splitter: https://formtidy1099.com/
 * License: MIT | Copyright (c) 2026 Hype Support <jimmywosupport@proton.me>
 *
 * Notice: Not tax or legal advice. Not an IRS A2A transmitter.
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  RULES_2026,
  buildExportZip,
  buildSplitPackage,
  generateDirtyDemoCsv,
  validateAndFixDataset,
} from '../lib/core.mjs';

const VERSION = '0.1.2';
const WEB_URL = 'https://formtidy1099.com/';

function printHelp() {
  console.log(`
FormTidy 1099 v${VERSION} — 100% Offline 2026 IRS IRIS CSV Validator & Auto-Fixer

Zero network calls. Contractor SSNs/EINs never leave your computer.
Not tax/legal advice. Not an IRS A2A transmitter.

USAGE:
  formtidy-1099 validate <file.csv> [options]   Audit CSV, flag errors & 2026 thresholds
  formtidy-1099 fix <file.csv> --out <dir>      Write cleaned 250-row CSVs, 100-form batches, manifest & ZIP
  formtidy-1099 sample --out <file.csv>         Write 280 synthetic dirty demo rows (fake TINs)
  formtidy-1099 --version                       Show CLI version
  formtidy-1099 --help                          Show this help

OPTIONS:
  --form <1099-NEC|1099-MISC>     Default form type if column is absent (default: 1099-NEC)
  --year <YYYY>                   Default tax year (default: 2026)
  --tin-format <digits|hyphenated> Output TIN format matching your IRIS template (default: digits)
  --scope <must_file|include_state_check|all_rows>
                                  Rows included in split outputs (default: must_file)
  --payer-tin <EIN>               Fallback payer EIN if absent in CSV
  --payer-name <name>             Fallback payer name if absent in CSV
  --out <path>                    Output directory (for fix) or file path (for sample)
  --json                          Print machine-readable JSON audit report
  --summary                       Print PII-safe plain-text summary (no TINs/SSNs) for Slack/email/CPA
  --zip                           Also write formtidy-iris-batches.zip inside --out

2026 RULES BUILT IN:
  - IRS FIRE retired end of 2026; IRIS is sole electronic intake system (TCC up to 45 days).
  - Deadline: ${RULES_2026.deadlineDisplay} (Jan 31, 2027 falls on Sunday).
  - OBBBA thresholds: NEC Box 1 / MISC Box 1, 3, 6 = $2,000 (2027 est. $2,100).
  - Exceptions: MISC Box 2 Royalties = $10, MISC Box 10 Attorney Proceeds = $600, Box 4 WH > $0.

Prefer a visual browser UI with interactive column mapper & printable CPA report?
  ${WEB_URL}
`.trim());
}

function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') flags.help = true;
    else if (a === '--version' || a === '-v') flags.version = true;
    else if (a === '--json') flags.json = true;
    else if (a === '--summary') flags.summary = true;
    else if (a === '--zip') flags.zip = true;
    else if (a.startsWith('--')) {
      const key = a.slice(2);
      const val = argv[i + 1];
      if (!val || val.startsWith('--')) {
        console.error(`Error: flag --${key} requires a value.`);
        process.exit(2);
      }
      flags[key] = val;
      i++;
    } else {
      positional.push(a);
    }
  }
  return { positional, flags };
}

function run() {
  const { positional, flags } = parseArgs(process.argv.slice(2));
  if (flags.version) {
    console.log(VERSION);
    return;
  }
  if (flags.help || positional.length === 0) {
    printHelp();
    return;
  }

  const cmd = positional[0];
  if (cmd === 'sample') {
    const outPath = path.resolve(flags.out || 'demo-280-dirty-2026-1099s.csv');
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, generateDirtyDemoCsv(), 'utf8');
    console.log(`Wrote 280 synthetic dirty demo rows (fake TINs only) to ${outPath}`);
    return;
  }

  if (cmd !== 'validate' && cmd !== 'fix') {
    console.error(`Unknown command: "${cmd}". Run "formtidy-1099 --help".`);
    process.exit(2);
  }

  const inputFile = positional[1];
  if (!inputFile) {
    console.error(`Error: "${cmd}" requires a CSV file path.`);
    process.exit(2);
  }
  const absInput = path.resolve(inputFile);
  if (!fs.existsSync(absInput)) {
    console.error(`Error: file not found: ${absInput}`);
    process.exit(2);
  }

  const formType = flags.form === '1099-MISC' ? '1099-MISC' : '1099-NEC';
  const tinFormat = flags['tin-format'] === 'hyphenated' ? 'hyphenated' : 'digits';
  const scope = ['must_file', 'include_state_check', 'all_rows'].includes(flags.scope)
    ? flags.scope
    : 'must_file';

  const csvText = fs.readFileSync(absInput, 'utf8');
  const result = validateAndFixDataset(csvText, {
    defaultFormType: formType,
    defaultTaxYear: flags.year || '2026',
    tinFormat,
    defaultPayerTin: flags['payer-tin'],
    defaultPayerName: flags['payer-name'],
  });

  if (cmd === 'validate') {
    if (flags.summary) {
      const s = result.summary;
      console.log([
        `FormTidy 1099 v${VERSION} — PII-Safe Pre-Flight Audit Summary`,
        `File: ${path.basename(absInput)} (zero SSNs/TINs included in this summary)`,
        `- Total rows: ${s.totalRows}`,
        `- 2026 Must-File: ${s.mustFileRows} ($${s.totalReportableDollars.toFixed(2)} reportable, $${s.totalBackupWithholdingDollars.toFixed(2)} backup WH)`,
        `- $600-$1,999 State-Check rows: ${s.below2026ThresholdStateCheckRows}`,
        `- Blocking errors: ${s.errorCount} (${s.scientificNotationCount} Excel sci-notation TIN(s))`,
        `- Auto-fixes ready: ${s.autoFixCount} (${s.zipLeadingZeroFixedCount} ZIP leading zeros, ${s.moneyCleanedCount} money cells)`,
        `- Duplicate TIN groups: ${s.duplicateGroupCount} (${s.splitInvoiceThresholdCrossCount} cross $2k when summed)`,
        `- W-9 Chase list: ${s.w9ChaseCount} vendor(s)`,
        `- IRIS Upload Plan: ${s.estimatedUpload250Files} CSV(s) (<=250 rows) / ${s.estimatedTransmittal100Batches} batch(es) (<=100 forms)`,
        '',
        `Browser UI (Ctrl+V Excel/Sheets paste, column mapper, W-9 email drafts): ${WEB_URL}`,
        'Optional batch ZIP pass: $19 one-time (<=1,000 rows) or $39 unlimited (vs $99-$249/yr suites).',
        'Disclosure: Not tax/legal advice. Not an IRS A2A transmitter.',
      ].join('\n'));
    } else if (flags.json) {
      console.log(JSON.stringify({
        version: VERSION,
        file: absInput,
        tinFormat: result.tinFormat,
        detectedFormTypes: result.detectedFormTypes,
        detectedTaxYears: result.detectedTaxYears,
        summary: result.summary,
        duplicateGroups: result.duplicateGroups,
        w9ChaseList: result.w9ChaseList,
        issues: result.issues,
      }, null, 2));
    } else {
      const s = result.summary;
      console.log(`FormTidy 1099 v${VERSION} — Local Offline Pre-Flight Audit`);
      console.log(`File: ${absInput}`);
      console.log(`Forms: ${result.detectedFormTypes.join(', ')} | Years: ${result.detectedTaxYears.join(', ')} | TIN Output: ${tinFormat}`);
      console.log('------------------------------------------------------------');
      console.log(`Total Rows:                    ${s.totalRows}`);
      console.log(`2026 Must-File Rows:           ${s.mustFileRows}`);
      console.log(`$600-$1,999 State-Check Rows:  ${s.below2026ThresholdStateCheckRows}`);
      console.log(`Below Threshold Rows:          ${s.belowThresholdRows}`);
      console.log(`Blocked (Bad/Missing TIN):     ${s.blockedTinRows}`);
      console.log(`Blocking Errors:               ${s.errorCount} (${s.scientificNotationCount} Excel sci-notation)`);
      console.log(`Warnings:                      ${s.warningCount}`);
      console.log(`Auto-Fixes Available:          ${s.autoFixCount} (${s.zipLeadingZeroFixedCount} ZIP zeros, ${s.moneyCleanedCount} money cells)`);
      console.log(`Duplicate TIN Groups:          ${s.duplicateGroupCount} (${s.splitInvoiceThresholdCrossCount} cross $2k threshold!)`);
      console.log(`W-9 Chase List:                ${s.w9ChaseCount}`);
      console.log(`IRIS Upload Plan:              ${s.estimatedUpload250Files} CSV(s) (<=250 rows) / ${s.estimatedTransmittal100Batches} batch(es) (<=100 forms)`);
      console.log(`Total Reportable Dollars:      $${s.totalReportableDollars.toFixed(2)}`);
      if (result.summary.errorCount > 0) {
        console.log('\nTop Blocking Errors:');
        for (const err of result.issues.filter((i) => i.severity === 'error').slice(0, 10)) {
          console.log(`  [Row ${err.rowNumber}] ${err.field}: ${err.message}`);
        }
      }
      console.log(`\nStatus: ${s.readyForIris ? 'READY FOR IRIS CSV EXPORT' : 'ACTION REQUIRED — resolve blocking errors before IRIS upload'}`);
      console.log(`Visual UI + Printable CPA Summary ($19/$39 one-time vs $99-$249/yr suites): ${WEB_URL}`);
    }
    if (result.summary.errorCount > 0 || result.summary.blockedTinRows > 0) {
      process.exitCode = 1;
    }
    return;
  }

  // cmd === 'fix'
  const outDir = path.resolve(flags.out || './formtidy-clean');
  fs.mkdirSync(outDir, { recursive: true });
  const pkg = buildSplitPackage(result, { scope });

  for (const f of [...pkg.upload250Files, ...pkg.transmittal100Files]) {
    const target = path.join(outDir, f.path);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, f.csv, 'utf8');
  }
  fs.writeFileSync(path.join(outDir, 'batch-manifest.csv'), pkg.manifestCsv, 'utf8');
  fs.writeFileSync(path.join(outDir, 'w9-chase-checklist.csv'), pkg.w9ChaseCsv, 'utf8');
  fs.writeFileSync(path.join(outDir, 'audit-issues.csv'), pkg.auditIssuesCsv, 'utf8');
  fs.writeFileSync(path.join(outDir, 'README-IRIS-UPLOAD-GUIDE.txt'), pkg.readmeTxt, 'utf8');

  if (flags.zip) {
    const zipBytes = buildExportZip(pkg, result);
    fs.writeFileSync(path.join(outDir, 'formtidy-iris-batches.zip'), zipBytes);
  }

  console.log(`FormTidy 1099 v${VERSION} — Exported Clean IRIS Files to ${outDir}`);
  console.log(`  upload-250/   : ${pkg.upload250Files.length} file(s) (max 250 rows each)`);
  console.log(`  batches-100/  : ${pkg.transmittal100Files.length} file(s) (max 100 forms each)`);
  console.log(`  Included rows : ${pkg.totalIncludedRows} (scope: ${scope})`);
  console.log(`  W-9 chase list: ${result.w9ChaseList.length} vendor(s)`);
  if (flags.zip) {
    console.log(`  ZIP bundle    : ${path.join(outDir, 'formtidy-iris-batches.zip')}`);
  }
  console.log(`\nReminder: Upload cleaned CSVs into your own IRS IRIS Taxpayer Portal (not an IRS A2A transmitter).`);
  console.log(`Interactive browser validator & CPA audit reports: ${WEB_URL}`);
}

run();
