(()=>{
const en=document.documentElement.lang==='en',t=(a,b)=>en?b:a
const form=document.querySelector('.portfolio-guide form'),reply=document.querySelector('#reply')
function reveal(){
 if(location.hash==='#guide') document.getElementById('guide').open=true
}
window.addEventListener('hashchange',reveal)
reveal()
const data=[
['experiencia trayectoria anos experience years work career mrt cargos empleo trabajo clientes volumen records registros',t('Experiencia','Experience'),t('Desde diciembre de 2016 trabajo en MRT con datos comerciales. Proceso entre 30.000 y 50.000 registros de productos por día y preparo indicadores para unos 20 clientes corporativos.','Since December 2016 I have worked with commercial data at MRT, processing 30,000–50,000 product records daily and preparing KPIs for about 20 corporate clients.'),'#cv'],
['python sql etl automatizacion automation airflow dbt docker engineering pipeline postgresql tecnologias skills stack herramientas tools mysql pandas',t('Python y SQL','Python & SQL'),t('En mi trabajo integro APIs, sitios y planillas con Python, pandas, SQL y MySQL. En el proyecto de e-commerce usé PostgreSQL y dbt para conciliar importes de 32.280 pedidos ficticios.','At work I integrate APIs, websites and spreadsheets using Python, pandas, SQL and MySQL. In my e-commerce project I used PostgreSQL and dbt to reconcile 32,280 synthetic orders.'),'#pipeline'],
['pricing precios precio stock competencia matching macheo cuotas price prices retail ofertas',t('Precios y stock','Pricing & stock'),t('Normalizo marca y modelo para comparar productos equivalentes. La demo separa coincidencias ambiguas y muestra el costo total de comprar en cuotas.','I normalize brands and models to compare equivalent listings. The demo flags ambiguous matches and shows total installment costs.'),'#pricing'],
['power bi powerbi dax rentabilidad tableros dashboard dashboards profitability ventas reporting ventas', 'Power BI',t('El caso de ventas usa un modelo estrella y 21 medidas DAX. Permite investigar por qué en Marketplace crecieron las ventas y cayó la contribución.','The sales case uses a star schema and 21 DAX measures to investigate why marketplace sales increased while contribution fell.'),'#sales'],
['machine learning ml xgboost elasticidad elasticity modelos prediccion predictivo regresion regression forecast demand demanda',t('Modelos predictivos','Predictive models'),t('Comparé una referencia histórica, una regresión logarítmica y XGBoost con ventas simuladas. El simulador evalúa 41 precios por escenario y muestra el error de prueba.','I compared a historical baseline, log regression and XGBoost on simulated sales. The simulator evaluates 41 prices per scenario and reports test error.'),'#pricing-ml'],
['contacto contactar mail email correo linkedin contratar contact hire ubicacion location argentina',t('Contacto','Contact'),t('Estoy en Buenos Aires, Argentina. Podés escribirme a julianarosteguichar@gmail.com o contactarme por LinkedIn.','I am based in Buenos Aires, Argentina. Reach me at julianarosteguichar@gmail.com or on LinkedIn.'),'#contact'],
['idioma idiomas ingles english language educacion estudios education formacion multimedia',t('Formación','Education'),t('Estudié Diseño Multimedial en Escuela Da Vinci. Mi idioma nativo es el español y mi nivel de inglés es intermedio.','I studied Multimedia Design at Escuela Da Vinci. I am a native Spanish speaker with intermediate English.'),'#cv'],
['fintech pagos conciliacion payments reconciliacion reconciliation', 'Fintech',t('En Fintech Analytics usé SQL para separar 1.797 pagos con diferencias en 100.000 intentos simulados.','In Fintech Analytics I used SQL to flag 1,797 payment exceptions across 100,000 simulated attempts.'),'#fintech'],
['cv resume curriculum perfil proyectos projects portfolio',t('Perfil y proyectos','Profile and projects'),t('Mi foco es análisis comercial, pricing y automatización. Podés explorar siete proyectos y consultar el CV por área.','I focus on commercial analytics, pricing and automation. Explore seven projects and browse my CV by area.'),'#cv']]
function show(i){
 reply.replaceChildren()
 if(i<0){reply.textContent=t('No tengo ese dato en el perfil. Probá con uno de los temas sugeridos o consultame por correo.','That information is not in my profile. Try a suggested topic or contact me by email.');i=5}
 else{const p=document.createElement('p');p.textContent=data[i][2];reply.append(p)}
 const a=document.createElement('a');a.href=data[i][3];a.textContent=data[i][1]+' →';reply.append(' ',a)
}
data.forEach((item,i)=>{const b=document.createElement('button');b.type='button';b.textContent=item[1];b.onclick=()=>show(i);document.querySelector('.choices').append(b)})
form.onsubmit=e=>{
 e.preventDefault()
 const words=new Set(form.elements.topic.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/))
 let best=0,id=-1
 data.forEach(([keys],i)=>{let n=[...new Set(keys.split(' '))].filter(w=>words.has(w)).reduce((s,w)=>s+(i===0||i===8?1:3),0);if(n>best){best=n;id=i}})
 show(id)
}
})()
