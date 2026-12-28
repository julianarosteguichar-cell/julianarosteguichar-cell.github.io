(()=>{
const root=document.documentElement, theme=get('theme'), one=s=>document.querySelector(s)
function paint(){
 const dark=root.classList.contains('dark')
 theme.textContent=dark?'☀':'☾'
 theme.setAttribute('aria-pressed',dark)
}
paint()
theme.onclick=()=>{
 root.classList.toggle('dark')
 paint()
 try{localStorage.theme=root.classList.contains('dark')?'dark':'light'}catch{}
}
const dialog=one('dialog'),large=one('dialog img')
for(const shot of document.querySelectorAll('.shot'))shot.onclick=e=>{
 if(!dialog.showModal||e.ctrlKey||e.metaKey)return
 e.preventDefault()
 large.src=shot.href
 large.alt=shot.querySelector('img').alt
 dialog.showModal()
}
dialog.onclick=e=>{if(e.target!==large)dialog.close()}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const canvas=one('canvas'),ctx=canvas.getContext('2d'),box=one('aside')
let visible=false,frame=0,last=-100,role=0
const cursor={x:0,y:0}
box.onpointermove=e=>{
 const r=box.getBoundingClientRect()
 cursor.x=e.clientX-r.left;cursor.y=e.clientY-r.top
}
box.onpointerleave=()=>cursor.x=0
function render(t){
 const w=canvas.width,h=canvas.height
 ctx.clearRect(0,0,w,h)
 const pts=Array.from({length:29},(_,i)=>[w*((i*.618)%1)+16*Math.sin(t/2600+i),h*((i*.37)%1)+17*Math.cos(t/2200+i*2)])
 if(cursor.x&&!reduced.matches)pts.push([cursor.x,cursor.y])
 ctx.fillStyle='#83fed190'
 pts.forEach(([x,y],i)=>{
 ctx.beginPath();ctx.arc(x,y,1.9,0,Math.PI*2);ctx.fill()
 for(const [a,b] of pts.slice(i+1)){
 const d=Math.hypot(x-a,y-b)
 if(d>110)continue
 ctx.strokeStyle='rgba(116,243,212,'+(.32*(1-d/110))+')'
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()
 }
 })
}
function tick(t){
 if(t-last>48){render(t);last=t}
 frame=requestAnimationFrame(tick)
}
function play(){
 cancelAnimationFrame(frame)
 if(visible&&!reduced.matches&&!document.hidden)frame=requestAnimationFrame(tick)
 else render(0)
}
new ResizeObserver(()=>{canvas.width=box.clientWidth;canvas.height=box.clientHeight;render(0)}).observe(box)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;play()}).observe(box)
document.addEventListener('visibilitychange',play)
reduced.onchange=play
const titles=['Data Analyst','BI Analyst','Python Developer']
setInterval(()=>{
 if(!visible||reduced.matches||document.hidden)return
 const text=one('.role')
 text.textContent=titles[++role%3]
 text.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:440})
},3400)
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return
 e.target.classList.add('appear','ready')
 obs.unobserve(e.target)
}),{threshold:.06})
document.querySelectorAll('article,.chart,.copy,#experience,footer').forEach(el=>obs.observe(el))
const now=new Date()
const years=now.getFullYear()-2016-(now.getMonth()<11?1:0)
one('#years').textContent=years
if(!reduced.matches){
 const start=performance.now()
 function count(t){
 const f=1-(1-Math.min(1,Math.max(0,t-start)/1050))**3
 one('aside>strong').textContent=fmt(30000*f)+'–'+fmt(50000*f)
 one('.duo strong').textContent='~'+fmt(20*f)
 one('.duo div:nth-child(2) strong').textContent=String(Math.round(6*f)).padStart(2,'0')
 one('#years').textContent=Math.round(years*f)
 if(f<1)requestAnimationFrame(count)
 }
 requestAnimationFrame(count)
}
})()
