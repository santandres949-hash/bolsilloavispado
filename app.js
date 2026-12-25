// Página para instalar la app. No pide datos: solo mira qué aparato es para poner sus pasos primero.
(()=>{
const $=i=>document.getElementById(i),ua=navigator.userAgent,ev=n=>window.BAev&&BAev(n);
const ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),android=/Android/.test(ua),windows=/Windows/.test(ua);
const mio=$(ios?'app-iphone':android?'app-android':windows?'app-windows':'');if(mio){mio.classList.add('mio');mio.parentElement.prepend(mio)}
const b=$('instalar'),ver=$('ver-pasos'),s=$('app-estado');let aviso=null;
const lista=()=>{b.hidden=true;ver.hidden=true;s.textContent='Ya tienes la app instalada.'};
if(matchMedia('(display-mode:standalone)').matches||navigator.standalone){lista();return}
if(/FBAN|FBAV|Instagram|TikTok|musical_ly|BytedanceWebview/i.test(ua))s.textContent='Estás dentro de otra aplicación. Copia el enlace y ábrelo en Safari o en Chrome para instalar la app.';
const muestra=()=>{aviso=window.BAinstala;if(aviso){b.hidden=false;ver.className='btn claro'}};
addEventListener('ba-instala',muestra);muestra();
b.onclick=async()=>{if(!aviso)return;ev('abrir_instalar_app');aviso.prompt();const r=await aviso.userChoice;aviso=window.BAinstala=null;b.hidden=true;ver.className='btn';if(r.outcome!=='accepted')s.textContent='No se instaló. Puedes hacerlo cuando quieras con los pasos de abajo.'};
addEventListener('appinstalled',()=>{lista();s.textContent='Listo. Busca la abejita entre tus aplicaciones.'});
})();
