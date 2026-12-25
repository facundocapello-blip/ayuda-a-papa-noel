const Enlace=(()=>{
const one=id=>document.getElementById(id);
const mobile=document.body.classList.contains('mando');
const key=mobile?new URLSearchParams(location.hash.slice(1)).get('mando'):window.red?.token;
const actions=[
['Seguir','¡A repartir!','M12 6Q8 4 8 10V38Q8 44 13 41L39 27Q44 24 39 21Z'],
['Pausa','¡Pausa!','M8 6H20V42H8Z M28 6H40V42H28Z'],
['Rebobinar','¡Rebobiná!','M23 7L2 24L23 41V25L45 41V7L23 23Z'],
['Cámara lenta','¡Más lento!','M4 30Q3 13 20 13Q35 13 35 30ZM4 32H36Q40 32 40 25A6 6 0 1 1 46 22Q46 37 31 37V42H24V37H15V42H8V37Q1 37 1 32Z'],
['Bailar','¡A bailar!','M15 9L41 4V33A8 7 0 1 1 36 26V15L20 19V37A8 7 0 1 1 15 30Z'],
['Dormir','¡A dormir!','M33 4A21 21 0 1 0 44 35A23 23 0 0 1 33 4M15 7L18 13L24 16L18 19L15 25L12 19L6 16L12 13Z'],
['La abuela manda','¡Sí, abuela!','M24 43Q-4 24 4 12Q12 0 24 13Q36 0 44 12Q52 24 24 43']
]
const orders=[
['¡Seguí','repartiendo!','#65edc4'],
['¡Quedate','quieto!','#ffcc59'],
['¡Un paso','atrás!','#8ad8ff'],
['¡Movete','en cámara lenta!','#ffe191'],
['¡Bailá!','','#ff9ece'],
['¡Hacete','el dormido!','#b5bfff'],
['¡Saludá','a la abuela!','#ff8299']
];

let view='menu',source,current,seen=-1,timer,pending=Promise.resolve(),state=0,showQR=false,awake;
const message=s=>{one(mobile?'signal':'estado').textContent=s};
const valid=key&&/^[0-9a-f]{32}$/.test(key);
function display(i){
 if(i==null||!orders[i]){one('order').hidden=true;return}
 const [first,second,color]=orders[i],panel=one('order');
 one('line1').textContent=first;one('line2').textContent=second;
 panel.style.setProperty('--highlight',color);
 panel.style.setProperty('--size',Math.min(19,157/Math.max(first.length,second.length))+'vw');
 one('glyph').setAttribute('d',actions[i][2]);
 panel.hidden=false;
}
function phase(p){
 view=p;state=0;clearTimeout(timer);
 one('negro').hidden=p!=='orden';display(null);
 document.body.classList.toggle('enVivo',p==='orden');
 if(valid)pending=pending.then(()=>fetch('/phase?k='+key+'&p='+p,{method:'POST'})).catch(()=>{});
}
function drawState(data){
 const d=data||{},connected=d.pc===true;
 if(mobile){
   let locked=!connected||d.phase==='juego';
   document.body.classList.toggle('espera',locked);
   for(let [i,b] of Array.from(one('keys').children).entries()){
     b.disabled=locked;
     b.setAttribute('aria-pressed',String(d.mode===i&&!locked))
   }
   message(!valid?'Escaneá el QR de la compu':!connected?'Reconectando… Tocá para reintentar':d.phase==='juego'?'Están jugando · Esperá tu turno':d.phase==='menu'?'En línea · Podés probar':'¡Ahora mandás vos!');
   return
 }
 const linked=!!d.phone;
 one('vinculo').classList.toggle('ok',linked);
 message(!valid?'Modo sin celular':!window.red.lan?'Falta la red local':!connected?'Reconectando…':linked?'Celular conectado':'Escaneá el QR');
 one('nota').textContent=!valid?'Abrí Abrir.cmd para usar el control.':!window.red.lan?'Conectá ambos a un punto de acceso y reiniciá.':linked?'Probá un botón. Al jugar, se bloquea hasta que termine el cascabel.':'Usá la cámara del celu en la misma red que la compu.';
 one('qr').hidden=!valid||!window.red?.lan||linked&&!showQR;
 one('revisar').hidden=!linked;
 one('revisar').textContent=showQR?'Ocultar QR':'Ver QR otra vez';
 if(!connected||d.phase!==view||seen===d.seq)return;
 seen=d.seq;
 if(view==='orden'){state=d.mode??0;display(d.mode)}
 if(view==='menu'&&d.mode!==null){
   one('negro').hidden=false;display(d.mode);clearTimeout(timer);
   timer=setTimeout(()=>{one('negro').hidden=true;display(null)},1550)
 }
}
function connect(){
 if(source)source.close();
 if(!valid){drawState(null);return}
 const stream=source=new EventSource('/live?k='+key+'&role='+(mobile?'phone':'pc'));
 stream.onmessage=e=>{if(source!==stream)return;current=JSON.parse(e.data);drawState(current)};
 stream.onerror=()=>{if(source!==stream)return;current=null;drawState(null)};
}
async function tap(i){
 if(!mobile){state=i;display(i)}
 if(!current?.pc||current.phase==='juego'||!valid)return;
 const controller=new AbortController(),abort=setTimeout(()=>controller.abort(),3000);
 try{
   let r=await fetch('/tap?k='+key+'&e='+current.epoch+'&m='+i,{method:'POST',signal:controller.signal});
   if(!r.ok&&mobile)connect()
 }catch{if(mobile)connect()}finally{clearTimeout(abort)}
}
async function keep(){try{if(navigator.wakeLock&&(!awake||awake.released))awake=await navigator.wakeLock.request('screen')}catch{}}
if(mobile){
 actions.forEach(([label,,d],i)=>{
   const b=document.createElement('button');b.disabled=true;
   b.innerHTML='<svg aria-hidden="true" viewBox="0 0 48 48"><path d="'+d+'"/></svg>'+label+'<svg class="tilde" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12L10 17 20 6" stroke="white" stroke-width="3" fill="none"/></svg>';
   b.onclick=()=>{if(current?.pc&&current.phase!=='juego'){keep();tap(i)}};one('keys').append(b)
 });
 one('signal').onclick=()=>{keep();connect()};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){keep();connect()}});
 window.addEventListener('pageshow',ev=>{if(ev.persisted)connect()});
}else{
 if(valid&&window.red.lan)qrcode.toCanvas(one('qr'),window.red.base+'/mando.html#mando='+key,{width:336,margin:4,errorCorrectionLevel:'M'});
 one('revisar').onclick=()=>{showQR=!showQR;drawState(current)};
 if(valid)phase('menu');
}
connect();
return {phase,tap,get state(){return state}}
})();
