import { CONTENT } from './contenido.js';
import { isPromptingComplete } from './progreso.js';

// La graduación cierra prompting; Skills continúa la misma sesión en memoria.
export function createMilestoneController(game, {document, portafolio, mapa}) {
  const {state}=game, messages=CONTENT[game.language].milestones;
  const $=id=>document.getElementById(id);
  function show(phase) {
    state.milestonePhase=phase;
    $('skills-message-text').textContent=phase==='congratulations'?messages.congratulations:messages.skillsWelcome;
    $('portfolio-screen').hidden=true; $('level-map-screen').hidden=true;
    document.body.classList.remove('in-game');
    $('skills-message-screen').hidden=false;
    $('skills-message-title').focus();
  }
  function begin() {
    if (!isPromptingComplete(game) || state.graduationSeen || state.milestonePhase!=='idle') return;
    $('view-graduation').hidden=true;
    show('congratulations');
  }
  function advance() {
    if (state.milestonePhase==='congratulations') {
      $('skills-message-screen').hidden=true;
      state.milestonePhase='graduation';
      portafolio.showPortfolio(true);
    } else if (state.milestonePhase==='graduation') show('skills-welcome');
    else if (state.milestonePhase==='skills-welcome') {
      state.skillsIntroSeen=true; state.milestonePhase='done';
      $('next-mission').hidden=false;
      $('skills-message-screen').hidden=true;
      mapa.showMap('mission');
    }
  }
  function bindEvents() {
    for (const id of ['skills-message-bubble','skills-message-next']) $(id).addEventListener('click',advance);
  }
  return {begin,advance,bindEvents};
}
