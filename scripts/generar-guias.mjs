import { readFile, writeFile } from 'node:fs/promises';
const base = new URL('../', import.meta.url);
const guides = JSON.parse(await readFile(new URL('guias.json', base), 'utf8'));
const ids = new Set();
for (const guide of guides) {
  if (!/^[a-z-]+$/.test(guide.id) || ids.has(guide.id)) throw new Error('Identificador no válido o repetido');
  ids.add(guide.id);
  for (const key of ['title', 'category', 'summary', 'verify', 'escalate', 'response', 'source']) {
    if (typeof guide[key] !== 'string' || !guide[key].trim()) throw new Error(`Campo ${key} pendiente en ${guide.id}`);
  }
  for (const key of ['questions', 'steps']) {
    if (!Array.isArray(guide[key]) || !guide[key].length || guide[key].some(item => typeof item !== 'string' || !item.trim())) throw new Error(`Lista ${key} no válida`);
  }
  const source = new URL(guide.source);
  if (source.protocol !== 'https:' || !['support.microsoft.com', 'support.google.com'].includes(source.hostname)) throw new Error('Fuente no oficial');
  const content = `# ${guide.title}\n\n${guide.summary}\n\n## Antes de empezar, pregunta\n\n${guide.questions.map(q => `- ${q}`).join('\n')}\n\n## Paso a paso\n\n${guide.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n## Cómo comprobar el resultado\n\n${guide.verify}\n\n## Cuándo escalar\n\n${guide.escalate}\n\n## Respuesta que puedes adaptar\n\n${guide.response}\n\n## Fuente de consulta\n\n[Ayuda oficial](${guide.source}). Los pasos concretos dependen del servicio, sistema y versión.\n\n[Volver al índice](../README.md)\n`;
  const path = new URL(`guias/${guide.id}.md`, base);
  if (process.argv.includes('--check')) {
    if (await readFile(path, 'utf8') !== content) throw new Error(`${guide.id}.md está desactualizada`);
  } else await writeFile(path, content);
}
console.log(`${guides.length} guías ${process.argv.includes('--check') ? 'comprobadas' : 'generadas'}.`);
