/** What the tests share. They open small pages of their own in Chromium, with the built kit at /__curved/. */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

export const here = dirname(fileURLToPath(import.meta.url));
const kit = process.env.KIT ?? join(here, '../../skills/curved-3d/kit');

export const launch = () => chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });

export const wire = (target) =>
  target.route('**/__curved/*', (route) => route.fulfill({ contentType: 'text/javascript', body: readFileSync(join(kit, route.request().url().split('/').pop()), 'utf8') }));
