// Empty until the site owner connects a GoatCounter site.
(()=>{
 const site=''
 if(!/^[a-z0-9-]+$/.test(site)||navigator.doNotTrack==='1'||navigator.globalPrivacyControl)return
 const key='portfolio.metrics'
 const box=document.createElement('div')
 box.style='position:fixed;bottom:12px;left:12px;max-width:min(420px,92vw);background:#081d36;color:white;border-radius:12px;padding:12px;font:14px system-ui;z-index:1000'
 const es=document.documentElement.lang.startsWith('es')
 const button=(label,fn)=>{
  const b=document.createElement('button');b.textContent=label;b.style='color:white;background:#075c56;border:none;padding:9px;border-radius:6px;margin:6px;cursor:pointer';b.onclick=fn;box.append(b)
 }
 function consent(){
  box.textContent=es?'¿Permitir a GoatCounter medir visitas y clics en proyectos y CV? Las preguntas del asistente no se envían.':'Allow GoatCounter to measure visits and project and CV clicks? Assistant questions stay local.'
  button(es?'Aceptar':'Allow',()=>{localStorage.setItem(key,'yes');location.reload()})
  button(es?'Rechazar':'Decline',()=>{localStorage.setItem(key,'no');location.reload()})
 }
 try{
 const value=localStorage.getItem(key)
 document.body.append(box)
 if(!value){consent();return}
 box.style.position='static'
 button(es?'Preferencias de medición':'Analytics settings',consent)
 if(value!=='yes')return
 for(const a of document.querySelectorAll('a[href]')){
  const u=new URL(a.href,location.href)
  if(u.pathname.endsWith('.pdf'))a.dataset.goatcounterClick='cv-'+u.pathname.split('/').pop()
  else if(u.hostname.endsWith('.streamlit.app'))a.dataset.goatcounterClick='demo-'+u.hostname.split('.')[0]
  else if(u.pathname.endsWith('.pbix'))a.dataset.goatcounterClick='demo-powerbi'
 }
 const script=document.createElement('script')
 script.dataset.goatcounter='https://'+site+'.goatcounter.com/count'
 script.src='https://gc.zgo.at/count.js';script.async=true;document.head.append(script)
 }catch{}
})()
