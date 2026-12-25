// Bolsillo Avispado: código compartido por la portada y las páginas de temas.
(()=>{
// Un enlace de campaña mal armado (/#revisar?utm_source=...) se corrige a /?utm_source=...#revisar para no perder de dónde llegó la persona.
const mal=location.hash.match(/^(#[\w-]+)\?(utm_[^#]*)$/);if(mal){history.replaceState(null,'',location.pathname+'?'+mal[2]+mal[1]);addEventListener('load',()=>document.querySelector(mal[1])?.scrollIntoView())}
// APP. Guarda una copia para abrir sin internet (sw.js) y recuerda si el navegador ofrece instalarla.
addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.BAinstala=e;dispatchEvent(new Event('ba-instala'))});
addEventListener('appinstalled',()=>window.BAev&&BAev('app_instalada'));
if('serviceWorker' in navigator&&/^(bolsilloavispado\.com|127\.0\.0\.1)$/.test(location.hostname))addEventListener('load',()=>navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).catch(()=>{}));
const muestra=document.documentElement.dataset.muestra==='1';

// ANALÍTICA (Umami). Solo se manda el NOMBRE del evento. Nunca lo que la persona escribe.
// El segundo dato es solo una etiqueta fija de la página (por ejemplo, el lugar del formulario).
const manda=(n,d)=>{try{d?window.umami?.track(n,d):window.umami?.track(n)}catch(e){}};
// Los nombres viejos siguen contando; estos también se cuentan con el nombre que usan las campañas.
const OTRO={completar_diagnostico_credito:'completar_plan_credito',copiar_plan_credito:'copiar_plan',solicitar_informacion:'solicitar_taller'};
const ev=window.BAev=(n,d)=>{manda(n,d);if(OTRO[n])manda(OTRO[n])};
const aqui=(location.pathname.split('/').pop()||'index.html').replace('.html','');
const REDES=[[/(^|\.)instagram\.com$/,'clic_instagram'],[/(^|\.)tiktok\.com$/,'clic_tiktok'],[/(^|\.)facebook\.com$/,'clic_facebook'],[/(^|\.)youtube\.com$/,'clic_youtube']];
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;
const h=a.getAttribute('href');
if(a.hostname==='wa.me')ev('compartir_whatsapp');else if(/facebook\.com\/sharer/.test(h))ev('compartir_facebook');
if(/(^|\/)(mi-)?plan-de-credito\.html/.test(h))ev('click_plan_credito');else if(/cursos\.html|interes=cursos/.test(h))ev('click_curso');else if(/talleres\.html|interes=talleres|#organizaciones$/.test(h))ev('click_taller');
if(a.dataset.ev){ev(a.dataset.ev);return}
if(/#revisar$/.test(h))ev('click_revisar_mensaje');else if(/#guia$/.test(h))ev('iniciar_guia_90_dias');
else for(const [r,n] of REDES)if(r.test(a.hostname))ev(n)});

// FECHA DE REVISIÓN. Un solo lugar para todas las guías. Se cambia SOLO cuando de verdad se revisó el contenido
// contra sus fuentes: Google pide no poner fechas nuevas si el contenido no cambió. La escribe en el idioma de la página.
const REVISADO='2026-12-24';
// Una página revisada otro día lleva su propia fecha: <span class="rev" data-rev="AAAA-MM-DD">.
// "Página actualizada" es otra cosa: la pone sola el sitio con el día en que se publicó esa versión, en hora de Nueva York.
const IDI={es:['es-US','Revisado el ','Página actualizada el '],en:['en-US','Reviewed ','Page updated '],pt:['pt-BR','Revisado em ','Página atualizada em '],fr:['fr-FR','Vérifié le ','Page mise à jour le ']};
const publicada=new Date(document.lastModified),hayFecha=publicada<Date.now()-60000; // sin ese dato el navegador da la hora actual: entonces no se muestra
document.querySelectorAll('.rev').forEach(n=>{const a=document.createElement('span');a.className='act';n.after(a)});
const fechas=()=>{const [loc,rev,act]=IDI[document.documentElement.lang]||IDI.es,en=(d,z)=>d.toLocaleDateString(loc,{day:'numeric',month:'long',year:'numeric',timeZone:z}),pon=(n,x)=>{if(n.textContent!==x)n.textContent=x};
document.querySelectorAll('.rev').forEach(n=>pon(n,rev+en(new Date((n.dataset.rev||REVISADO)+'T12:00:00Z'),'UTC')));
document.querySelectorAll('.act').forEach(n=>pon(n,hayFecha?(n.previousElementSibling?.matches('.rev')?' · ':' ')+act+en(publicada,'America/New_York')+(n.dataset.fin||''):''))};
fechas();new MutationObserver(fechas).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

// COMPARTIR. Cada <div class="comparte" data-t="texto" data-u="dirección"> recibe sus tres botones.
// Solo se comparte ese texto fijo y ese enlace, nunca un mensaje pegado por la persona.
const nodo=(t,x,c)=>{const n=document.createElement(t);if(x)n.textContent=x;if(c)n.className=c;return n};
const copia=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){}
const a=nodo('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();let b=false;try{b=document.execCommand('copy')}catch(e){}a.remove();return b};
window.BAcopia=copia;
window.BAcomparte=d=>{const {t,u,largo}=d.dataset;
const w=nodo('a',largo?'Compartir por WhatsApp':'WhatsApp','plano'),f=nodo('a',largo?'Compartir en Facebook':'Facebook','plano'),c=nodo('button','Copiar enlace','plano'),s=nodo('span');
w.href='https://wa.me/?text='+encodeURIComponent(t+' '+u+(u.includes('#')?'':'?utm_source=whatsapp&utm_medium=compartir'));f.href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(u+(u.includes('#')?'':'?utm_source=facebook&utm_medium=compartir'));
w.dataset.ev=f.dataset.ev='compartir_contenido';w.target=f.target='_blank';w.rel=f.rel='noopener';c.type='button';s.setAttribute('role','status');
c.onclick=async()=>{ev('compartir_contenido');s.textContent=await copia(u)?'Enlace copiado':'No se pudo copiar. Mantén presionado el enlace de arriba.'};d.append(w,f,c,s)};
document.querySelectorAll('.comparte').forEach(BAcomparte);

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
if(d.status==='success'){f.reset();ev('suscribirse',{lugar:aqui+(f.id?'-'+f.id:'')});if(f.dataset.ev)ev(f.dataset.ev);dice('Listo. Revisa tu correo para confirmar la suscripción. Si no lo ves, mira en correo no deseado.')}
else if(d.status==='quarantined'&&/^https:\/\/([a-z0-9-]+\.)*(kit|convertkit)\.com\//.test(d.url||''))location.href=d.url;
else dice('No se pudo guardar. Revisa que el correo esté bien escrito y prueba otra vez.')})});

