// Tarjetas de recomendaciones. Lee recomendaciones-datos.js y muestra SOLO lo aprobado y completo.
(()=>{
const AVISO='Enlace afiliado: podríamos recibir una comisión si compras o te registras, sin costo adicional para ti.';
const BOTONES=['Ver la opción','Comparar detalles','Conocer el servicio'];
const CATS={identidad:['Protección de identidad','Congelar tu crédito es gratis y va primero.','Si quieres monitoreo adicional, puedes comparar servicios comerciales de protección de identidad.'],
presupuesto:['Organización del presupuesto','Tu plan de crédito y la guía de 90 días son gratis y van primero.','Si quieres organizar tus pagos automáticamente, puedes comparar herramientas de presupuesto.'],
educacion:['Educación financiera','La Academia es gratis y va primero.','Si quieres aprender más, puedes comparar cursos y materiales.'],
organizaciones:['Herramientas para organizaciones','Las guías y la hoja para la familia son gratis y van primero.','Estas herramientas pueden ayudar a administrar inscripciones y talleres.']};
// Frases que no se publican aunque alguien las escriba en los datos.
const NO=/el mejor servicio|garantizad|aprobaci[oó]n segura|repara(r|mos)? tu cr[eé]dito|borra(r|mos)? tus deudas|sube tu puntaje|subir tu puntaje r[aá]pid/i;
const web=u=>{try{return new URL(u).protocol==='https:'}catch(e){return false}},lista=a=>Array.isArray(a)&&a.some(x=>x&&x.trim());
const falla=r=>{if(!['aprobado','publicado'].includes(r.estado))return 'estado '+r.estado;
if(!CATS[r.categoria])return 'categoría';for(const k of ['nombre','descripcion','paraQuien','datos'])if(!(r[k]||'').trim())return 'falta '+k;
if(!lista(r.ventajas)||!lista(r.limitaciones))return 'faltan ventajas o limitaciones';
if(!/^\d{4}-\d{2}-\d{2}$/.test(r.revisado||'')||isNaN(new Date(r.revisado)))return 'falta la fecha de revisión';
if(r.urlAfiliada?!web(r.urlAfiliada):!web(r.url))return 'dirección sin https';
if(NO.test(JSON.stringify(r)))return 'promesa no permitida';return ''};
const todas=window.BA_RECOMENDACIONES||[],buenas=todas.filter(r=>!falla(r));
window.BArechazadas=todas.filter(falla).map(r=>[r.nombre||'sin nombre',falla(r)]); // para revisar por qué algo no sale
const n=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
const par=(t,v)=>{const p=n('p');p.append(n('b',t+': '),v);return p},ul=(t,a)=>{const d=n('div'),l=n('ul');a.filter(x=>x&&x.trim()).forEach(x=>l.append(n('li',x)));d.append(n('h4',t),l);return d};
const ev=x=>window.BAev&&BAev(x);
const tarjeta=r=>{const c=n('article',0,'hoja rec'),af=!!r.urlAfiliada,a=n('a',BOTONES.includes(r.boton)?r.boton:BOTONES[0],'btn');
c.append(n('p',CATS[r.categoria][0],'chip'),n('h3',r.nombre));if(r.empresa&&r.empresa!==r.nombre)c.append(par('Empresa',r.empresa));c.append(n('p',r.descripcion),par('Para quién puede servir',r.paraQuien));
if(r.precio)c.append(par('Precio',r.precio));c.append(ul('Ventajas',r.ventajas),ul('Posibles limitaciones',r.limitaciones),par('Qué datos solicita',r.datos));
if(r.requisitos)c.append(par('Requisitos',r.requisitos));c.append(par('Cómo cancelar',r.cancelar||'No encontramos esta información. Pregúntala antes de pagar.'));
c.append(n('p','Revisado el '+new Date(r.revisado+'T12:00:00Z').toLocaleDateString('es-US',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})+'.','fuente'));
let u=af?r.urlAfiliada:r.url;if(af&&r.utm){const x=new URL(u);x.searchParams.set('utm_source','bolsilloavispado');x.searchParams.set('utm_medium','affiliate');x.searchParams.set('utm_campaign',r.categoria);u=x.href}
a.href=u;a.target='_blank';a.rel=(af?'sponsored nofollow':'nofollow')+' noopener';
if(af){const d=n('p',0,'aviso-af');d.append(n('b','Enlace afiliado','pagado'),n('span',AVISO.slice(15)));d.id='af-'+Math.random().toString(36).slice(2,8);a.setAttribute('aria-describedby',d.id);c.append(d)}
c.append(a,n('p','Sales de Bolsillo Avispado. Lee sus términos y su política de privacidad antes de registrarte.','fuente'));
a.addEventListener('click',()=>{ev('click_recomendacion_'+r.categoria);if(af)ev('click_enlace_afiliado')});return c};
document.querySelectorAll('.recs[data-categoria]').forEach(d=>{const x=buenas.filter(r=>r.categoria===d.dataset.categoria);if(x.length){d.classList.add('tres');d.replaceChildren(...x.map(tarjeta))}});
const hoy=document.getElementById('rec-hoy');if(hoy&&buenas.length)hoy.remove();
// Espacios dentro de las guías: quedan vacíos hasta que exista algo aprobado de esa categoría. Lo gratis se dice primero.
document.querySelectorAll('.rel-com[data-rec]').forEach(d=>{const k=d.dataset.rec;if(!buenas.some(r=>r.categoria===k))return;
const c=n('div',0,'hoja'),a=n('a','Ver opciones comerciales','btn claro');a.href='recomendaciones.html#'+k;a.addEventListener('click',()=>ev('click_recomendacion_'+k));c.append(n('p',CATS[k][1]),n('p',CATS[k][2]),a);d.append(c)});
})();
