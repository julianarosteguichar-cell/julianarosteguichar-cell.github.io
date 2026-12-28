(()=>{
const es=document.documentElement.lang==="es", t=(a,b)=>es?a:b
const lab=document.querySelector('#lab')
if(!lab){
 const local=()=>fetch('status.json',{cache:'no-store'}).then(r=>r.json())
 const latest=location.hostname.endsWith('github.io')?fetch('https://raw.githubusercontent.com/julianarosteguichar-cell/julianarosteguichar-cell.github.io/main/status.json',{cache:'no-store'}).then(r=>r.json()).catch(local):local()
 latest.then(data=>{
 const date=new Date(data.time)
 if(!Number.isFinite(+date)||Date.now()-date>48*3600000)return
 for(const el of document.querySelectorAll('.health')){
 let state=data[el.dataset.id]
 el.dataset.state=state
 el.textContent=(state==='ok'?t('Demo verificada','Demo verified'):state==='sleep'?t('En pausa','Asleep'):t('Revisar enlace','Check link'))+' · '+date.toLocaleString(t('es-AR','en-US'),{dateStyle:'short',timeStyle:'short'})
 }
 }).catch(()=>{})
 return
}
const format=n=>n.toLocaleString(es?'es-AR':'en-US',{maximumFractionDigits:2})
function setup(title,caption,control){
 lab.innerHTML='<h2>'+title+'</h2><p>'+caption+'</p>'+control+'<output aria-live="polite"></output>'
 return lab.querySelector('output')
}
function range(title,caption,label,max,start,fn,min=0){
 const out=setup(title,caption,'<label>'+label+'<input type="range" min="'+min+'" max="'+max+'" value="'+start+'"></label>')
 const input=lab.querySelector('input')
 input.oninput=()=>out.textContent=fn(+input.value)
 input.oninput()
}
switch(lab.dataset.key){
case 'pricing':
 range(t('Precio sugerido','Suggested price'),t('Ejemplo en ARS. Costo de $38.000 y oferta rival de $47.100. La regla intenta mejorarla en $100 sin bajar del margen mínimo sobre la venta.','ARS example. Cost is $38,000 and a competitor charges $47,100. Aim to beat that price by $100 while preserving the minimum sales margin.'),t('Margen objetivo','Target margin'),40,15,x=>{
 const v=Math.max(47000,Math.ceil(38000/(1-x/100)))
 return x+'% → $'+format(v)+' · '+(v<47100?t('Mejora la oferta','Beats competitor'):t('Priorizá el margen','Protect margin'))
 })
 break
case 'sales':
 range(t('Simulador de descuentos','Discount simulator'),t('Escenario por unidad. Precio de lista $100, costo $60 y comisión del 10% sobre la venta. Volumen constante.','Per unit scenario. List price $100, cost $60 and a 10% sales fee. Constant volume.'),t('Descuento','Discount'),50,10,x=>{
 const v=100-x,c=v*.9-60
 return x+'% → '+t('Contribución','Contribution')+' $'+format(c)+' · '+t('Margen','Margin')+' '+format(100*c/v)+'%'
 })
 break
case 'retail':
 range(t('Estimación para el 15 de julio','July 15 estimate'),t('AU-CORE-0063 en NovaMarket. Promedio móvil al 14/07/2026. Es una referencia simple y no contempla promociones futuras.','AU-CORE-0063 at NovaMarket. Moving average as of July 14, 2026. This baseline excludes future promotions.'),t('Días incluidos','Window in days'),7,3,x=>x+' → USD '+format([2853.01,2854.15,2908.48,2883.41,2875.06,2866.43,2867.46].slice(0,x).reduce((a,b)=>a+b)/x),2)
 break
case 'pipeline':{
 const steps=['Python','PostgreSQL','dbt','Power BI']
 const out=setup(t('Recorrido de los datos','Data flow'),t('Elegí una etapa del proceso coordinado con Airflow.','Choose a stage of the Airflow pipeline.'),steps.map(v=>'<button>'+v+'</button>').join(' → '))
 const buttons=lab.querySelectorAll('button')
 buttons.forEach((b,i)=>b.onclick=()=>{
 buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
 out.textContent=t(['Generación de pedidos sintéticos y eventos de entrega.','Carga y almacenamiento de pedidos para consultas SQL.','Transformaciones y conciliación de importes por canal, mes, región y categoría.','Visualización de ingresos, demoras y devoluciones.'],['Generate synthetic orders and shipping events.','Load and store orders for SQL queries.','Transform and reconcile amounts by channel, month, region and category.','Visualize revenue, delays and returns.'])[i]})
 buttons[0].click()
 break}
case 'fintech':{
 const out=setup(t('Alertas de conciliación','Reconciliation alerts'),t('Sobre 92.544 pagos aprobados. Activá el filtro para priorizar diferencias absolutas de al menos ARS 10.000.','Across 92,544 approved payments. Filter for absolute gaps of at least ARS 10,000.'),'<button>≥ ARS 10.000</button>')
 const b=lab.querySelector('button')
 let on=false
 function update(){b.setAttribute('aria-pressed',String(on));out.textContent=on?t('986 alertas prioritarias','986 priority alerts'):t('751 faltantes · 383 duplicados · 663 importes distintos','751 missing · 383 duplicates · 663 amount mismatches')}
 b.onclick=()=>{on=!on;update()};update()
 break}
case 'ai':{
 const out=setup(t('Buscador de consultas','Find a query'),t('Probá con “¿qué productos cuestan menos?”, “marcas” o “volatilidad”. Se usan reglas locales para sugerir una consulta del catálogo.','Try “lowest prices”, “brands” or “volatility”. Local rules suggest a catalog question.'),'<label>'+t('Tu pregunta','Your question')+'<input type="text" maxlength="160"></label>')
 const input=lab.querySelector('input')
 input.oninput=()=>{
 const q=input.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 const choices=[[/barat|menos|cheap|lowest|econom|menor/,t('Productos más baratos','Cheapest products')],[/caros|mas cuestan|expensive|highest|mayor precio/,t('Productos más caros','Most expensive products')],[/marca|brand/,t('Cantidad de productos por marca','Product count by brand')],[/volatil|variacion|fluctua/,t('Volatilidad de precios','Price volatility')]]
 out.textContent=q?choices.filter(([r])=>r.test(q)).map(x=>x[1]).join(' · ')||t('Probá con otra pregunta del catálogo.','Try another catalog question.'):''
 }
 break}
}
})()
