// Mi plan para mejorar el crédito. Funciona con reglas fijas, sin inteligencia artificial.
// Las respuestas se quedan en este navegador. No se mandan a Umami, a Kit ni a nadie.
(()=>{
const D='https://bolsilloavispado.com/';
// H: herramientas que ya existen. [nombre, dirección, para qué sirve, texto del botón principal]
const H={
reporte:['Pedir el reporte oficial','https://www.annualcreditreport.com','AnnualCreditReport.com, gratis. La página está en inglés.','Revisar mis reportes'],
leer:['Academia: pide y lee tus reportes','./#leccion-2','Lección 2: qué buscar en cada cuenta.','Aprender a leer mi reporte'],
carta:['Hacer la carta de disputa','./#carta','Solo si el dato de verdad está mal. En inglés y español.','Hacer mi carta'],
disputar:['Ver cómo disputar un error','como-disputar-un-error.html','Paso a paso, con las direcciones.','Ver cómo disputar'],
lec3:['Academia: corrige los errores','./#leccion-3','Lección 3: qué se puede disputar.','Ir a la Academia'],
congelar:['Congelar el crédito','como-congelar-tu-credito.html','Gratis, en las tres compañías.','Congelar mi crédito'],
robo:['Visitar RobodeIdentidad.gov','https://www.robodeidentidad.gov','El sitio oficial del gobierno para robo de identidad.','Ir a RobodeIdentidad.gov'],
calc:['Usar la calculadora','./#calculadora','Cuánto usas de cada tarjeta.','Usar la calculadora'],
guia:['Guía de 90 días','./#guia','12 pasos que puedes ir marcando.','Empezar la guía'],
lec5:['Academia: baja tus tarjetas','./#leccion-5','Lección 5: cuánto usas de tu límite.','Ir a la Academia'],
lec4:['Academia: paga siempre a tiempo','./#leccion-4','Lección 4: qué hacer para no atrasarte.','Ir a la Academia'],
acreedor:['Qué decirle a la compañía','./#caso-5','Pasos si no te alcanza para pagar.','Ver qué decir'],
cobrador:['Qué hacer si llama un cobrador','./#caso-2','Tus pasos y tus derechos, con enlaces oficiales.','Ver qué hacer con el cobrador'],
dudas:['Respuestas rápidas','./#asistente','Dudas comunes, contestadas.','Ver respuestas'],
fuentes:['Fuentes oficiales','fuentes.html','Los sitios del gobierno que usamos.','Ver las fuentes'],
academia:['Academia','./#academia','Siete lecciones cortas, en orden.','Ir a la Academia'],
historial:['Cómo empezar sin historial','./#caso-7','Primeros pasos para construir crédito.','Ver cómo empezar'],
deudas:['Bola de nieve o interés más alto','./#articulos','Las dos formas de escoger qué deuda pagar primero.','Ver las dos formas'],
revisor:['Revisar un mensaje','./#revisar','Mira si un mensaje tiene señales de estafa.','Revisar el mensaje'],
temas:['Guías por tema','./#temas','Una página corta para cada duda, con pasos y fuentes oficiales.','Ver las guías']};

const PREG=[
['caso','¿Qué quieres resolver primero?',[['error','Encontré un error en mi reporte.'],['desconocida','Hay una cuenta que no reconozco.'],['tarjetas','Mis tarjetas están muy llenas.'],['atrasos','Tengo pagos atrasados.'],['cobrador','Me está llamando un cobrador.'],['historial','No tengo historial de crédito.'],['deudas','Quiero organizar mis deudas.'],['nose','No sé cuál es mi problema.']]],
['reporte','¿Tienes acceso a tu reporte de crédito?',[['si','Sí, ya lo revisé.'],['falta','Sí, pero todavía no lo reviso.'],['no','No.'],['duda','No estoy seguro.']]],
['cuenta','¿Encontraste una cuenta que no reconoces?',[['si','Sí.'],['no','No.'],['duda','No estoy seguro.']]],
['limite','¿Tus tarjetas están cerca del límite?',[['si','Sí.'],['no','No.'],['duda','No sé.'],['sin','No tengo tarjetas.']]],
['pagos','¿Tienes pagos atrasados?',[['no','No.'],['dia','Sí, pero ya me puse al corriente.'],['si','Sí, todavía estoy atrasado.'],['duda','No estoy seguro.']]],
['meta','¿Qué quieres hacer primero?',[['revisar','Revisar mis reportes.'],['disputar','Disputar un error.'],['saldo','Bajar el saldo de una tarjeta.'],['deudas','Organizar mis deudas.'],['proteger','Protegerme contra robo de identidad.'],['aprender','Aprender desde el principio.']]]];

const PROMESA='No le pagues a quien te prometa subir tu puntaje o borrar información correcta.';
// Cada caso: título, explicación, primeros pasos, pasos después, herramientas, errores que evitar, botón principal
const C={
error:{t:'Corregir un error en tu reporte',x:'Tu primer paso es revisar exactamente qué información está incorrecta. Disputa solamente información que sea falsa, incompleta o que no te pertenezca.',
a:['Marca en una copia del reporte cada dato que esté mal.','Junta copias de tus pruebas. Guarda los originales.','Prepara tu carta y revisa que todo lo que dice sea verdad.'],
d:['Manda la carta a la compañía de crédito que muestra el error y avisa también al negocio que lo reportó.','Guarda copias y revisa la respuesta por escrito.'],
h:['reporte','carta','disputar','lec3'],e:['No disputes información que sabes que es verdadera.','No mandes tus documentos originales.',PROMESA],b:'carta'},
desconocida:{t:'Aclarar una cuenta que no reconoces',x:'Una cuenta que no reconoces puede ser un error o una señal de robo de identidad. Primero confirma si la cuenta aparece en tus reportes y revisa si pertenece a un negocio conocido.',
a:['Busca la cuenta en tus tres reportes: Equifax, Experian y TransUnion.','Mira si el nombre es de una tienda, un banco o un cobrador de algo que sí es tuyo.','Si sigues sin reconocerla, congela tu crédito. Es gratis.'],
d:['Si confirmas que alguien usó tus datos, entra a RobodeIdentidad.gov y sigue su plan.','Haz una carta solo si la información es incorrecta o no te pertenece.'],
h:['reporte','congelar','robo','carta'],e:['No digas que es fraude hasta comprobarlo.','No llames a números que te lleguen por mensaje. Busca tú el teléfono del negocio.','No pagues una cuenta que no reconoces sin comprobarla antes.'],b:'congelar'},
tarjetas:{t:'Bajar el saldo de tus tarjetas',x:'Tu siguiente paso es calcular cuánto utilizas de cada tarjeta y crear un plan para bajar los saldos. El 30% es una referencia común, no una regla universal ni una garantía de aumento del puntaje.',
a:['Anota el saldo y el límite de cada tarjeta.','Calcula cuánto usas de cada una.','Paga el mínimo en todas y pon lo extra en una sola.'],
d:['Deja de usar esa tarjeta mientras la bajas.','Sigue la guía de 90 días y marca tu avance.'],
h:['calc','guia','lec5'],e:['No dejes de pagar el mínimo en las otras tarjetas.','No pidas otra tarjeta solo para tener más límite.',PROMESA],b:'calc'},
atrasos:{t:'Ponerte al día con tus pagos',x:'Paga al menos el mínimo si puedes y comunícate con la compañía antes de la fecha de pago si sabes que no podrás pagar. No esperes a que te llamen.',
a:['Haz una lista de lo que debes y la fecha de cada pago.','Paga por lo menos el mínimo en lo que puedas.','Si no te alcanza, llama a la compañía y pregunta qué opciones tienes.'],
d:['Pide por escrito cualquier acuerdo.','Pon el pago mínimo en automático si tu cuenta lo aguanta.'],
h:['guia','lec4','acreedor'],e:['No ignores las cartas ni las llamadas de tu compañía.','No creas a quien te prometa borrar atrasos que son verdaderos.','No aceptes un acuerdo que no puedas pagar.'],b:'guia'},
cobrador:{t:'Comprobar quién te está cobrando',x:'Guarda las comunicaciones, verifica quién está cobrando y revisa tus derechos. No entregues información privada ni realices pagos usando enlaces recibidos por mensajes sin verificar.',
a:['Pide el nombre del cobrador, su compañía, su dirección y su teléfono.','Pide por escrito cuánto debes y a quién.','Guarda cada carta, mensaje y fecha de llamada.'],
d:['Compara la deuda con tus reportes y con tus propios recibos.','Si no la reconoces, dispútala por escrito dentro de los 30 días de recibir el aviso.'],
h:['cobrador','dudas','fuentes','revisor'],e:['No pagues por un enlace que te llegó por mensaje.','No des tu Seguro Social ni tu cuenta de banco por teléfono.','Si te llega una demanda, no la ignores: busca un abogado o ayuda legal gratis.'],b:'cobrador'},
historial:{t:'Empezar tu historial de crédito',x:'Empieza revisando qué información ya existe sobre ti y aprende cómo construir crédito de manera responsable. No solicites muchas cuentas al mismo tiempo.',
a:['Pide tus reportes para ver si ya hay algo a tu nombre.','Aprende lo básico en la Academia.','Pregunta en tu banco o cooperativa qué opciones tienen para empezar.'],
d:['Si abres una cuenta, confirma que la reporten a las tres compañías de crédito.','Haz compras pequeñas y paga siempre a tiempo.'],
h:['academia','historial','guia','dudas'],e:['No pidas varias tarjetas o préstamos a la vez.','No uses un número que te vendan como “identidad de crédito” nueva.',PROMESA],b:'academia'},
deudas:{t:'Ordenar tus deudas',x:'Paga el mínimo de todas las cuentas y utiliza el dinero adicional en una sola deuda. Puedes elegir entre empezar por la deuda más pequeña o por la que tenga el interés más alto.',
a:['Escribe cada deuda con su saldo, su interés y su pago mínimo.','Escoge una: la más pequeña o la de interés más alto.','Paga el mínimo en todas y pon lo extra en esa.'],
d:['Cuando termines una, pasa ese dinero a la siguiente.','Revisa tu lista una vez al mes.'],
h:['guia','deudas'],e:['No dejes de pagar unas deudas para pagar otra.','Ten cuidado con quien cobra por adelantado para “eliminar” tus deudas.','No saques un préstamo caro para tapar otro.'],b:'guia'},
nose:{t:'Saber dónde estás parado',x:'Todavía no hace falta que sepas cuál es tu problema. Empieza por ver tus reportes: ahí se nota qué está bien y qué necesita atención.',
a:['Pide tus tres reportes de crédito. Son gratis.','Revisa tu nombre, tus cuentas, los saldos y las fechas de atraso.','Marca lo que no conozcas y lo que esté mal.'],
d:['Con lo que encuentres, vuelve y haz otra vez estas preguntas.','Sigue la Academia desde la primera lección.'],
h:['reporte','leer','academia','guia','temas'],e:['No pagues por ver tus reportes: hay una forma gratis y oficial.',PROMESA],b:'reporte'}};
// Lo que la persona dijo que quiere hacer primero (pregunta 6)
const QUERIA={revisar:'También querías revisar tus reportes: aprende qué buscar en ellos.',disputar:'Querías disputar un error: hazlo solo cuando tengas claro qué dato está mal.',saldo:'También querías bajar el saldo de una tarjeta: calcula cuánto usas.',deudas:'También querías organizar tus deudas: escoge cuál pagar primero.',proteger:'También querías protegerte contra el robo de identidad: congela tu crédito gratis.',aprender:'También querías aprender desde el principio: empieza por la primera lección.'};
const META={revisar:'reporte',disputar:'disputar',saldo:'calc',deudas:'deudas',proteger:'congelar',aprender:'academia'};

function plan(r){
let caso=r.caso,nota='';
// "No sé": se busca la señal más urgente en las otras respuestas
if(caso==='nose'){caso=r.cuenta==='si'?'desconocida':r.pagos==='si'?'atrasos':r.limite==='si'?'tarjetas':r.meta==='disputar'?'error':r.meta==='saldo'&&r.limite!=='sin'?'tarjetas':r.meta==='deudas'?'deudas':'nose';
if(caso!=='nose')nota='No estabas seguro, así que escogimos esto por tus otras respuestas.'}
const c=C[caso],visto=r.reporte==='si',a=[...c.a],x=[],h=[...c.h],e=[...c.e];let b=c.b;
// Casos que dependen del reporte: sin verlo primero no se manda a disputar ni a congelar
if(!visto){
if(['error','desconocida'].includes(caso)){a.unshift('Pide tus reportes gratis y míralos antes de hacer otra cosa.');b='reporte';if(!h.includes('leer'))h.push('leer')}
else if(caso==='historial')b='reporte';
else if(caso!=='nose')x.push([3,'Pide tus reportes gratis y revísalos.','reporte'])}
if(caso==='historial'&&!h.includes('reporte'))h.unshift('reporte');
if(caso==='nose'&&visto){a[0]='Vuelve a mirar tus tres reportes con calma.';b=META[r.meta]==='reporte'||(r.meta==='saldo'&&r.limite==='sin')?'leer':META[r.meta]}
if(caso!=='desconocida'){
if(r.cuenta==='si')x.push([0,'Dijiste que hay una cuenta que no reconoces. Confirma en tus reportes de quién es antes de disputarla.','congelar']);
else if(r.cuenta==='duda')x.push([4,'Mira si hay cuentas que no conozcas en tus reportes.','leer'])}
else if(r.cuenta==='no')nota='Dijiste que hay una cuenta que no reconoces y también que no la encontraste. Confírmalo primero en tus reportes.';
if(caso!=='atrasos'){
if(r.pagos==='si')x.push([1,'Paga al menos el mínimo de lo que está atrasado, o llama a la compañía.','acreedor']);
else if(r.pagos==='dia')x.push([5,'Revisa que tu reporte muestre bien la fecha y la cantidad de esos atrasos.','leer']);
else if(r.pagos==='duda')x.push([5,'Revisa las fechas de pago de cada cuenta.','lec4'])}
else if(r.pagos==='dia'){a.splice(0,3,'Pon una alarma unos días antes de cada fecha de pago.','Pon el pago mínimo en automático si tu cuenta lo aguanta.','Revisa que tu reporte muestre bien la fecha y la cantidad del atraso.');nota='Ya te pusiste al corriente. Ahora se trata de no volver a atrasarte.'}
if(caso!=='tarjetas'){
if(r.limite==='si')x.push([2,'Calcula cuánto usas de tus tarjetas y no las llenes más.','calc']);
else if(r.limite==='duda')x.push([6,'Compara el saldo y el límite de cada tarjeta.','calc'])}
else if(r.limite==='sin'){nota='Dijiste que tus tarjetas están llenas y también que no tienes tarjetas. Confirma en tu reporte qué cuentas aparecen.';b='reporte';a.splice(0,3,'Pide tus reportes gratis y mira qué tarjetas aparecen a tu nombre.','Si una no es tuya, trátala como una cuenta que no reconoces.','Si sí es tuya, calcula cuánto usas de su límite.');h.unshift('reporte')}
const m=META[r.meta];
if(m!==b&&!h.includes(m)&&!(m==='calc'&&r.limite==='sin'))x.push([2.5,QUERIA[r.meta],m]);
x.sort((p,q)=>p[0]-q[0]);
// Lo que sobra de los primeros pasos pasa a los siguientes. Máximo tres en cada bloque.
const primero=a.slice(0,3),urg=x.filter(p=>p[0]<2).map(p=>p[1]),luego=x.filter(p=>p[0]>=2).map(p=>p[1]),fin=c.d.slice(caso==='atrasos'&&r.pagos==='dia'?2:0);
if(!fin.length&&!urg.length&&!luego.length)fin.push('Sigue la guía de 90 días y marca tu avance.');
const despues=[...urg,...a.slice(3),...(luego.length?[fin[0],luego[0],...fin.slice(1),...luego.slice(1)]:fin)].filter(Boolean).slice(0,3);
x.forEach(p=>{if(despues.includes(p[1])&&!h.includes(p[2]))h.push(p[2])});
if(!h.includes(b))h.unshift(b);
if(caso==='deudas'&&r.limite==='si'&&!h.includes('calc'))h.push('calc');
// Quien todavía no vio su reporte siempre recibe el enlace oficial
if(!visto&&!h.includes('reporte'))h.splice(1,0,'reporte');
return{caso,nota,t:c.t,x:c.x,primero,despues,h:h.slice(0,7),e,b}}
if(typeof module!=='undefined'){module.exports={plan,PREG,H,C};return}

const $=i=>document.getElementById(i),nodo=(t,x,c)=>{const n=document.createElement(t);if(x)n.textContent=x;if(c)n.className=c;return n};
const ev=(...a)=>window.BAev&&BAev(...a),f=$('preguntas-plan'),caja=$('caja'),res=$('resultado'),quiz=$('diagnostico');
const lee=(s,k)=>{try{return JSON.parse(s().getItem(k))}catch(e){return null}},pon=(s,k,v)=>{try{v===null?s().removeItem(k):s().setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const ses=()=>sessionStorage,loc=()=>localStorage,vale=r=>r&&PREG.every(([k,,o])=>o.some(z=>z[0]===r[k]));
let i=0,r={},empezo=false,actual=null;
const empieza=()=>{if(!empezo){empezo=true;ev('iniciar_diagnostico_credito')}};
const avisa=()=>dispatchEvent(new Event('ba-plan'));
function pinta(foco){const [k,q,o]=PREG[i],g=nodo('fieldset');g.className='opc';const l=nodo('legend',q);l.tabIndex=-1;g.append(l);
o.forEach(([v,t])=>{const b=nodo('label'),n=nodo('input');n.type='radio';n.name=k;n.value=v;n.checked=r[k]===v;b.append(n,nodo('span',t));g.append(b)});
g.setAttribute('aria-describedby','falta');caja.replaceChildren(g);$('falta').textContent='';
$('cuantas').textContent='Pregunta '+(i+1)+' de '+PREG.length;$('barra-plan').setAttribute('aria-valuenow',i+1);$('barra-plan').firstElementChild.style.width=(i+1)/PREG.length*100+'%';
$('atras').disabled=!i;$('sigue').textContent=i===PREG.length-1?'Ver mi plan':'Continuar';
avisa();if(foco){l.focus({preventScroll:true});if(quiz.getBoundingClientRect().top<0||l.getBoundingClientRect().bottom>innerHeight)f.scrollIntoView({block:'start'})}}
f.addEventListener('change',e=>{if(e.target.type==='radio'){empieza();r[e.target.name]=e.target.value;$('falta').textContent=''}});
f.addEventListener('submit',e=>{e.preventDefault();if(!r[PREG[i][0]]){$('falta').textContent='Escoge una respuesta para continuar.';caja.querySelector('input').focus();return}
if(i<PREG.length-1){i++;pinta(true)}else{ev('completar_diagnostico_credito');pon(ses,'ba-plan',r);muestra(true)}});
$('atras').onclick=()=>{if(i){i--;pinta(true)}};
const reinicia=()=>{r={};i=0;actual=null;empezo=false;pon(ses,'ba-plan',null);res.hidden=true;quiz.hidden=false;$('confirma').hidden=true;$('guardado').hidden=!vale(lee(loc,'ba-plan'));pinta();f.scrollIntoView();caja.querySelector('legend').focus({preventScroll:true})};
document.querySelectorAll('.reinicia').forEach(b=>b.onclick=reinicia);
$('empezar').onclick=e=>{e.preventDefault();if(actual){reinicia();empieza();return}empieza();f.scrollIntoView();caja.querySelector('legend').focus({preventScroll:true})};
const enlace=(k,c,txt)=>{const [n,u]=H[k],a=nodo('a',txt||n,c);a.href=u;a.dataset.ev='usar_herramienta_recomendada';return a};
const lista=(id,xs)=>$(id).replaceChildren(...xs.map(x=>nodo('li',x)));
function muestra(foco){actual=plan(r);const p=actual;
$('p-titulo').textContent=p.t;$('p-texto').textContent=p.x;$('p-nota').textContent=p.nota;$('p-nota').hidden=!p.nota;
lista('p-primero',p.primero);lista('p-despues',p.despues);lista('p-evita',p.e);
$('p-tools').replaceChildren(...p.h.map(k=>{const a=enlace(k,'','');a.dataset.url=new URL(H[k][1],D).href.replace(/^https:\/\/(www\.)?/,'');a.replaceChildren(nodo('b',H[k][0]),nodo('span',H[k][2]));return a}));
$('p-boton').replaceChildren(enlace(p.b,'btn',H[p.b][3]));
$('p-estado').textContent='';$('confirma').hidden=true;$('p-guardar').textContent=lee(loc,'ba-plan')?'Actualizar mi plan guardado':'Guardar mi plan en este dispositivo';
quiz.hidden=true;res.hidden=false;avisa();if(foco){res.scrollIntoView();$('p-h').focus({preventScroll:true})}}
const tr=x=>window.BAtr?BAtr(x):x;
const texto=p=>[tr('MI PLAN PARA MEJORAR EL CRÉDITO'),'',tr('Mi prioridad:')+' '+tr(p.t),tr(p.x),...(p.nota?[tr(p.nota)]:[]),'',tr('Haz esto primero:'),...p.primero.map((x,j)=>(j+1)+'. '+tr(x)),'',tr('Después haz esto:'),...p.despues.map((x,j)=>(j+1)+'. '+tr(x)),'',tr('Herramientas:'),...p.h.map(k=>'- '+tr(H[k][0])+': '+new URL(document.documentElement.lang!=='es'&&k==='robo'?'https://www.identitytheft.gov':H[k][1],D).href),'',tr('Evita estos errores:'),...p.e.map(x=>'- '+tr(x)),'',tr('Información educativa, no es asesoría legal ni financiera. No garantiza un aumento del puntaje.'),tr('Hecho en')+' '+D+'mi-plan-de-credito.html'].join('\n');
$('p-copiar').onclick=async()=>{const ok=await BAcopia(texto(actual));if(ok)ev('copiar_plan_credito');$('p-estado').textContent=ok?'Plan copiado. Pégalo en tus notas. Si lo mandas por mensaje, quien lo reciba verá tu plan.':'No se pudo copiar. Usa el botón de imprimir.'};
$('p-imprimir').onclick=()=>print();
$('p-guardar').onclick=()=>{const ok=pon(loc,'ba-plan',r);$('p-estado').textContent=ok?'Plan guardado. Vuelve a esta página en este dispositivo para verlo.':'Tu navegador no dejó guardarlo. Cópialo o imprímelo.';if(ok){ev('guardar_plan');$('guardado').hidden=true}};
// Confirmación dentro de la página, sin ventanas emergentes. Sirve para los dos botones de borrar.
const confirma=(tras,hecho)=>{const c=$('confirma');tras.after(c);c.hidden=false;$('confirma-no').focus();
$('confirma-no').onclick=()=>{c.hidden=true;tras.querySelector('.borra').focus()};
$('confirma-si').onclick=()=>{pon(loc,'ba-plan',null);c.hidden=true;$('guardado').hidden=true;$('p-guardar').textContent='Guardar mi plan en este dispositivo';hecho()}};
$('p-borrar').onclick=()=>{if(!lee(loc,'ba-plan')){$('confirma').hidden=true;$('p-estado').textContent='No hay ningún plan guardado en este dispositivo.';return}confirma($('p-acciones'),()=>{$('p-estado').textContent='Tu plan guardado se borró de este dispositivo.';$('p-guardar').focus()})};
$('ver-guardado').onclick=()=>{r=lee(loc,'ba-plan');pon(ses,'ba-plan',r);muestra(true)};
$('borrar-guardado').onclick=()=>confirma($('guardado-acc'),()=>caja.querySelector('legend').focus());
// Lo usa plan-voz.js
window.BAplan={ve:()=>res.hidden?{i,clave:PREG[i][0],q:PREG[i][1],o:PREG[i][2]}:{plan:actual},
responde:v=>{const n=caja.querySelector('input[value="'+v+'"]');if(!n)return;n.click();f.requestSubmit()},atras:()=>$('atras').click(),reinicia};
f.hidden=false;pinta();
const s=lee(ses,'ba-plan'),g=lee(loc,'ba-plan');
if(vale(s)){r=s;empezo=true;muestra()}else if(vale(g))$('guardado').hidden=false;
})();
