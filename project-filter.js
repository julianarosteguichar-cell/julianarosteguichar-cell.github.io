(()=>{
 const projects=[...document.querySelectorAll('.feature,article')]
 const tags=['pricing','ml pricing sql','bi pricing','bi etl sql','sql','etl sql pricing','sql']
 const buttons=[...document.querySelectorAll('.picker button')]
 for(const b of buttons)b.onclick=()=>{
   for(const x of buttons)x.setAttribute('aria-pressed',String(x===b))
   projects.forEach((p,i)=>p.hidden=b.dataset.key!=='all'&&!tags[i].split(' ').includes(b.dataset.key))
   document.querySelector('.note').hidden=projects.every(p=>p.hidden||!p.querySelector(".health"))
 }
})()
