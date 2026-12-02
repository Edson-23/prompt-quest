// Solo interpreta la tabla fija de confianza; nunca procesa HTML ni el prompt del jugador.
export function createReferenceTable(document, reference, title) {
  const lines=reference.split('\n');
  const rows=lines.filter(line=>line.startsWith('|')).map(line=>line.split('|').slice(1,-1).map(cell=>cell.trim()));
  const wrapper=document.createElement('div'); wrapper.className='reference-table';
  wrapper.setAttribute('tabindex','0'); wrapper.setAttribute('role','region'); wrapper.setAttribute('aria-label',title);
  const table=document.createElement('table'), caption=document.createElement('caption');
  caption.textContent=title;
  const head=document.createElement('thead'), header=document.createElement('tr');
  for(const text of rows[0]) {
    const cell=document.createElement('th'); cell.setAttribute('scope','col'); cell.textContent=text; header.append(cell);
  }
  head.append(header);
  const body=document.createElement('tbody');
  for(const row of rows.slice(2)) {
    const tr=document.createElement('tr');
    row.forEach((text,index)=>{
      const cell=document.createElement(index===0?'th':'td');
      if(index===0) cell.setAttribute('scope','row');
      cell.textContent=text; tr.append(cell);
    });
    body.append(tr);
  }
  table.append(caption,head,body); wrapper.append(table);
  const note=document.createElement('p'); note.textContent=lines.filter(line=>!line.startsWith('|')).join('\n').trim();
  const content=document.createElement('div'); content.className='reference-content'; content.append(wrapper,note);
  return content;
}
