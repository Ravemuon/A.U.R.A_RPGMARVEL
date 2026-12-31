import { cp, copyFile, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputDir = path.join(projectRoot, 'dist');

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });
await copyFile(path.join(projectRoot, 'index.html'), path.join(outputDir, 'index.html'));
await cp(path.join(projectRoot, 'public'), outputDir, { recursive: true });

console.log('A.U.R.A. pronta para publicação em ./dist');
