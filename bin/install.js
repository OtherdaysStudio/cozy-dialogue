#!/usr/bin/env node
'use strict';

// Installs the cozy-dialogue Claude skill into the user's Claude config dir.
// Runnable via:  npx github:OtherdaysStudio/cozy-dialogue

const fs = require('fs');
const os = require('os');
const path = require('path');

const SKILL_NAME = 'cozy-dialogue';
const pkgRoot = path.resolve(__dirname, '..');

// Files/dirs that make up the runtime skill (the CSV + evals are repo-only docs).
const MANAGED = ['SKILL.md', 'references'];

function configDir() {
  const override = process.env.CLAUDE_CONFIG_DIR;
  if (override && override.trim()) return path.resolve(override.trim());
  return path.join(os.homedir(), '.claude');
}

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function main() {
  const target = path.join(configDir(), 'skills', SKILL_NAME);
  const existed = fs.existsSync(target);

  for (const item of MANAGED) {
    const src = path.join(pkgRoot, item);
    if (!fs.existsSync(src)) continue;
    const dst = path.join(target, item);
    fs.rmSync(dst, { recursive: true, force: true }); // clean replace, no stale files
    copyRecursive(src, dst);
  }

  const tick = '✓';
  console.log('');
  console.log('  🌿  cozy-dialogue ' + (existed ? 'updated' : 'installed') + ' ' + tick);
  console.log('      → ' + target);
  console.log('');
  console.log('  Restart Claude Code if it is open, then:');
  console.log('    • type  /cozy-dialogue');
  console.log('    • or just ask for cozy, Animal-Crossing-style dialogue');
  console.log('');
}

try {
  main();
} catch (err) {
  console.error('cozy-dialogue install failed: ' + (err && err.message ? err.message : err));
  process.exit(1);
}
