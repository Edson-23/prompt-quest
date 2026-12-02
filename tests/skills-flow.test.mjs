import test from 'node:test';
import assert from 'node:assert/strict';
import {startApp} from '../js/app.js';
import {CONTENT} from '../js/contenido.js';
import {createDocument} from './helpers/dom.mjs';

for(const desktop of [false,true]) test(`Skills: decisiones, pistas tras fallo, herramientas completas y una graduación (${desktop?'laptop':'celular'})`,async()=>{
 const dom=createDocument({desktop}); let calls=0;
 const app=startApp({...dom,fetch:async()=>{calls++;return new Response('',{status:503});}});
 const $=id=>dom.nodes.get(id), click=id=>$(id).emit('click'), {state}=app.game;
 for(const mission of app.game.missions.slice(0,9)) state.completed.add(mission.id);
 app.transicion.begin();
 assert.equal(state.milestonePhase,'congratulations');
 assert.equal(app.mapa.openMission(9),false);
 await click('skills-message-next'); assert.equal(state.graduationSeen,true);
 assert.equal(state.milestonePhase,'graduation');
 await click('return-game'); assert.equal(state.milestonePhase,'skills-welcome');
 assert.equal(app.mapa.openMission(9),false);
 await click('skills-message-bubble'); assert.equal(state.milestonePhase,'done');
 assert.equal(app.mapa.openMission(9),true);
 if(desktop) await click('mail-notification');
 await click('new-mail'); await click('start-prompt');
 assert.equal($('decision-editor').hidden,false); assert.equal($('prompt-entry').hidden,true);
 assert.equal($('prompt').disabled,true);
 assert.equal($('result-hint').disabled,true);
 await $('prompt-form').emit('submit'); assert.equal($('input-error').hidden,false);
 assert.equal(state.completed.has('4.1'),false); assert.equal(calls,0);
 const fieldsets=$('decision-editor').children.slice(1);
 for(const fieldset of fieldsets) {
  assert.equal(fieldset.children[0].tagName,'LEGEND');
  assert.equal(fieldset.children.length,4);
 }
 async function choose(choices) {
  for(const [i,choice] of choices.entries()) {
   const inputs=fieldsets[i].children.slice(1).map(label=>label.children[0]);
   for(const input of inputs) input.checked=input.value===choice;
   await inputs.find(input=>input.checked).emit('change');
  }
 }
 await choose(['none','prompt','none']);
 assert.equal(state.history.size,0); // Seleccionar nunca ejecuta automáticamente.
 await $('prompt-form').emit('submit');
 assert.equal(state.completed.has('4.1'),false); assert.equal(calls,0);
 assert.equal($('result-hint').disabled,false);
 await click('result-hint'); assert.equal($('hint').children[0].children[1].textContent,CONTENT.es.missions[9].hints[0]);
 for(const [i,item] of $('criteria').children.entries()) assert.equal(item.children[1].children[2].textContent,CONTENT.es.missions[9].situations[i].no);
 await click('retry-prompt'); await choose(['prompt','skill','skill']);
 await $('prompt-form').emit('submit'); assert.equal(state.completed.has('4.1'),true); assert.equal(calls,0);
 for(const [i,item] of $('criteria').children.entries()) {
  assert.equal(item.children[1].children[2].hidden,false);
  assert.equal(item.children[1].children[2].textContent,CONTENT.es.missions[9].situations[i].yes);
 }
 for(const index of [10,11]) {
  await click('next-mission'); assert.equal(app.game.mission.id,CONTENT.es.missions[index].id);
  if(desktop) await click('mail-notification');
  await click('new-mail'); await click('start-prompt');
  assert.equal($('decision-editor').hidden,true); assert.equal($('prompt').disabled,false);
  $('prompt').value='Hola.'; await $('prompt').emit('input'); await $('prompt-form').emit('submit');
  assert.equal(state.completed.has(app.game.mission.id),false);
  await click('retry-prompt');
  $('prompt').value=app.game.mission.reference; await $('prompt').emit('input'); await $('prompt-form').emit('submit');
  assert.equal(state.completed.has(app.game.mission.id),true);
  assert.equal(state.portfolio.get(app.game.mission.id).kind,'tool');
  assert.equal(state.portfolio.get(app.game.mission.id).prompt,app.game.mission.reference);
  assert.equal($('skills-message-screen').hidden,true); assert.equal($('portfolio-screen').hidden,true);
 }
 assert.equal(calls,4); assert.equal(state.completed.size,12);
 assert.equal($('response-text').className,'skill-file'); assert.equal($('response-text').getAttribute('tabindex'),'0');
 await click('open-portfolio'); assert.equal($('portfolio-items').children.length,3);
 const file=$('portfolio-items').children[2].children[3];
 assert.equal(file.className,'skill-file'); assert.equal(file.textContent,CONTENT.es.missions[11].reference);
 assert.equal($('graduation-message').hidden,true);
 app.transicion.begin(); assert.equal(state.milestonePhase,'done'); assert.equal($('skills-message-screen').hidden,true);
 await click('return-game');
 assert.equal(app.mapa.openMission(8),true);
 if(desktop) await click('mail-notification');
 await click('new-mail'); await click('start-prompt');
 $('prompt').value=CONTENT.es.missions[8].reference+' Muestra un caso concreto.';
 await $('prompt').emit('input'); await $('prompt-form').emit('submit');
 assert.equal($('skills-message-screen').hidden,true); assert.equal($('view-graduation').hidden,true);
});
