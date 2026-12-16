// Reproduce installed dependency license/NOTICE text in the distributed demo.
import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
const seen = new Set();
const sections = ['AlgoSequence third-party notices\n\nOriginal project code is private. The licenses below apply only to the identified upstream packages. No insurer files, satellite datasets or question-bank license is granted by these notices.'];
for (const [path, entry] of Object.entries(lock.packages || {}).sort()) {
  if (!path.startsWith('node_modules/') || entry.dev || !existsSync(join(path, 'package.json'))) continue;
  const pkg = JSON.parse(readFileSync(join(path, 'package.json'), 'utf8'));
  const identity = `${pkg.name}@${pkg.version}`;
  if (seen.has(identity)) continue;
  seen.add(identity);
  const files = readdirSync(path).filter(name => /^(licen[cs]e|copying|notice)([.\-_]|$)/i.test(name));
  const texts = files.flatMap(name => {
    try { return [`--- ${name} ---\n${readFileSync(join(path, name), 'utf8')}`]; }
    catch { return []; }
  });
  sections.push(`\n${'='.repeat(72)}\n${identity}\nDeclared license: ${typeof pkg.license === 'string' ? pkg.license : 'See upstream terms'}\n${texts.join('\n\n') || 'No standalone license text included in the installed package; consult its upstream distribution.'}`);
}
mkdirSync('public', {recursive: true});
writeFileSync('public/THIRD_PARTY_NOTICES.txt', sections.join('\n\n')+'\n');
console.log(`Collected notices for ${seen.size} installed production dependencies.`);
