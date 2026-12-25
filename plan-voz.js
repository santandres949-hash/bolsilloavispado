// Voz para Mi plan de crédito. Usa la voz y el reconocimiento del propio navegador: sin claves y sin servidor nuestro.
(()=>{
const NUM=[['1','uno','una','primer[oa]?','one','first','um','uma','primeir[oa]','un','une','premier','premiere'],['2','dos','segund[oa]','two','second','dois','duas','deux','deuxieme'],['3','tres','tercer[oa]?','three','third','terceir[oa]','trois','troisieme'],['4','cuatro','cuart[oa]','four','fourth','quatro','quart[oa]','quatre','quatrieme'],['5','cinco','quint[oa]','five','fifth','cinq','cinquieme'],['6','seis','sext[oa]','six','sixth','sixieme'],['7','siete','septim[oa]','seven','seventh','sete','setim[oa]','sept','septieme'],['8','ocho','octav[oa]','eight','eighth','oito','oitav[oa]','huit','huitieme']];
const limpia=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const DUDA=/\bno (lo )?se\b|\bno estoy segur|\bno tengo idea|not sure|don t know|\bdunno\b|no idea|\bnao sei\b|nao tenho certeza|je ne sais|\bsais pas\b|pas sur|quiza|tal vez|maybe|talvez|peut etre/;
const NO=/^(no|nao|non|nope|nunca|never|jamais|ninguna?)\b/,SI=/\b(si|yes|yeah|yep|sim|oui|claro|correcto)\b/;
const CLAVES={
caso:[['desconocida',/no (la |lo )?reconozc|no (la |lo )?conozc|no es mi[ao]|recogni[sz]e|not mine|nao reconhec|nao e minha|reconnais pas|identidad|identity|identidade|identite/],['cobrador',/cobra|collector|recouvrement/],['error',/\berror|equivoc|mistake|\berros?\b|erreur|incorrect/],['tarjetas',/tarjeta|\bcards?\b|cartao|cartoes|\bcartes?\b/],['atrasos',/atrasa|\blate\b|behind|retard/],['historial',/historial|sin credito|no tengo credito|history|historico|historique/],['deudas',/deuda|\bdebts?\b|divida|\bdettes?\b/]],
meta:[['disputar',/disput|\berror|contest|\berros?\b|erreur/],['proteger',/proteg|protect|\brobo\b|theft|roubo|\bvol\b|identi/],['deudas',/deuda|\bdebts?\b|divida|\bdettes?\b/],['saldo',/saldo|tarjeta|balance|\bcards?\b|cartao|cartoes|solde|\bcartes?\b/],['revisar',/revis|\bcheck\b|verif|reporte|\breports?\b|relatorio|rapport/],['aprender',/aprend|\blearn|appren|principio|beginning|comeco|debut/]]};
// Devuelve la respuesta entendida, una orden ('*atras', '*repite', '*nuevo', '*para') o null si hay duda
function entiende(dicho,clave,ops){const t=limpia(dicho);if(!t)return null;
if(/^(atras|volver|regresa|go back|back|voltar|volta|retour)\b/.test(t))return'*atras';
if(/^(repite|repitelo|repetir|otra vez|repeat|again|repita|repete|repeter|repetez)\b/.test(t))return'*repite';
if(/^(empezar de nuevo|empieza de nuevo|start over|comecar de novo|recommencer)\b/.test(t))return'*nuevo';
if(/^(para|parar|apaga|detente|callate|stop|desliga|arrete)$/.test(t))return'*para';
const vale=v=>ops.some(o=>o[0]===v)?v:null;
const n=t.replace(/^(la|el|el numero|numero|la numero|opcion|la opcion|respuesta|la respuesta|number|option|the|o|a|le|la reponse|numero|opcao) /,'').replace(/^(numero|number) /,'').replace(/ (one|opcion|option|opcao|reponse)$/,'');
for(let j=0;j<ops.length;j++)if(new RegExp('^('+NUM[j].join('|')+')$').test(n))return ops[j][0];
const h=CLAVES[clave];
if(h){const s=h.filter(z=>z[1].test(t)).map(z=>z[0]);
if(s[0]==='desconocida'||(s[0]==='cobrador'&&s.length<3))return s[0];
if(s.length===1)return s[0];if(s.length>1)return null;return DUDA.test(t)?vale('nose'):null}
if(DUDA.test(t))return vale('duda');
if(clave==='limite'&&/no tengo (ninguna )?(tarjeta|credito)|no tengo$|sin tarjeta|don t have|no cards|nao tenho|pas de carte/.test(t))return'sin';
if(clave==='pagos'){if(NO.test(t))return'no';if(/corriente|al dia|ya (los )?pag|caught up|up to date|em dia|a jour/.test(t))return'dia';if(/todavia|sigo|aun|still|ainda|encore|atrasad|behind/.test(t))return'si';return null} // un "sí" solo puede ser cualquiera de dos
if(clave==='reporte'){if(NO.test(t))return'no';if(/todavia no|aun no|no (lo )?he|not yet|haven t|ainda nao|pas encore|falta/.test(t))return'falta';if(/\bya\b|already|\bja\b|deja|revise/.test(t))return'si';return null}
if(NO.test(t))return vale('no');if(SI.test(t))return vale('si');return null}
if(typeof module!=='undefined'){module.exports={entiende};return}

const syn=window.speechSynthesis,Rec=window.SpeechRecognition||window.webkitSpeechRecognition,$=i=>document.getElementById(i);
if(!syn||!window.SpeechSynthesisUtterance||!window.BAplan)return;
const tr=x=>window.BAtr?BAtr(x):x,LG={es:'es-US',en:'en-US',pt:'pt-BR',fr:'fr-FR'},lengua=()=>document.documentElement.lang;
let activa=false,turno=0,rec=null,mic=!!Rec,fallos=0;
$('voz').hidden=false;$('p-escuchar').hidden=false;
if(!Rec){$('voz-boton').textContent='Escuchar las preguntas';$('voz-nota').textContent='Te leo las preguntas en voz alta y tú tocas la respuesta. Este navegador no deja contestar con la voz.';$('voz-habla').hidden=true}
const dice=x=>{$('voz-dice').textContent=x};
// Escoge la voz más natural que tenga el aparato en ese idioma
const voz=()=>{const l=lengua(),v=syn.getVoices().filter(z=>z.lang.toLowerCase().replace('_','-').startsWith(l));
const p=z=>(/natural|neural|premium|enhanced|mejorada|siri/i.test(z.name)?40:0)+(/google/i.test(z.name)?25:0)+(/paulina|monica|mónica|samantha|luciana|amelie|audrey/i.test(z.name)?15:0)+(/es[-_](us|mx|419)|en[-_]us|pt[-_]br|fr[-_](fr|ca)/i.test(z.lang)?10:0)-(/eloquence|compact|espeak|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i.test(z.name)?60:0);
return v.sort((a,b)=>p(b)-p(a))[0]};
const calla=()=>{turno++;syn.cancel();if(rec){const r=rec;rec=null;try{r.abort()}catch(e){}}$('voz-barra').classList.remove('oye')};
// Lee frase por frase: los navegadores cortan los textos largos
const lee=async xs=>{const yo=++turno;syn.cancel();dice('Te estoy leyendo.');
for(const x of xs.flatMap(z=>tr(z).match(/[^.!?:]+[.!?:]*/g)||[]).map(z=>z.trim()).filter(z=>/[\p{L}\p{N}]/u.test(z))){
await new Promise(ok=>{const u=new SpeechSynthesisUtterance(x),v=voz();u.lang=v?v.lang:LG[lengua()];if(v)u.voice=v;u.rate=1;const t=setTimeout(ok,3000+x.length*140);u.onend=u.onerror=()=>{clearTimeout(t);ok()};lee.u=u;syn.speak(u)});
if(yo!==turno)return false}return true};
function oye(){if(!mic||!activa||BAplan.ve().plan)return;const yo=++turno;syn.cancel();const r=rec=new Rec;r.lang=LG[lengua()];r.maxAlternatives=4;r.interimResults=false;r.continuous=false;let hecho=false;
r.onstart=()=>{if(yo===turno){dice('Te escucho. Di tu respuesta o el número.');$('voz-barra').classList.add('oye')}};
r.onresult=e=>{if(yo!==turno)return;hecho=true;const a=[...e.results[e.results.length-1]].map(z=>z.transcript);contesta(a)};
r.onerror=e=>{if(yo!==turno)return;hecho=true;$('voz-barra').classList.remove('oye');
if(['not-allowed','service-not-allowed','audio-capture'].includes(e.error)){mic=false;$('voz-habla').hidden=true;dice('No hay permiso para el micrófono. Te sigo leyendo y tú tocas la respuesta.')}else dice('Toca “Hablar ahora” y contesta, o toca una respuesta.')};
r.onend=()=>{if(yo!==turno)return;$('voz-barra').classList.remove('oye');rec=null;if(!hecho)dice('Toca “Hablar ahora” y contesta, o toca una respuesta.')};
try{r.start()}catch(e){dice('Toca “Hablar ahora” y contesta, o toca una respuesta.')}}
async function contesta(xs){const e=BAplan.ve();if(e.plan)return;$('voz-barra').classList.remove('oye');
let v=null;for(const x of xs){v=entiende(x,e.clave,e.o);if(v)break}
if(v==='*para')return apaga();if(v==='*repite')return sigue();if(v==='*atras')return e.i?BAplan.atras():sigue();if(v==='*nuevo')return BAplan.reinicia();
if(!v){fallos++;if(await lee(['No te entendí bien. Di el número de tu respuesta.',...(fallos>1?numeradas(e):[])]))oye();return}
fallos=0;if(await lee(['Entendí:',e.o.find(o=>o[0]===v)[1]]))BAplan.responde(v)}
const numeradas=e=>e.o.map((o,j)=>(j+1)+', '+tr(o[1]));
async function sigue(){if(!activa)return;const e=BAplan.ve();
if(e.plan){const p=e.plan,fin=await lee(['Este es tu plan.',p.t+'.',p.x,...(p.nota?[p.nota]:[]),'Haz esto primero:',...p.primero,'Después haz esto:',...p.despues,'Información educativa, no es asesoría legal ni financiera. No garantiza un aumento del puntaje.','Para seguir, toca el botón de tu siguiente paso.']);if(fin)dice('Listo. Toca “Repetir” para oírlo otra vez.');return}
if(await lee([e.q,'Estas son las respuestas.',...numeradas(e)]))mic?oye():dice('Toca “Hablar ahora” y contesta, o toca una respuesta.')}
function prende(){activa=true;fallos=0;$('voz-barra').hidden=false;$('voz').hidden=true;$('voz-habla').hidden=!mic||!!BAplan.ve().plan;window.BAev&&BAev('usar_voz_plan');sigue()}
function apaga(){activa=false;calla();$('voz-barra').hidden=true;$('voz').hidden=false}
$('voz-boton').onclick=prende;$('p-escuchar').onclick=prende;$('voz-para').onclick=apaga;$('voz-repite').onclick=sigue;$('voz-habla').onclick=oye;
addEventListener('ba-plan',()=>{if(!activa)return;calla();$('voz-habla').hidden=!mic||!!BAplan.ve().plan;sigue()});
// Cambiar de idioma, salir o esconder la página detiene la voz
new MutationObserver(()=>{if(activa){calla();setTimeout(sigue,300)}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
addEventListener('pagehide',calla);document.addEventListener('visibilitychange',()=>{if(document.hidden&&activa){calla();dice(BAplan.ve().plan?'Listo. Toca “Repetir” para oírlo otra vez.':'Toca “Hablar ahora” y contesta, o toca una respuesta.')}});
syn.getVoices();
})();
