#!/usr/bin/env node

import { spawn } from 'node:child_process';
import { mkdir, readdir, stat } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../photos', import.meta.url));
const OUTPUT = fileURLToPath(new URL('../public/assets/photography-thumbnails', import.meta.url));
const concurrency = Math.max(1, Number(process.env.CONCURRENCY) || 6);

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let stderr = '';
    child.stderr.on('data', (chunk) => (stderr += chunk.toString()));
    child.on('close', (code) => code === 0 ? resolve() : reject(new Error(`${command} exited ${code}: ${stderr.trim()}`)));
    child.on('error', reject);
  });
}

async function listFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await listFiles(path));
    else if (entry.isFile() && /\.(jpe?g)$/i.test(entry.name)) files.push(path);
  }
  return files;
}

async function main() {
  const sourceFiles = await listFiles(ROOT);
  let cursor = 0;
  let completed = 0;
  let sourceBytes = 0;
  let thumbnailBytes = 0;

  for (const source of sourceFiles) sourceBytes += (await stat(source)).size;

  async function worker() {
    while (cursor < sourceFiles.length) {
      const source = sourceFiles[cursor++];
      const key = relative(ROOT, source).split('\\').join('/');
      const thumbnail = join(OUTPUT, key);
      await mkdir(dirname(thumbnail), { recursive: true });
      await run('sips', ['-Z', '900', '-s', 'format', 'jpeg', '-s', 'formatOptions', '68', source, '--out', thumbnail]);
      thumbnailBytes += (await stat(thumbnail)).size;
      completed++;
      console.log(`[${completed}/${sourceFiles.length}] ${key}`);
    }
  }

  await Promise.all(Array.from({ length: concurrency }, worker));
  console.log(`Generated ${completed} thumbnails: ${(sourceBytes / 1024 / 1024).toFixed(1)} MB originals → ${(thumbnailBytes / 1024 / 1024).toFixed(1)} MB thumbnails`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
