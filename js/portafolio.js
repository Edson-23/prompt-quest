import { isPromptingComplete } from './progreso.js';
import { createReferenceTable } from './respuestas.js';
import { CONTENT } from './contenido.js';

export function recordWork(game, prompt, evaluation) {
  const { state, mission } = game;
  if (!evaluation.passed) return;
  state.portfolio.set(mission.id, {
    kind:mission.portfolioKind || 'work', artifact:mission.artifact, title:mission.title, client:mission.client, prompt, response:mission.reference,
    ...(mission.referenceFormat ? {referenceFormat:mission.referenceFormat} : {}),
    total:evaluation.results.length, count:evaluation.results.filter(result => result.passed).length
  });
}

export function createPortfolioController(game, { document, onReturn, onGraduationContinue }) {
  const { ui, missions } = CONTENT[game.language];
  const { state } = game;
  const $ = id => document.getElementById(id);
  function renderPortfolio(graduation) {
    $('open-map').hidden = graduation;
    $('return-game').textContent = graduation ? ui.continue : ui.returnGame;
    $('portfolio-title').textContent = graduation ? ui.graduationTitle : ui.portfolioTitle;
    $('graduation-message').hidden = !graduation;
    $('portfolio-empty').hidden = state.portfolio.size > 0;
    const items = [];
    for (const work of state.portfolio.values()) {
      const item = document.createElement('details');
      item.className = 'portfolio-work';
      const summary = document.createElement('summary');
      summary.textContent = (work.kind === 'tool' ? ui.toolLabel + ' · ' : '') + work.title + ' · ' + work.count + ' / ' + work.total;
      const client = document.createElement('p');
      client.className = 'small muted';
      client.textContent = work.client;
      item.append(summary, client);
      for (const [label, text] of [[work.kind === 'tool' ? (work.artifact ? ui.yourTool : ui.decisionWorkLabel) : ui.yourPrompt, work.prompt], [ui.fixedResponse, work.response]]) {
        const heading = document.createElement('h3');
        heading.textContent = label;
        const tabular = label === ui.fixedResponse && work.referenceFormat === 'table';
        const content = tabular ? createReferenceTable(document, text, work.title) : document.createElement('pre');
        if (!tabular) content.textContent = text;
        if (!tabular && work.artifact === 'file') {
          content.className = 'skill-file'; content.setAttribute('tabindex','0');
          content.setAttribute('role','region'); content.setAttribute('aria-label',label);
        }
        item.append(heading, content);
      }
      items.push(item);
    }
    $('portfolio-items').replaceChildren(...items);
  }
  function showPortfolio(graduation = false) {
    if (graduation && (!isPromptingComplete(game) || state.graduationSeen)) return;
    if (graduation) state.graduationSeen = true;

    $('level-map-screen').hidden = true;
    renderPortfolio(graduation);
    document.body.classList.remove('in-game');
    $('portfolio-screen').hidden = false;
    $('portfolio-title').focus();
  }
  function bindEvents() {
    $('open-portfolio').addEventListener('click', () => showPortfolio());
    $('view-graduation').addEventListener('click', () => showPortfolio(true));
    $('return-game').addEventListener('click', () => {
      if (state.milestonePhase === 'graduation') { onGraduationContinue(); return; }
      $('portfolio-screen').hidden = true;
      document.body.classList.add('in-game');
      onReturn(document.body.dataset.missionScreen);
    });
  }
  return { renderPortfolio, showPortfolio, bindEvents };
}
