// Registers a module hook so tests can import repo modules the way Next does:
// `@/` maps to the repo root, extensionless imports resolve to `.js`, and
// `.js` files inside the repo load as ES modules (the repo has no "type": "module").
import { register } from 'node:module';

register('./hooks.mjs', import.meta.url);
