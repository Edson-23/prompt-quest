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
