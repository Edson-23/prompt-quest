import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { CONTENT, getMissionCriteria } from '../js/contenido.js';
import { evaluatePrompt, createEvaluator } from '../js/evaluacion.js';
import { createGame } from '../js/app.js';
import worker from '../src/index.js';
const skills = CONTENT.es.missions.filter(m=>m.level===4);

test('4.1: las 27 combinaciones solo aprueban con las tres decisiones correctas',()=>{
 const mission=skills[0];
 for(const A of ['prompt','skill','none']) for(const B of ['prompt','skill','none']) for(const C of ['prompt','skill','none']) {
  const answers={A,B,C}, result=evaluatePrompt(answers,mission);
  assert.equal(result.passed,A==='prompt'&&B==='skill'&&C==='skill');
  for(const [i,s] of mission.situations.entries()) assert.equal(result.results[i].feedback,answers[s.id]===s.correct?s.yes:s.no);
 }
 assert.equal(evaluatePrompt({},mission).passed,false);
});

test('4.1 nunca llama al servidor ni consume límite o caché',async()=>{
 const game=createGame(); game.mission=skills[0]; game.criteria=getMissionCriteria(game.mission);
 let calls=0;
 const evaluate=createEvaluator(game,{location:{protocol:'https:'},fetch:async()=>{calls++;throw Error('No debe solicitar IA');}});
 assert.equal((await evaluate({A:'none',B:'prompt',C:'none'})).passed,false);
 assert.equal((await evaluate({A:'prompt',B:'skill',C:'skill'})).passed,true);
 assert.equal(calls,0); assert.equal(game.state.requests.length,0); assert.equal(game.state.cache.size,0);
});

for(const mission of skills.slice(1)) test(`${mission.id}: datos coinciden con CONTENT y la referencia es un trabajo válido`,async()=>{
 const doc=(await readFile(new URL('../docs/CONTENT.md',import.meta.url),'utf8')).replace(/\r\n/g,'\n');
 for(const text of [mission.brief,mission.reference,...mission.hints,...Object.values(mission.definitions),...Object.values(mission.detectionWords).flat()]) assert.ok(doc.includes(text),text);
 assert.equal(evaluatePrompt('Hola.',mission).passed,false);
 assert.equal(evaluatePrompt(mission.reference,mission).passed,true);
 assert.equal(mission.hints.length,3);
});

test('4.3 exige un archivo real y señala encabezado, pasos o ejemplo faltantes',()=>{
 const mission=skills[2], reference=mission.reference;
 const cases=[
  [reference.replace(/^---[\s\S]*?\n---\n/,''),'formato','encabezado'],
  [reference.replace('name: resumen-reunion','name:'),'formato','encabezado'],
  [reference.replace('description: Convierte','description:\nConvierte'),'formato','encabezado'],
  [reference.replace(/# Pasos[\s\S]*?(?=# Ejemplo)/,''),'formato','pasos'],
  [reference.split('# Ejemplo')[0],'formato','Ejemplo'],
  [reference.replace(/Notas:.*\n/,''),'ejemplo','entrada'],
  [reference.split('Acta:')[0],'ejemplo','resultado']
 ];
 for(const [text,id,missing] of cases) {
  const result=evaluatePrompt(text,mission); assert.equal(result.passed,false);
  assert.match(result.results.find(c=>c.id===id).feedback,new RegExp(missing));
 }
 assert.equal(evaluatePrompt('Pide name: description: # Pasos # Ejemplo notas: acta: resumen-reunion convierte úsala cuando',mission).passed,false);
});

test('4.3: la descripción del encabezado debe decir qué hace y cuándo se usa',()=>{
 const mission=skills[2];
 for(const description of ['description: Mi skill.','description: Convierte notas en un acta.']) {
  const text=mission.reference.replace(/^description:.*$/m,description), result=evaluatePrompt(text,mission);
  assert.equal(result.passed,false);
  assert.match(result.results.find(c=>c.id==='objetivo').feedback,/description/);
 }
});

test('el servidor no autoriza 4.1 como misión de Gemini',async t=>{
 let calls=0; t.mock.method(globalThis,'fetch',async()=>{calls++;throw Error('No debe llamar');});
 const response=await worker.fetch(new Request('https://quest.example/api/evaluar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:'A: prompt. B: skill. C: skill.',mision:{id:'4.1'}})}),{});
 assert.equal(response.status,400); assert.equal(calls,0);
});
