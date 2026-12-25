// Selector de idioma de Mi plan de crédito y de las guías por tema. Es el mismo de la portada.
// Cada página dice en la etiqueta script qué archivo de traducciones usa: data-archivo y data-nombre.
(()=>{
const mio=document.currentScript.dataset,pagina=location.pathname.split('/').pop().replace(/\.html$/,'');
const oficiales={'https://reportefraude.ftc.gov':'https://reportfraud.ftc.gov','https://www.robodeidentidad.gov':'https://www.identitytheft.gov','https://consumidor.ftc.gov':'https://consumer.ftc.gov','https://www.consumerfinance.gov/es/':'https://www.consumerfinance.gov/','https://consumidor.ftc.gov/alertas-para-consumidores':'https://consumer.ftc.gov/consumer-alerts'};
let dic=null;const origen=new WeakMap(),titulo=document.title,ATR=['placeholder','aria-label','alt'];
const traduce=x=>{if(!dic)return x;const k=x.replace(/\s+/g,' ').trim();let v=dic[k],m;
if(!v&&(m=k.match(/^Pregunta (\d+) de (\d+)$/)))v=dic['#preg'].replace('{a}',m[1]).replace('{b}',m[2]);
if(!v&&(m=k.match(/^(\d+) de (\d+) pasos$/)))v=dic['#pasos'].replace('{a}',m[1]).replace('{b}',m[2]);
if(!v&&(m=k.match(/^(\d+) de (\d+) lecciones$/)))v=dic['#lecciones'].replace('{a}',m[1]).replace('{b}',m[2]);
if(!v&&(m=k.match(/^Tu progreso: (\d+) de (\d+) lecciones$/)))v=dic['#progreso'].replace('{a}',m[1]).replace('{b}',m[2]);
if(!v&&(m=k.match(/^Para bajar del 30%, tu saldo debe quedar en menos de (\$[\d,]+)\.$/)))v=dic['#saldo'].replace('{a}',m[1]);
return v?x.match(/^\s*/)[0]+v+x.match(/\s*$/)[0]:x};
const nodoTexto=n=>{if(n.parentElement?.closest('script,style,#texto,#idiomas'))return;const o=origen.get(n),es=o&&o.out===n.data?o.es:n.data,out=traduce(es);if(out!==n.data)n.data=out;origen.set(n,{es,out})};
const elem=e=>{ATR.forEach(a=>{if(!e.hasAttribute(a))return;const g='es-'+a;let o=origen.get(e)||{};if(!(g in o)){o[g]=e.getAttribute(a);origen.set(e,o)}e.setAttribute(a,traduce(o[g]))});
if(e.tagName==='A'){let o=origen.get(e)||{};if(!('href' in o)){o.href=e.getAttribute('href');origen.set(e,o)}if(oficiales[o.href])e.setAttribute('href',dic?oficiales[o.href]:o.href)}};
const recorre=raiz=>{if(raiz.nodeType===3){nodoTexto(raiz);return}if(raiz.nodeType!==1)return;elem(raiz);const w=document.createTreeWalker(raiz,5);let n;while(n=w.nextNode())n.nodeType===3?nodoTexto(n):elem(n)};
new MutationObserver(l=>{if(dic)l.forEach(m=>m.addedNodes.forEach(recorre))}).observe(document.body,{childList:true,subtree:true});
const trae=(v,u)=>window[v]?Promise.resolve():new Promise((ok,mal)=>{const x=document.createElement('script');x.src=u;x.onload=ok;x.onerror=()=>{x.remove();mal()};document.head.append(x)});
const cargar=()=>Promise.all([trae('BA_IDIOMAS','idiomas.js?v=12'),trae(mio.nombre,mio.archivo)]);
let pedido=0;
const ponIdioma=async l=>{const yo=++pedido;if(l!=='es'){try{await cargar()}catch(e){return}}if(yo!==pedido)return;
dic=l==='es'?null:{...window.BA_IDIOMAS[l],...window[mio.nombre][l]};document.documentElement.lang=l;recorre(document.body);document.title=dic?dic['#titulo-'+pagina]||dic['#titulo-plan']||titulo:titulo;
document.querySelectorAll('#idiomas button').forEach(b=>b.setAttribute('aria-pressed',b.lang===l));try{localStorage.setItem('ba-idioma',l)}catch(e){}};
document.getElementById('idiomas').addEventListener('click',e=>{const b=e.target.closest('button');if(b)ponIdioma(b.lang)});
let guardado=new URLSearchParams(location.search).get('lang');if(!guardado)try{guardado=localStorage.getItem('ba-idioma')}catch(e){}
if(['en','pt','fr'].includes(guardado))ponIdioma(guardado);
window.BAtr=traduce;
})();
