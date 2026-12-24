const es=document.documentElement.lang==='es', get=id=>document.getElementById(id)
const filters=[...document.querySelectorAll('select')]
const fmt=(n,d=0)=>n.toLocaleString(es?'es-AR':'en-US',{minimumFractionDigits:d,maximumFractionDigits:d})
const months=(es?'Ene Feb Mar Abr May Jun Jul Ago Sep Oct Nov Dic':'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec').split(' ')
function draw(){
 const values=Array(24).fill(0), profit=[0,0],net=[0,0]
 for(const row of sales){
  if(filters.some((f,i)=>+f.value && +f.value!==row[[3,1,2][i]]))continue
  const y=Math.floor(row[0]/100)-2024
  values[y*12+row[0]%100-1]+=row[4]
  net[y]+=row[4];profit[y]+=row[5]
 }
 const margin=net.map((v,i)=>profit[i]*100/v)
 get('stats').innerHTML=[net,profit,margin].map(([a,b],i)=>{
 const delta=i===2?b-a:(b/a-1)*100
 return '<div>'+ (es?['Ventas','Contribución','Margen']:['Net sales','Contribution','Margin'])[i]+' 2025<strong>'+(i===2?fmt(b,2)+'%':'$'+fmt(b))+'</strong><span class="'+(delta<0?'down':'up')+'">'+(delta>0?'+':'')+fmt(delta,1)+(i===2?' pp':'%')+' vs 2024</span></div>'
 }).join('')
 const max=Math.max(...values,1)
 get('plot').innerHTML=months.map((m,i)=>{
 const x=i*45+22
 return '<text x="'+x+'" y="172" text-anchor="middle" fill="#526778" font-size="13">'+m+'</text>'+[0,1].map(y=>{
 const v=values[i+y*12],h=Math.max(0,v*147/max)
 return '<rect x="'+(x-15+16*y)+'" y="'+(150-h)+'" width="14" height="'+h+'" rx="3" fill="'+(y?'#007768':'#b4c9d8')+'"><title>'+m+' '+(2024+y)+' · $'+fmt(v)+'</title></rect>'
 }).join('')
 }).join('')
 get('amounts').innerHTML='<tr><th>'+(es?'Mes':'Month')+'</th><th>2024</th><th>2025</th></tr>'+months.map((m,i)=>'<tr><th>'+m+'</th><td>'+fmt(values[i])+'</td><td>'+fmt(values[i+12])+'</td></tr>').join('')
}
filters.forEach(f=>f.onchange=draw)
draw()

