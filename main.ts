// Good Girl, Inspired: A Kitchen Perfumery Recipe (Node 22, stdlib only).
// Writes one beginner DIY recipe, built only from the seven public
// notes, to entry.txt in the output directory the grader provides.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = [
  'Good Girl, Inspired — a 50 g kitchen-bench batch (20% parfum).',
  'Weigh the fragrance oils/absolutes: vanilla 2.4 g, tuberose 2.0 g,',
  'jasmine sambac 1.6 g, tonka bean 1.4 g, almond 1.2 g, coffee 0.8 g,',
  'cacao 0.6 g (10.0 g total), plus 40.0 g perfumer\u2019s alcohol as carrier.',
  'In a clean glass bottle on a 0.1 g scale, add vanilla, tonka and cacao',
  'first, then tuberose and jasmine sambac, then almond and coffee last so',
  'the bright opening stays on top. Pour in the alcohol, cap, and shake',
  'gently for one minute. Macerate in a cool, dark cupboard for 4 weeks:',
  'shake once daily in week 1, then weekly. Rest 48 hours, filter through',
  'a coffee filter into a spray bottle, and label with the date.',
  'Safety: patch-test one dab on the inner elbow and wait 24 hours; stop',
  'if it itches or reddens. Keep off broken skin and eyes, away from',
  'flames (flammable), and never ingest. The almond-coffee opening,',
  'tuberose-jasmine heart and tonka-cacao-vanilla base mirror its shape;',
  'inspired-by only.',
].join(' ');

if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`expected 1-1000 characters, got ${recipe.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe + '\n', 'utf8');
console.log(`recipe written (${recipe.length} characters)`);