// LISTA DE ESPERA Y ORGANIZACIONES (Kit). Pega aquí la dirección de cada formulario de Kit.
// Los campos personalizados tienen que existir en Kit con estos nombres: interes, nombre, organizacion, ciudad, tipo, participantes, tema, mensaje.
// Con la dirección vacía, la lista de espera no se muestra y la solicitud se prepara para mandarla por mensaje.
const ESPERA_URL='https://app.kit.com/forms/10380826/subscriptions',ORG_URL='https://app.kit.com/forms/10380831/subscriptions';
const mandar=async(url,correo,campos)=>{const f=new FormData;f.append('email_address',correo);for(const k in campos)if(campos[k])f.append('fields['+k+']',campos[k]);
const x=await fetch(url,{method:'POST',headers:{Accept:'application/json'},body:f});return x.json()};
const yaConfirmo=new URLSearchParams(location.search).get('correo')==='confirmado',CONF='¡Listo! Tu correo quedó confirmado. ';
document.querySelectorAll('form.espera').forEach(f=>{const s=f.querySelector('.estado'),bt=f.querySelector('button'),alt=f.parentElement.querySelector('.sin-espera');
const lista=ESPERA_URL||muestra;f.hidden=!lista;if(alt)alt.hidden=!!lista;
const pide=new URLSearchParams(location.search).get('interes');f.querySelectorAll('[name=interes]').forEach(c=>{if(c.value===pide)c.checked=true}); // viene marcada desde la portada
if(yaConfirmo&&lista){s.textContent=CONF+'Te escribimos cuando haya noticias.';addEventListener('load',()=>s.scrollIntoView({block:'center'}))}
f.addEventListener('submit',async e=>{e.preventDefault();if(f.elements.apellido2.value||bt.disabled)return;
const xs=f.dataset.interes?[f.dataset.interes]:[...f.querySelectorAll('[name=interes]:checked')].map(c=>c.value);
if(!xs.length){s.textContent='Marca por lo menos una opción.';return}
if(!ESPERA_URL||muestra){s.textContent='Esto es una vista previa: el formulario todavía no guarda correos.';return}
bt.disabled=true;s.textContent='Un momento…';let d;const co=f.elements.email_address.value.trim(),sem=f.elements.consejos?.checked;try{d=await mandar(ESPERA_URL,co,{interes:xs.join(', ')})}catch(_){}
bt.disabled=false;if(d&&d.status==='success'){f.reset();xs.forEach(x=>{ev('lista_espera',{interes:x});ev({cursos:'lista_espera_curso',guias:'lista_espera_guias',talleres:'lista_espera_talleres',novedades:'lista_espera_novedades'}[x]||'lista_espera_otro')});if(sem){mandar(KIT,co,{}).then(z=>{if(z.status==='success'){ev('suscribirse',{lugar:aqui+'-consejos'});ev('suscribirse_despues_diagnostico')}}).catch(()=>{})}s.textContent='Listo. Revisa tu correo para confirmar. Te escribimos cuando haya noticias.'}
else if(d&&d.status==='quarantined'&&/^https:\/\/([a-z0-9-]+\.)*(kit|convertkit)\.com\//.test(d.url||''))location.href=d.url;
else s.textContent='No se pudo guardar. Revisa tu correo y tu internet, y prueba otra vez.'})});

// ENLACES PAGADOS. Hoy no hay ninguno. Cuando los haya: <a data-pagado="nombre" href="...">.
// Se marcan solos con el aviso al lado y con rel="sponsored".
document.querySelectorAll('a[data-pagado]').forEach(a=>{a.rel='sponsored nofollow noopener';a.after(' ',nodo('small','Este enlace es una recomendación comercial. Bolsillo Avispado podría recibir una comisión, sin costo adicional para ti.','pagado'));a.addEventListener('click',()=>ev('clic_pagado',{nombre:a.dataset.pagado}))});
const im=document.getElementById('imprimir');if(im)im.onclick=()=>{ev('imprimir_hoja');print()};

const o=document.getElementById('org');
if(o&&(!ORG_URL||muestra))o.querySelector('button').textContent='Preparar mi solicitud';
if(o&&yaConfirmo&&aqui==='organizaciones'){const s=document.getElementById('org-estado');s.textContent=CONF+'Recibimos tu solicitud.';addEventListener('load',()=>s.scrollIntoView({block:'center'}))}
if(o)o.addEventListener('submit',async e=>{e.preventDefault();const s=document.getElementById('org-estado'),r=document.getElementById('org-listo');if(o.elements.apellido2.value)return;
const cs=[...o.querySelectorAll('[data-n]')],txt='Hola, quiero información para mi organización.\n\n'+cs.filter(c=>c.value.trim()).map(c=>c.dataset.n+': '+c.value.trim()).join('\n');
if(ORG_URL&&!muestra){const b=o.querySelector('button');b.disabled=true;s.textContent='Un momento…';const c={};const ex=[];cs.forEach(x=>{const v=x.value.trim();if(x.dataset.extra){if(v)ex.push(x.dataset.n+': '+v)}else if(x.name!=='correo')c[x.name]=v});if(ex.length)c.mensaje=ex.join('. ')+(c.mensaje?'. Mensaje: '+c.mensaje:''); // Kit no tiene campo propio para modalidad y fecha
c.interes='organizaciones';
try{const d=await mandar(ORG_URL,o.elements.correo.value.trim(),c);if(d.status!=='success')throw 0;o.reset();ev('solicitar_informacion');s.textContent='Gracias. Recibimos tu solicitud y te contactaremos cuando haya información disponible. Revisa tu correo para confirmarla.';return}
catch(_){s.textContent='No se pudo enviar. Puedes mandarla por mensaje:'}finally{b.disabled=false}}
else s.textContent='Tu solicitud está escrita, pero todavía no se ha enviado. Cópiala y mándanosla por mensaje:';
ev('solicitar_informacion');document.getElementById('org-texto').textContent=txt;r.hidden=false;r.scrollIntoView({block:'nearest'})});
const oc=document.getElementById('org-copiar');if(oc)oc.onclick=async()=>{document.getElementById('org-copiado').textContent=await copia(document.getElementById('org-texto').textContent)?'Copiada. Ahora pégala en el mensaje.':'No se pudo copiar. Selecciona el texto y cópialo.'};
})();
