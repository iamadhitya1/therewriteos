// Copies dist/ CONTENTS + vercel.json + .vercel/project.json
// into ../../rewriteos-deploy/ (sibling of therewriteos/) so index.html is at the root.
// Deploy from there to avoid Vercel's git-author block on Hobby plan.

import { cpSync, rmSync, mkdirSync, existsSync, copyFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT      = join(__dirname, '..');                        // therewriteos/rewrite-os/
const DEPLOY    = join(ROOT, '..', '..', 'rewriteos-deploy');   // C:/Users/adhit/rewriteos-deploy/

// Clean deploy dir
if (existsSync(DEPLOY)) rmSync(DEPLOY, { recursive: true, force: true });
mkdirSync(DEPLOY, { recursive: true });

// Copy dist/ CONTENTS to root of deploy dir (so index.html is at root)
cpSync(join(ROOT, 'dist'), DEPLOY, { recursive: true });

// Copy vercel.json
copyFileSync(join(ROOT, 'vercel.json'), join(DEPLOY, 'vercel.json'));

// Copy .vercel/project.json (links to the right Vercel project)
const vercelProjectSrc = join(ROOT, '.vercel', 'project.json');
if (existsSync(vercelProjectSrc)) {
  mkdirSync(join(DEPLOY, '.vercel'), { recursive: true });
  copyFileSync(vercelProjectSrc, join(DEPLOY, '.vercel', 'project.json'));
} else {
  console.warn('⚠️  .vercel/project.json not found — run `vercel link` inside therewriteos/rewrite-os/ first.');
}

console.log('✅  rewriteos-deploy/ is ready. Now run:');
console.log('    cd ..\\..\\rewriteos-deploy');
console.log('    vercel --prod');
