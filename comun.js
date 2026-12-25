// Bolsillo Avispado: código compartido por la portada y las páginas de temas.
(()=>{
const muestra=document.documentElement.dataset.muestra==='1';

// ANALÍTICA (Umami). Solo se manda el NOMBRE del evento. Nunca lo que la persona escribe.
const ev=window.BAev=n=>{try{window.umami?.track(n)}catch(e){}};
const REDES=[[/(^|\.)instagram\.com$/,'clic_instagram'],[/(^|\.)tiktok\.com$/,'clic_tiktok'],[/(^|\.)facebook\.com$/,'clic_facebook'],[/(^|\.)youtube\.com$/,'clic_youtube']];
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;
if(a.dataset.ev){ev(a.dataset.ev);return}
const h=a.getAttribute('href');if(/#revisar$/.test(h))ev('click_revisar_mensaje');else if(/#guia$/.test(h))ev('iniciar_guia_90_dias');
else for(const [r,n] of REDES)if(r.test(a.hostname))ev(n)});

// COMPARTIR. Cada <div class="comparte" data-t="texto" data-u="dirección"> recibe sus tres botones.
// Solo se comparte ese texto fijo y ese enlace, nunca un mensaje pegado por la persona.
const nodo=(t,x,c)=>{const n=document.createElement(t);if(x)n.textContent=x;if(c)n.className=c;return n};
const copia=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){}
const a=nodo('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();let b=false;try{b=document.execCommand('copy')}catch(e){}a.remove();return b};
window.BAcopia=copia;
document.querySelectorAll('.comparte').forEach(d=>{const {t,u}=d.dataset;
const w=nodo('a','WhatsApp','plano'),f=nodo('a','Facebook','plano'),c=nodo('button','Copiar enlace','plano'),s=nodo('span');
w.href='https://wa.me/?text='+encodeURIComponent(t+' '+u+(u.includes('#')?'':'?utm_source=whatsapp'));f.href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(u);
w.dataset.ev=f.dataset.ev='compartir_contenido';w.target=f.target='_blank';w.rel=f.rel='noopener';c.type='button';s.setAttribute('role','status');
c.onclick=async()=>{ev('compartir_contenido');s.textContent=await copia(u)?'Enlace copiado':'No se pudo copiar. Mantén presionado el enlace de arriba.'};d.append(w,f,c,s)});

// LISTA DE CORREOS (Kit). La dirección del formulario es pública, no es una clave.
const KIT='https://app.kit.com/forms/10380125/subscriptions';
document.querySelectorAll('form.lista').forEach(f=>{const estado=f.querySelector('.estado'),bt=f.querySelector('button'),dice=t=>{estado.textContent=t};
f.hidden=false;f.action=KIT;
f.addEventListener('submit',async e=>{e.preventDefault();
if(muestra){dice('Esto es una vista previa: el formulario todavía no guarda correos.');return}
if(f.elements.apellido2.value){dice('Listo. Revisa tu correo para confirmar la suscripción.');return} // trampa para robots
if(bt.disabled)return;bt.disabled=true;dice('Un momento…');
const datos=new FormData;datos.append('email_address',f.elements.email_address.value.trim());let d;
try{const x=await fetch(KIT,{method:'POST',headers:{Accept:'application/json'},body:datos});d=await x.json()}
catch(_){bt.disabled=false;dice('No se pudo conectar. Revisa tu internet y prueba otra vez.');return}
bt.disabled=false;
if(d.status==='success'){f.reset();ev('suscribirse');dice('Listo. Revisa tu correo para confirmar la suscripción. Si no lo ves, mira en correo no deseado.')}
else if(d.status==='quarantined'&&/^https:\/\/([a-z0-9-]+\.)*(kit|convertkit)\.com\//.test(d.url||''))location.href=d.url;
else dice('No se pudo guardar. Revisa que el correo esté bien escrito y prueba otra vez.')})});

// SOLICITUDES DE ORGANIZACIONES. Pega en ORG_URL la dirección de un servicio de formularios para recibirlas solas.
// Con ORG_URL vacío no se envía nada: se prepara el texto para que la persona lo mande por mensaje.
const ORG_URL='';
const o=document.getElementById('org');
if(o)o.addEventListener('submit',async e=>{e.preventDefault();const s=document.getElementById('org-estado'),r=document.getElementById('org-listo');if(o.elements.apellido2.value)return;
const cs=[...o.querySelectorAll('[data-n]')],txt='Hola, quiero información para mi organización.\n\n'+cs.filter(c=>c.value.trim()).map(c=>c.dataset.n+': '+c.value.trim()).join('\n');
if(ORG_URL&&!muestra){const b=o.querySelector('button');b.disabled=true;s.textContent='Un momento…';const f=new FormData;cs.forEach(c=>f.append(c.name,c.value.trim()));
try{const x=await fetch(ORG_URL,{method:'POST',headers:{Accept:'application/json'},body:f});if(!x.ok)throw 0;o.reset();ev('solicitar_informacion');s.textContent='Recibimos tu solicitud. Te escribimos cuando los talleres estén disponibles.';return}
catch(_){s.textContent='No se pudo enviar. Puedes mandarla por mensaje:'}finally{b.disabled=false}}
else s.textContent='Tu solicitud está escrita, pero todavía no se ha enviado. Cópiala y mándanosla por mensaje:';
ev('solicitar_informacion');document.getElementById('org-texto').textContent=txt;r.hidden=false;r.scrollIntoView({block:'nearest'})});
const oc=document.getElementById('org-copiar');if(oc)oc.onclick=async()=>{document.getElementById('org-copiado').textContent=await copia(document.getElementById('org-texto').textContent)?'Copiada. Ahora pégala en el mensaje.':'No se pudo copiar. Selecciona el texto y cópialo.'};
})();
