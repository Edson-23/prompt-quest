import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { CONTENT, getMissionCriteria } from '../js/contenido.js';
import { evaluatePrompt, createEvaluator } from '../js/evaluacion.js';
import { createGame } from '../js/app.js';
import { prompts } from './helpers/prompts.mjs';
const source=(await readFile(new URL('../docs/specs/MISIONES_NIVEL_3.txt',import.meta.url),'utf8')).replace(/\r\n/g,'\n');
for(const item of CONTENT.es.missions.filter(m=>m.level===3)) {
 test(`${item.id}: contenido y criterios exactos del documento`,()=>{
  const section=source.split('MISIÓN '+item.id+' · ')[1].split('MISIÓN ')[0];
  assert.ok(section.includes('"'+item.brief+'"'));
  assert.ok(section.includes(item.reference));
  assert.ok(section.includes('Criterios obligatorios: '+item.required.join(', ')+'.'));
  assert.ok(section.includes('Criterios opcionales: '+item.optional.join(', ')+'.'));
  assert.equal(item.hints.length,3);
  for(const hint of item.hints) assert.ok(section.includes(hint));
  for(const [id,definition] of Object.entries(item.definitions)) {
   const label=id[0].toUpperCase()+id.slice(1);
   assert.ok(section.includes(label+': '+definition)||section.includes(label+' (opcional): '+definition));
  }
  for(const words of Object.values(item.detectionWords)) for(const word of words) assert.ok(section.includes('"'+word+'"'));
 });
}

test('restricciones es opcional en 3.2 y 3.3',()=>{
 for(const index of [7,8]) {
  const mission=CONTENT.es.missions[index], criteria=getMissionCriteria(mission);
  assert.ok(!mission.required.includes('restricciones'));
  const text=index===7 ? prompts[index].split(' No inventes')[0] : prompts[index].split(' Usa solo')[0];
  const result=evaluatePrompt(text,mission,criteria);
  assert.equal(result.results.find(c=>c.id==='restricciones').passed,false);
  assert.equal(result.passed,true);
 }
});

test('3.3 no se aprueba sin ejemplo; el aviso es exactamente el solicitado',async()=>{
 const game=createGame(); game.mission=CONTENT.es.missions[8]; game.criteria=getMissionCriteria(game.mission);
 const text='Resume mis apuntes de bases de datos para el examen del viernes en una sección por tema con viñetas.';
 const incomplete=evaluatePrompt(text,game.mission);
 assert.equal(incomplete.passed,false);
 assert.equal(incomplete.results.find(c=>c.id==='ejemplo').no,'Falta un ejemplo de cómo debe verse una sección');
 assert.equal(evaluatePrompt(text+' Muestra un caso concreto como modelo de una sección.',game.mission).passed,true);
 const criterios=Object.fromEntries(game.criteria.map(c=>[c.id,c.id!=='ejemplo']));
 const comentarios=Object.fromEntries(game.criteria.map(c=>[c.id,'Comentario general.']));
 const evaluate=createEvaluator(game,{location:{protocol:'https:'},fetch:async()=>Response.json({criterios,comentarios,retroalimentacion:'Completa el modelo.'})});
 const ai=await evaluate(text);
 assert.equal(ai.ai,true); assert.equal(ai.passed,false);
 assert.equal(ai.results.find(c=>c.id==='ejemplo').feedback,'Falta un ejemplo de cómo debe verse una sección');
});


test('la tabla tiene encabezados, cuatro filas y una región accesible para el scroll',async()=>{
 const { createReferenceTable }=await import('../js/respuestas.js');
 const { createDocument }=await import('./helpers/dom.mjs');
 const {document}=createDocument(), mission=CONTENT.es.missions[6];
 const content=createReferenceTable(document,mission.reference,mission.title);
 const [region,note]=content.children;
 assert.equal(region.getAttribute('tabindex'),'0'); assert.equal(region.getAttribute('role'),'region');
 assert.equal(region.getAttribute('aria-label'),mission.title);
 const [caption,head,body]=region.children[0].children;
 assert.equal(caption.textContent,mission.title);
 assert.deepEqual(head.children[0].children.map(c=>c.textContent),['Criterio','PostgreSQL','MongoDB']);
 assert.ok(head.children[0].children.every(c=>c.tagName==='TH'&&c.getAttribute('scope')==='col'));
 assert.equal(body.children.length,4);
 assert.ok(body.children.every(row=>row.children.length===3&&row.children[0].getAttribute('scope')==='row'));
 assert.ok(note.textContent.startsWith('Recomendación para el caso: PostgreSQL'));
});

test('no se puede mostrar graduación antes de completar las nueve misiones',async()=>{
 const {startApp}=await import('../js/app.js'); const {createDocument}=await import('./helpers/dom.mjs');
 const dom=createDocument(), app=startApp({...dom,fetch:async()=>new Response('',{status:503})});
 for(const mission of app.game.missions.slice(0,8)) app.game.state.completed.add(mission.id);
 app.portafolio.showPortfolio(true);
 assert.equal(dom.nodes.get('portfolio-screen').hidden,true);
 assert.equal(dom.nodes.get('graduation-message').hidden,true);
});
