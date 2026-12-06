import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));

export const ROOT_DIR = resolve(currentDir, '..', '..');

export const resolveFromRoot = (target) =>
  target === ':memory:' ? target : resolve(ROOT_DIR, target);