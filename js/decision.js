// Controles nativos: una selección por situación y evaluación al ejecutar.
export function createDecisionEditor(game, { document, onChange }) {
  const container = document.getElementById('decision-editor');
  let groups = [];
  function render() {
    groups = [];
    const instruction = document.createElement('p');
    instruction.textContent = game.ui.decisionInstructions;
    container.replaceChildren(instruction);
    for (const situation of game.mission.situations) {
      const fieldset = document.createElement('fieldset');
      const legend = document.createElement('legend');
      legend.textContent = situation.label + ': ' + situation.text;
      fieldset.append(legend);
      const inputs = [];
      for (const option of situation.options) {
        const label = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio'; input.name = 'decision-' + situation.id;
        input.id = input.name + '-' + option.id; input.value = option.id; input.required = true;
        label.setAttribute('for',input.id);
        const text = document.createElement('span'); text.textContent = option.label;
        label.append(input,text); fieldset.append(label); inputs.push(input);
        input.addEventListener('change',onChange);
      }
      groups.push({situation,inputs}); container.append(fieldset);
    }
  }
  function answers() {
    return Object.fromEntries(groups.map(({situation,inputs})=>[situation.id,inputs.find(input=>input.checked)?.value]));
  }
  function complete() { return groups.every(({inputs})=>inputs.some(input=>input.checked)); }
  function focus() { (groups.find(({inputs})=>!inputs.some(input=>input.checked)) || groups[0])?.inputs[0].focus(); }
  function text() {
    const selected=answers();
    return groups.map(({situation})=>situation.label + ': ' + situation.options.find(option=>option.id===selected[situation.id])?.label).join('\n');
  }
  return {render,answers,complete,focus,text};
}
