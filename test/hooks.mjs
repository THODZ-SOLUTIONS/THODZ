import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT_URL = pathToFileURL(ROOT + path.sep).href;

function withExtension(fileUrl) {
  const file = fileURLToPath(fileUrl);
  if (path.extname(file) === '' && existsSync(file + '.js')) return fileUrl + '.js';
  return fileUrl;
}

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith('@/')) {
    const url = withExtension(new URL(specifier.slice(2), ROOT_URL).href);
    return nextResolve(url, context);
  }
  if ((specifier.startsWith('./') || specifier.startsWith('../')) && context.parentURL?.startsWith('file:')) {
    const url = withExtension(new URL(specifier, context.parentURL).href);
    return nextResolve(url, context);
  }
  return nextResolve(specifier, context);
}

export async function load(url, context, nextLoad) {
  if (
    url.startsWith(ROOT_URL) &&
    !url.includes('/node_modules/') &&
    url.endsWith('.js')
  ) {
    return nextLoad(url, { ...context, format: 'module' });
  }
  return nextLoad(url, context);
}
