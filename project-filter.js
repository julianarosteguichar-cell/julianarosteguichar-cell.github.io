(()=>{
 const projects=[...document.querySelectorAll('.feature,article')]
 const tags=['bi pricing','bi etl sql','sql','etl sql pricing','sql','pricing']
 const buttons=[...document.querySelectorAll('.picker button')]
 for(const b of buttons)b.onclick=()=>{
   for(const x of buttons)x.setAttribute('aria-pressed',String(x===b))
   projects.forEach((p,i)=>p.hidden=b.dataset.key!=='all'&&!tags[i].split(' ').includes(b.dataset.key))
   document.querySelector('.note').hidden=projects.slice(2).every(p=>p.hidden)
 }
})()
