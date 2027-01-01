import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const BIN = path.resolve('bin/formtidy-1099.mjs');

test('prints version 0.1.2', () => {
  const out = execFileSync(process.execPath, [BIN, '--version'], { encoding: 'utf8' }).trim();
  assert.equal(out, '0.1.2');
});

test('sample + validate + fix roundtrip offline', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ft1099-cli-'));
  const sampleCsv = path.join(tmp, 'dirty.csv');
  const outDir = path.join(tmp, 'clean');

  execFileSync(process.execPath, [BIN, 'sample', '--out', sampleCsv], { encoding: 'utf8' });
  assert.ok(fs.existsSync(sampleCsv));

  // Dirty demo has intentional blocking errors -> exit code 1
  let exitCode = 0;
  let jsonOut = '';
  try {
    jsonOut = execFileSync(process.execPath, [BIN, 'validate', sampleCsv, '--json'], { encoding: 'utf8' });
  } catch (err) {
    exitCode = err.status ?? 1;
    jsonOut = err.stdout ?? '';
  }
  assert.equal(exitCode, 1);
  const parsed = JSON.parse(jsonOut);
  assert.equal(parsed.summary.totalRows, 280);
  assert.ok(parsed.summary.scientificNotationCount >= 2);
  assert.ok(parsed.summary.splitInvoiceThresholdCrossCount >= 1);

  execFileSync(process.execPath, [BIN, 'fix', sampleCsv, '--out', outDir, '--zip'], { encoding: 'utf8' });
  assert.ok(fs.existsSync(path.join(outDir, 'batch-manifest.csv')));
  assert.ok(fs.existsSync(path.join(outDir, 'w9-chase-checklist.csv')));
  assert.ok(fs.existsSync(path.join(outDir, 'formtidy-iris-batches.zip')));
  assert.ok(fs.existsSync(path.join(outDir, 'upload-250')));
  assert.ok(fs.existsSync(path.join(outDir, 'batches-100')));

  const zipBuf = fs.readFileSync(path.join(outDir, 'formtidy-iris-batches.zip'));
  assert.equal(zipBuf[0], 0x50); // 'P'
  assert.equal(zipBuf[1], 0x4b); // 'K'
  assert.equal(zipBuf[2], 0x03);
  assert.equal(zipBuf[3], 0x04);

  // PII-safe --summary mode outputs summary without leaking 9-digit TINs
  let sumExit = 0;
  let sumOut = '';
  try {
    sumOut = execFileSync(process.execPath, [BIN, 'validate', sampleCsv, '--summary'], { encoding: 'utf8' });
  } catch (err) {
    sumExit = err.status ?? 1;
    sumOut = err.stdout ?? '';
  }
  assert.equal(sumExit, 1);
  assert.ok(sumOut.includes('PII-Safe Pre-Flight Audit Summary'));
  assert.ok(sumOut.includes('https://formtidy1099.com/'));
  assert.ok(!/\b\d{9}\b/.test(sumOut), 'summary must not leak raw 9-digit TINs');

  fs.rmSync(tmp, { recursive: true, force: true });
});
