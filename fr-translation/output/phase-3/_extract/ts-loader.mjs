// Module hooks so plain node can import the site's data modules (.ts with extensionless relative imports,
// JSON imports without attributes, `astro/zod`). Type annotations are stripped by node itself (node >= 23.6).
// Used only by the phase-3 extractors; it never writes anything.
import { registerHooks } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

registerHooks({
  resolve(specifier, context, next) {
    if ((specifier.startsWith('./') || specifier.startsWith('../')) && context.parentURL?.startsWith('file:')) {
      const base = new URL(specifier, context.parentURL);
      const p = fileURLToPath(base);
      if (!existsSync(p) || !/\.[a-z]+$/i.test(p)) {
        for (const ext of ['.ts', '.mjs', '.js', '/index.ts']) {
          if (existsSync(p + ext)) return { url: pathToFileURL(p + ext).href, shortCircuit: true };
        }
      }
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url.startsWith('file:') && url.endsWith('.json')) {
      const src = readFileSync(fileURLToPath(url), 'utf8');
      return { format: 'module', source: `export default ${src};`, shortCircuit: true };
    }
    return next(url, context);
  },
});
