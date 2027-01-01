#!/usr/bin/env node
/**
 * SAMT AG — Automated Versioned Google Drive Backup (pre- or post-deploy)
 *
 * Usage:
 *   node scripts/backup-to-drive.mjs --label=en-launch-and-de-seo [--keep=5]
 *
 * What it does:
 * 1. Stages a clean snapshot of samt-ag-cloudflare/ (public/ minus heavy .mp4s, src/, scripts/, config files)
 *    plus a BACKUP_MANIFEST.txt with timestamp, file counts, and rollback instructions.
 * 2. Compresses it to a small (~3 MB) ZIP named samt-ag_YYYY-MM-DD_HHmm_<label>.zip.
 * 3. Uploads the ZIP to Google Drive: SAMT_AG_Website_Backups/Releases/ (ID: 17gDDpakv212p8mkO9cx6-IkkIiHltG1L).
 * 4. Automatically rotates older backups in Releases/ by moving any beyond --keep (default 5) to Drive Trash.
 *
 * Note: Heavy static MP4/VTT media assets are archived once in:
 *   SAMT_AG_Website_Backups/Media_Assets_Static/ (ID: 1j0qejtRpx1bi_q13EShlyug1pFM_2uCI)
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

const RELEASES_FOLDER_ID = '17gDDpakv212p8mkO9cx6-IkkIiHltG1L';
const MEDIA_FOLDER_ID = '1j0qejtRpx1bi_q13EShlyug1pFM_2uCI';

const args = process.argv.slice(2);
const labelArg = args.find(a => a.startsWith('--label='))?.split('=')[1] || 'snapshot';
const keepArg = Number(args.find(a => a.startsWith('--keep='))?.split('=')[1] || 5);
const outArg = args.find(a => a.startsWith('--out='))?.split('=')[1] || '';
const zipOnly = args.includes('--zip-only');
const safeLabel = labelArg.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '') || 'snapshot';
const keepCount = Number.isFinite(keepArg) && keepArg >= 1 ? Math.floor(keepArg) : 5;

const now = new Date();
const pad = (n) => String(n).padStart(2, '0');
const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}`;
const zipName = `samt-ag_${stamp}_${safeLabel}.zip`;

const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'samt-backup-'));
const stageDir = path.join(tmpRoot, 'stage');
const zipPath = outArg ? path.resolve(outArg, zipName) : path.join(tmpRoot, zipName);
if (outArg) fs.mkdirSync(path.resolve(outArg), { recursive: true });

let fileCount = 0;
function copyFiltered(src, dst, relBase = '') {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name);
    const d = path.join(dst, e.name);
    const rel = relBase ? `${relBase}/${e.name}` : e.name;
    if (e.isDirectory()) {
      if (e.name === 'node_modules' || e.name === '.git' || e.name === '.cloudflare') continue;
      copyFiltered(s, d, rel);
    } else if (e.isFile()) {
      if (/\.mp4$/i.test(e.name)) continue; // heavy MP4s stored once in Media_Assets_Static
      fs.copyFileSync(s, d);
      fileCount++;
    }
  }
}

try {
  // Stage public/, src/, scripts/ + root configs
  copyFiltered(path.join(PROJECT_ROOT, 'public'), path.join(stageDir, 'public'));
  copyFiltered(path.join(PROJECT_ROOT, 'src'), path.join(stageDir, 'src'));
  copyFiltered(path.join(PROJECT_ROOT, 'scripts'), path.join(stageDir, 'scripts'));
  for (const f of ['cloudflare.config.ts', 'package.json', 'vite.config.ts', 'README_FOR_IT.md']) {
    const srcFile = path.join(PROJECT_ROOT, f);
    if (fs.existsSync(srcFile)) {
      fs.copyFileSync(srcFile, path.join(stageDir, f));
      fileCount++;
    }
  }

  // Write BACKUP_MANIFEST.txt
  const htmlCount = fs.readdirSync(path.join(PROJECT_ROOT, 'public'), { recursive: true })
    .filter(p => String(p).toLowerCase().endsWith('.html')).length;
  const manifest = [
    `SAMT AG Website Backup Manifest`,
    `Archive: ${zipName}`,
    `Created (ISO): ${now.toISOString()}`,
    `Label: ${safeLabel}`,
    `Files in Archive (excl. .mp4): ${fileCount}`,
    `HTML Pages in public/: ${htmlCount}`,
    `Cloudflare Worker: samt-ag-preview (account: b0e50c415c24e728e0228405487aceac)`,
    `Latest Known Live Version ID: d946abc8-fb30-4a4c-b77d-a787fc128642 (prev rollback: f95a608a-41bb-437d-a48b-2558b10ecc6d)`,
    `Drive Releases Folder: https://drive.google.com/drive/folders/${RELEASES_FOLDER_ID}`,
    `Drive Static Media Folder: https://drive.google.com/drive/folders/${MEDIA_FOLDER_ID}`,
    ``,
    `Restore Instructions:`,
    `1. Quickest (5s): Cloudflare Dashboard -> Workers & Pages -> samt-ag-preview -> Deployments -> Rollback.`,
    `2. Full Off-Site Restore: Unzip this archive + copy MP4 files from Media_Assets_Static/ into public/assets/video/,`,
    `   then redeploy Worker + Static Assets (with explicit MIME types) and purge Cloudflare cache.`
  ].join('\n');
  fs.writeFileSync(path.join(stageDir, 'BACKUP_MANIFEST.txt'), manifest, 'utf8');

  console.log(`Compressing ${fileCount + 1} files -> ${zipName}...`);
  execFileSync('powershell.exe', [
    '-NoProfile', '-Command',
    `Compress-Archive -Path '${stageDir}\\*' -DestinationPath '${zipPath}' -CompressionLevel Optimal -Force`
  ], { stdio: 'inherit' });

  const sizeMb = (fs.statSync(zipPath).size / 1024 / 1024).toFixed(2);
  console.log(`ZIP_READY=${zipPath}`);
  console.log(`Archive created (${sizeMb} MB).`);

  if (zipOnly) {
    console.log(`Next: gdrive mutate upload "${zipPath}" --parent ${RELEASES_FOLDER_ID}`);
    process.exit(0);
  }

  console.log('Uploading to Google Drive Releases/ ...');
  const uploadOut = execFileSync('gdrive', ['mutate', 'upload', zipPath, '--parent', RELEASES_FOLDER_ID], { encoding: 'utf8' });
  console.log(uploadOut.trim());

  // Rotate older releases beyond keepCount
  const listRaw = execFileSync('gdrive', ['readonly', 'ls', RELEASES_FOLDER_ID, '--json'], { encoding: 'utf8' });
  const items = JSON.parse(listRaw)
    .filter(it => it.name && it.name.startsWith('samt-ag_') && it.name.endsWith('.zip'))
    .sort((a, b) => (b.createdTime || '').localeCompare(a.createdTime || ''));

  console.log(`Releases currently in Drive: ${items.length} (keep=${keepCount})`);
  for (const old of items.slice(keepCount)) {
    console.log(`Rotating out old backup -> Trash: ${old.name} (${old.id})`);
    execFileSync('gdrive', ['mutate', 'trash', old.id], { stdio: 'inherit' });
  }
} finally {
  fs.rmSync(tmpRoot, { recursive: true, force: true });
}
