const articles = document.querySelector('#articles');
const search = document.querySelector('#search');
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function node(tag, text, className) { const result = document.createElement(tag); if (text) result.textContent = text; if (className) result.className = className; return result; }
function list(title, entries, ordered = false) {
  const section = node('section'); section.append(node('h4', title));
  const items = node(ordered ? 'ol' : 'ul');
  entries.forEach(text => items.append(node('li', text))); section.append(items); return section;
}
try {
  const response = await fetch('./guias.json');
  if (!response.ok) throw new Error('No disponible');
  const guides = await response.json();
  function render() {
    const term = normalize(search.value.trim());
    const matches = guides.filter(guide => normalize([guide.title, guide.category, guide.summary, ...guide.questions, ...guide.steps].join(' ')).includes(term));
    const elements = matches.map(guide => {
      const article = node('details'); article.id = guide.id;
      const summary = node('summary'); summary.append(node('small', guide.category), node('h3', guide.title), node('p', guide.summary));
      const body = node('div', '', 'article-body');
      body.append(list('Antes de empezar, pregunta', guide.questions), list('Paso a paso', guide.steps, true));
      body.append(node('h4', 'Cómo comprobar el resultado'), node('p', guide.verify), node('h4', 'Cuándo escalar'), node('p', guide.escalate), node('h4', 'Una respuesta que puedes adaptar'), node('p', guide.response, 'response'));
      const links = node('div', '', 'article-links');
      const markdown = node('a', 'Versión en Markdown ↗'); markdown.href = `https://github.com/Nedrissa/guias-soporte/blob/main/guias/${guide.id}.md`;
      const source = node('a', 'Ayuda oficial ↗'); source.href = guide.source;
      links.append(markdown, source); body.append(links); article.append(summary, body); return article;
    });
    articles.replaceChildren(...elements);
    document.querySelector('#count').textContent = `${matches.length} de ${guides.length} guías`;
    document.querySelector('#no-results').hidden = matches.length > 0;
  }
  search.addEventListener('input', render); render();
} catch { document.querySelector('#load-error').hidden = false; }
