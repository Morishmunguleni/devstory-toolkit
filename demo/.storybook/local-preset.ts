
import { fileURLToPath } from 'node:url';

export function previewAnnotations(entry: string[] = []) {
  return [
    ...entry,
    fileURLToPath(new URL('../dist/preview.js', import.meta.url)),
  ];
}

export function managerEntries(entry: string[] = []) {
  return [
    ...entry,
    fileURLToPath(new URL('../dist/manager.js', import.meta.url)),
  ];
}

export * from '../src/preset';
