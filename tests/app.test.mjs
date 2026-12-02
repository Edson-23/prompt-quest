import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../js/app.js';
import { CONTENT } from '../js/contenido.js';
import { createDocument } from './helpers/dom.mjs';
import { prompts } from './helpers/prompts.mjs';
for (const desktop of [false,true]) test(`módulos conectados: bienvenida, nueve misiones y graduación, mapa y portafolio (${desktop ? 'laptop' : 'celular'})`,async()=>{
  const dom = createDocument({ desktop });
  let calls = 0;
  const app = startApp({ ...dom, fetch:async()=>{ calls++; return new Response('',{status:503}); } });
  const $ = id => dom.nodes.get(id), click = id => $(id).emit('click');
  await click('start-day');
  for (const message of CONTENT.es.welcome) {
    assert.equal($('welcome-message').textContent,message); await click('welcome-next');
  }
  assert.equal(dom.document.body.classList.contains('in-game'),true);
  for (let index=0;index<9;index++) {
    if (desktop || index===0) await click('mail-notification');
    await click('new-mail');
    if (!desktop && index===0) await click('read-client');
    assert.equal($('brief').textContent,CONTENT.es.missions[index].brief);
    if(index===4) assert.equal(dom.document.querySelector('[data-copy="level"]').textContent,'Nivel 2 · Misión 2.2 de 3');
    await click('start-prompt');
    if (index===0) {
      $('prompt').value='Dame comida'; await $('prompt').emit('input'); await $('prompt-form').emit('submit');
      assert.equal($('next-mission').hidden,true);
      await click('result-hint'); assert.equal($('hint').children.length,1);
      await click('retry-prompt'); assert.equal($('prompt').value,'Dame comida');
    }
    $('prompt').value=prompts[index]; await $('prompt').emit('input'); await $('prompt-form').emit('submit');
    assert.equal(app.game.state.completed.size,index+1);
    assert.equal($('response-text').textContent,CONTENT.es.missions[index].reference);
    assert.equal(dom.document.body.dataset.missionScreen,'results');
    if(index<8) { assert.equal($('graduation-message').hidden,true); await click('open-portfolio'); }
    else {
      assert.equal($('skills-message-screen').hidden,false);
      assert.equal($('skills-message-text').textContent,CONTENT.es.milestones.congratulations);
      assert.equal($('portfolio-screen').hidden,true);
      await click('skills-message-bubble');
      assert.equal($('portfolio-screen').hidden,false); assert.equal($('graduation-message').hidden,false); assert.equal($('portfolio-title').textContent,CONTENT.es.ui.graduationTitle); }
    assert.equal($('portfolio-items').children.length,index+1);
    await click('return-game'); assert.equal(dom.document.body.dataset.missionScreen,'results');
    if(index===8) {
      assert.equal($('skills-message-screen').hidden,false);
      assert.equal($('skills-message-text').textContent,CONTENT.es.milestones.skillsWelcome);
      assert.equal(app.game.state.skillsIntroSeen,false);
      await click('skills-message-next');
      assert.equal($('level-map-screen').hidden,false);
      assert.equal(app.game.state.skillsIntroSeen,true);
    }
    if (index<8) {
      await click('next-mission');
      if (index===2 || index===5) {
        assert.equal($('level-map-screen').hidden,false);
        assert.equal(app.mapa.openMission(index+1),true);
      }
    }
  }
  assert.equal(app.game.state.graduationSeen,true);
  assert.equal($('next-mission').hidden,false);
  app.portafolio.showPortfolio(true);
  await click('open-portfolio');
  assert.equal($('graduation-message').hidden,true);
  assert.equal($('portfolio-items').children.length,9);
  await click('return-game'); await click('open-portfolio'); await click('open-map');
  assert.equal($('level-map-screen').hidden,false);
  await click('map-back'); assert.equal($('portfolio-screen').hidden,false);
  assert.equal(calls,5);
});

test('el mapa anuncia los bloqueos y sus botones no permiten saltar misiones',async()=>{
 const dom=createDocument(), app=startApp({...dom,fetch:async()=>new Response('',{status:503})});
 app.mapa.showMap();
 const list=dom.nodes.get('level-map-list');
 const buttonAt=(level,index)=>list.children[level].children[1].children[index].children[0];
 assert.equal(buttonAt(0,1).getAttribute('aria-disabled'),'true');
 assert.equal(buttonAt(1,0).getAttribute('aria-disabled'),'true');
 assert.ok(buttonAt(0,1).getAttribute('aria-describedby'));
 await buttonAt(0,1).emit('click');
 assert.equal(app.game.state.missionIndex,0);
 assert.equal(dom.nodes.get('level-map-screen').hidden,false);
 app.game.state.completed.add('menu-semanal'); app.mapa.renderMap();
 assert.equal(buttonAt(0,1).getAttribute('aria-disabled'),'false');
 await buttonAt(0,1).emit('click');
 assert.equal(app.game.mission.id,'1.2');
 assert.equal(dom.nodes.get('level-map-screen').hidden,true);
});
