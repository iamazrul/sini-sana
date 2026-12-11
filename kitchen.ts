import {canCarry,validSpot,clothes,food,type State,type Point} from './state';
import './kitchen.css';
const roomWidth=1080, roomHeight=420;
const coords=[[84,224],[135,224],[84,277],[135,277]];
const serving=[[436,295],[462,295],[438,319],[465,319]];
const snacks=[
 '<path d="M-15 5V-1Q-14-13 0-13T15-1v9Q0 14-15 5Z" fill="#b4db73"/><path d="M-14 4Q0 10 14 4v7Q0 17-14 10Z" fill="#4a956b"/>',
 '<ellipse cx="-5" cy="0" rx="8" ry="13" transform="rotate(25)" fill="#a9514a"/><ellipse cx="8" cy="2" rx="7" ry="11" transform="rotate(-15)" fill="#c87557"/>',
 '<path d="M-16 9Q-13-16 2-14Q15-12 17 9Z" fill="#fff0c9"/><ellipse cx="10" cy="8" rx="7" ry="4" fill="#b25946"/><path d="M-18 10q15 8 36 0" fill="none" stroke="#509576" stroke-width="4"/>',
 '<path d="m-16 9 15-23L17 9l-1 4h-31Z" fill="#ffdfa4"/><path d="M-14 8H15" stroke="#77aa62" stroke-width="4"/>'
];
const faces=['#bb7656','#dd9c6e'];
const clothing=['#62a99e','#eb9a9c','#7c89bc'];
function person(i:number){
 const x=i?924:577;
 return `<g transform="translate(${x} 304)">
 <ellipse cx="0" cy="67" rx="43" ry="9" fill="#df9c7c" opacity=".45"/>
 <g data-sit="${i}" class="k-sit">
 <rect data-k="person${i}" x="-46" y="-100" width="92" height="175" fill="transparent"/>
 <g class="k-bob" data-bob="${i}" pointer-events="none">
 <path data-shirt="${i}" d="M-27 25Q-46 22-35 4q9-20 35-19t35 19q11 18-8 21l-4 20h-46Z" fill="#69aba0" stroke="#fff7df" stroke-width="5" stroke-linejoin="round"/>
 <path d="M-17 46v16h9m17-16v16h9" fill="none" stroke="#654e59" stroke-width="8" stroke-linecap="round"/>
 <ellipse data-skin="${i}" cy="-45" rx="30" ry="29" fill="${faces[i]}" stroke="#fff7df" stroke-width="5"/>
 <path d="M-30-44c-8-40 65-48 63 3l-9-11-7-14q-22 18-47 22z" fill="#443b43"/>
 <path data-hat="${i}" d="" fill="#b584ba"/>
 <g fill="#45383d"><circle cx="-10" cy="-44" r="2.7"/><circle cx="11" cy="-44" r="2.7"/></g>
 <g opacity=".55" fill="#fa9b8c"><ellipse cx="-18" cy="-37" rx="5.5" ry="2.7"/><ellipse cx="19" cy="-37" rx="5.5" ry="2.7"/></g>
 <path class="k-smile" d="M-5-34q5 6 10 0" fill="none" stroke="#5d3841" stroke-width="2.7" stroke-linecap="round"/>
 <ellipse class="k-chew" cy="-33" rx="5" ry="5" fill="#653e45"/>
 <path class="k-spark" d="m35-66 4-9 4 9 9 4-9 3-4 9-4-9-9-3z" fill="#ffdc7d"/>
 </g>
 <ellipse data-k="mouth${i}" class="k-mouth" cy="-33" rx="26" ry="23" fill="transparent"/>
 </g>
 <text y="91" class="k-name">${i?'Sara':'Amin'}</text></g>`;
}
const art=`<svg class="k-room" viewBox="0 0 600 420" preserveAspectRatio="none" role="group" aria-label="Dapur Rumah Kita, gaya pelekat 2D" xmlns="http://www.w3.org/2000/svg">
 <defs><pattern id="ktile" width="48" height="43" patternUnits="userSpaceOnUse"><path d="M0 42H48M47 0V42" fill="none" stroke="#93b9a5" opacity=".25"/></pattern><pattern id="kwood" width="96" height="75" patternUnits="userSpaceOnUse"><path d="M0 74h96m-1-74v74" fill="none" stroke="#c98771" opacity=".24"/></pattern></defs>
 <rect x="0" y="-500" width="1080" height="970" fill="#f3d3a3"/><rect x="0" y="419" width="1080" height="500" fill="#eab091"/><rect x="0" y="419" width="1080" height="500" fill="url(#kwood)"/>
 <path d="M0 50 49 72V270L0 300Z" fill="#b1d3b9"/><path d="M49 72H1080V269H49Z" fill="#d8e7c9"/><path d="M49 72H1080V269H49Z" fill="url(#ktile)"/>
 <path d="M0 300 49 269H1080V420H0Z" fill="#eab091"/><path d="M0 300 49 269H1080V420H0Z" fill="url(#kwood)"/>
 <path d="M0 53H1080V63H0Z" fill="#fff0cf" opacity=".65"/>
 <g class="k-caption" fill="#5a493f">
 <text x="104" y="54">DAPUR</text><text x="390" y="54">MEJA MAKAN</text><text x="840" y="54">RUANG TAMU</text></g>
 <g transform="translate(228 80)"><rect x="-5" y="4" width="161" height="114" rx="16" fill="#adc4a3"/><rect width="156" height="109" rx="13" fill="#fff3ce"/><rect x="10" y="10" width="136" height="89" rx="7" fill="#99c9c4"/><circle cx="108" cy="31" r="13" fill="#fff1b1"/><path d="M10 68q30-44 74 5 30-31 62-18v44H10Z" fill="#80ad82"/><path d="M10 88q35-40 76-7 33-18 60-5v23H10Z" fill="#62947c"/><path d="M78 10v89M10 55h136" stroke="#fff3ce" stroke-width="5"/><path d="M5 4h146" stroke="#a57060" stroke-width="5" stroke-linecap="round"/><path d="M5 8h25v43q-15 7-25 0zM126 8h25v43q-15 7-25 0z" fill="#efa38d"/><path d="M13 10v41m130-41v41" stroke="#f8baa0" stroke-width="3"/></g>
 <g transform="translate(436 113)"><path d="M0 29h144" stroke="#986b60" stroke-width="8" stroke-linecap="round"/><path d="m8 28 4-20h24l4 20Z" fill="#d1886b"/><path d="M23 8q-17-4-13-17 12-2 16 11 0-14 14-14 2 15-14 21" fill="#6c9a77"/><path d="M60 8h22v18H60z" fill="#f9da8d"/><path d="M82 12q15-3 9 10l-9 1" fill="none" stroke="#f9da8d" stroke-width="4"/><rect x="105" y="3" width="25" height="23" rx="5" fill="#efd2bd"/><path d="M112 14h11" stroke="#b97870" stroke-width="3"/></g>
 <g transform="translate(192 193)"><rect y="22" width="402" height="72" rx="7" fill="#689580"/><path d="M3 35H393M99 37v54m96-54v54m99-54v54" stroke="#517c6b" stroke-width="3"/><path d="M32 47h31m66 0h31m69 0h31m72 0h31" stroke="#f9dbad" stroke-width="5" stroke-linecap="round"/><rect width="407" height="33" rx="9" fill="#fff0c9"/><path d="M15 24h377" stroke="#e7c8a0" stroke-width="2"/><ellipse cx="116" cy="14" rx="33" ry="9" fill="#91a9a0"/><path d="M118 10v-17q0-12 11-12t11 9" fill="none" stroke="#698780" stroke-width="5" stroke-linecap="round"/><ellipse cx="287" cy="15" rx="15" ry="5" fill="#56666a"/><ellipse cx="330" cy="15" rx="15" ry="5" fill="#56666a"/></g>
 <ellipse cx="107" cy="325" rx="83" ry="13" fill="#bf7c6c" opacity=".36"/>
 <rect x="45" y="143" width="130" height="178" rx="17" fill="#e7a686" stroke="#fff1d2" stroke-width="5"/>
 <rect x="57" y="199" width="105" height="108" rx="10" fill="#fff6dd"/>
 <rect x="53" y="150" width="113" height="43" rx="9" fill="#f5c6a2"/>
 <path d="M61 249h96m-96 48h96" stroke="#dfb99b" stroke-width="4"/>
 <path d="M148 166v13" stroke="#986458" stroke-width="6" stroke-linecap="round"/>
 <rect data-k="fridge" x="46" y="144" width="128" height="49" rx="14" fill="transparent"/>
 <g transform="translate(51 196)"><g class="k-door" data-k="fridge">
 <rect x="0" y="0" width="119" height="121" rx="12" fill="#f3bc99" stroke="#fff3d1" stroke-width="3"/>
 <path d="M98 16v27" stroke="#936358" stroke-width="7" stroke-linecap="round"/>
 <path d="m34 44 5-11 5 11 11 5-11 5-5 11-5-11-11-5z" fill="#fff1b5"/>
 <circle cx="64" cy="36" r="5" fill="#83a997"/><circle cx="25" cy="75" r="4" fill="#e68b85"/>
 </g></g>
 <g data-k="exit" class="k-hotspot" role="button" tabindex="0" aria-label="Kembali ke peta" transform="translate(179 88)">
 <rect x="-4" y="-2" width="73" height="57" rx="10" fill="#cc9a70" opacity=".48"/>
 <rect x="-4" y="-6" width="73" height="57" rx="10" fill="#fff1cd" stroke="#ad795f" stroke-width="3"/>
 <path d="m8 17 16-10 18 8 17-7v24l-16 8-19-8-16 8z" fill="#9fc7a1" stroke="#658d78" stroke-width="2" stroke-linejoin="round"/>
 <path d="m19 18-6 7 6 6m-6-6h23" fill="none" stroke="#3e695a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
 </g>
 <g transform="translate(625 88)">
 <path d="M0 4v181" stroke="#fff0cf" stroke-width="11" stroke-linecap="round"/>
 <path d="M11 6v181" stroke="#9fbdab" stroke-width="3" opacity=".65"/>
 <rect x="111" y="-5" width="128" height="88" rx="9" fill="#c4cdb0"/>
 <rect x="106" y="-10" width="128" height="88" rx="8" fill="#fff1cc"/>
 <rect x="116" width="108" height="68" rx="5" fill="#a3c8b3"/>
 <circle cx="202" cy="17" r="12" fill="#fff1b2"/>
 <path d="M116 41q31-31 58 11 23-30 50-24v40H116Z" fill="#7da280"/>
 <path d="M137 68q33-27 57-23 17 3 30-4v27z" fill="#5a8e78"/>
 <g transform="translate(35 150)">
 <ellipse cy="83" rx="35" ry="8" fill="#cb8d75" opacity=".45"/>
 <path d="M0 35q-12-41 4-70 21 13 5 44Q23-14 40-4 36 17 13 24L9 44M0 35q2-30-30-33-3 23 30 33" fill="#779f7d"/>
 <path d="M-24 39h48l-7 36q-17 9-34 0z" fill="#d38c70" stroke="#ffebc4" stroke-width="4"/>
 </g>
 </g>
 <ellipse cx="862" cy="357" rx="162" ry="40" fill="#ba7a7b" opacity=".4"/>
 <ellipse cx="862" cy="352" rx="156" ry="37" fill="#f2c486" stroke="#fff0cb" stroke-width="4"/>
 <ellipse cx="862" cy="352" rx="144" ry="29" fill="none" stroke="#d99d77" stroke-width="2" stroke-dasharray="5 6"/>
 <g transform="translate(736 235)">
 <path d="M24 74v25m190-25v25" stroke="#895a54" stroke-width="8" stroke-linecap="round"/>
 <rect x="13" y="-16" width="208" height="81" rx="23" fill="#7f9d93" stroke="#fff2d1" stroke-width="5"/>
 <path d="M118-11v56" stroke="#6a897d" stroke-width="3"/>
 <rect x="5" y="47" width="225" height="45" rx="18" fill="#64877b" stroke="#fff2d1" stroke-width="5"/>
 <rect x="4" y="24" width="32" height="61" rx="13" fill="#9eb7a0"/>
 <rect x="202" y="24" width="32" height="61" rx="13" fill="#9eb7a0"/>
 <rect x="48" y="2" width="45" height="39" rx="10" transform="rotate(-9 60 15)" fill="#e69a85"/>
 <rect x="147" y="3" width="42" height="35" rx="11" transform="rotate(10 173 15)" fill="#f4cf93"/>
 <path d="M156 17h23" stroke="#dfad76" stroke-width="3"/>
 </g>
 <g transform="translate(160 0)"><ellipse cx="292" cy="369" rx="81" ry="12" fill="#ba7c6d" opacity=".35"/>
 <path d="M235 316v48m114-48v48" stroke="#9a6556" stroke-width="12" stroke-linecap="round"/>
 <rect x="211" y="294" width="162" height="45" rx="17" fill="#bc7a60"/>
 <ellipse cx="292" cy="302" rx="86" ry="32" fill="#f8d9a5" stroke="#fff1ce" stroke-width="4"/>
 <g data-k="plate"><ellipse cx="291" cy="305" rx="46" ry="28" fill="#fff8e6" stroke="#c1d2af" stroke-width="5"/><ellipse cx="291" cy="305" rx="29" ry="15" fill="#f6e6cb"/></g></g>
 <g pointer-events="none"><ellipse cx="707" cy="351" rx="59" ry="8" fill="#9b6261" opacity=".26"/>
 <path d="M671 316v31m71-31v31" stroke="#926457" stroke-width="8" stroke-linecap="round"/>
 <ellipse cx="707" cy="315" rx="57" ry="22" fill="#dfa67d" stroke="#fff0cf" stroke-width="4"/>
 <ellipse cx="707" cy="310" rx="46" ry="13" fill="#f6cc98"/></g>
 <g data-k="wear" class="k-hotspot" role="button" tabindex="0" aria-label="Tukar pakaian Sara" transform="translate(942 132)">
 <rect x="0" y="0" width="107" height="132" rx="11" fill="#b98168" stroke="#fff0cf" stroke-width="5"/>
 <rect x="10" y="12" width="86" height="109" rx="8" fill="#f3d1a0"/>
 <path d="M16 45h75" stroke="#b68369" stroke-width="4" stroke-linecap="round"/>
 <path d="M39 46v-9a7 7 0 1 1 11 5l-2 5" fill="none" stroke="#896458" stroke-width="3" stroke-linecap="round"/>
 <path data-wardrobe-color d="m36 48-15 14 9 17 9-6-2 33h35l-2-33 9 6 9-17-15-14-10 3q-9 14-18 0Z" fill="#62a99e" stroke="#fff0cd" stroke-width="2" stroke-linejoin="round"/>
 </g>
 <g data-k="hat" class="k-hotspot" role="button" tabindex="0" aria-label="Tukar aksesori kepala Sara" transform="translate(960 108)">
 <rect width="75" height="37" rx="10" fill="transparent"/>
 <path d="M14 27V15q24-14 48 0v12Z" fill="#fff1ce" stroke="#ad795f" stroke-width="3"/>
 </g>
 <g data-k="mat" class="k-hotspot" role="button" tabindex="0" aria-label="Buka atau lipat sejadah" transform="translate(400 0)">
 <rect x="366" y="349" width="80" height="53" rx="12" fill="transparent"/>
 <g class="k-rolled"><path d="M383 372h43" stroke="#94aea3" stroke-width="11" stroke-linecap="round"/><path d="M387 367v11m30-11v11" stroke="#e5ceaa" stroke-width="3"/><circle cx="426" cy="372" r="5" stroke="#587f70" stroke-width="2" fill="#c4d3b7"/></g>
 </g>
 <g class="k-mat" transform="translate(400 0)" opacity=".85"><path d="M375 360h52l17 27h-79z" fill="#9eb9ae"/><path d="M382 365h39l9 15h-54z" fill="none" stroke="#f8e1bd" stroke-width="2"/></g>
 <g class="k-cat" transform="translate(671 365)"><ellipse cy="16" rx="27" ry="6" fill="#ca8b76"/><path d="M5 12q22 2 20-13" fill="none" stroke="#d48665" stroke-width="8" stroke-linecap="round"/><ellipse cy="7" rx="20" ry="11" fill="#de956f"/><path d="m-19 2 2-17 8 6 9-5 3 15q-7 12-22 1" fill="#df9c76"/><path d="M-14 0h2m6 0h2" stroke="#694958" stroke-width="2" stroke-linecap="round"/></g>
 ${person(0)}${person(1)}
 <g class="k-foods">${snacks.map((p,i)=>`<g data-k="food${i}" aria-label="${food[i]}" class="k-food"><ellipse class="k-lift-shadow" cy="15" rx="20" ry="5" fill="#644b58"/><g class="k-binding"><circle r="23" fill="transparent"/><circle r="19" fill="#fff9e5"/>${p}</g></g>`).join('')}</g>
 </svg>`;

export function kitchen(parent:HTMLElement, onAction:(action:string,target?:string,point?:Point)=>void){
 const root=document.createElement('div');root.id='kitchen';root.hidden=true;root.innerHTML=art+
  '<div class="k-hint" aria-hidden="true">↔ Leret untuk teroka · Sentuh untuk bermain</div><div class="k-pocket" hidden aria-hidden="true"></div>';
 parent.append(root);
 const svg=root.querySelector('svg')!;
 const nodes=[...root.querySelectorAll<SVGGElement>('.k-food')];
 const bob=[...root.querySelectorAll<SVGGElement>('[data-bob]')];
 const hint=root.querySelector<HTMLElement>('.k-hint')!;
 const pocket=root.querySelector<HTMLElement>('.k-pocket')!;
 let s:State,chosen:number|null=null;
 let left=0,span=600,tall=420,sky=0,lastTime=0,frame=0,avoidClick=false,hintTimer=0;
 type Gesture={id:number|null; x:number; y:number; mx:number; my:number; left:number; pointer:number; active:boolean};
 let from:Gesture|null=null;

 const clamp=(n:number,min:number,max:number)=>Math.min(max,Math.max(min,n));
 function updateView(x:number){
  left=clamp(x,0,roomWidth-span);
  svg.setAttribute('viewBox',`${left} ${sky} ${span} ${tall}`);
 }
 function resize(){
  const {width,height}=svg.getBoundingClientRect();if(!width||!height)return;
  const center=left===0?0:left+span/2;
  const ratio=width/height;
  tall=Math.max(roomHeight,Math.min(700,350/ratio));
  span=Math.min(roomWidth,tall*ratio);
  sky=(roomHeight-tall)/2;
  updateView(center===0?0:center-span/2);
 }
 const observer=new ResizeObserver(resize);observer.observe(svg);
 svg.addEventListener('keydown',e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  e.preventDefault();updateView(left+(e.key==='ArrowLeft'?-1:1)*span*.45);
 });
 function targets(i:number|null){
  root.querySelectorAll('.k-target').forEach(e=>e.classList.remove('k-target'));
  if(i!==null&&canCarry(s,i))root.querySelectorAll('.k-mouth').forEach(e=>e.classList.add('k-target'));
 }
 function sync(){
  if(!s)return;
  root.classList.toggle('k-open',s.fridge);root.classList.toggle('k-rug',s.mat);
  targets(chosen);
  pocket.hidden=chosen===null;
  pocket.innerHTML=chosen===null?'':`<svg viewBox="-23 -23 46 46" width="35" height="35" aria-hidden="true">${snacks[chosen]}</svg><span>${food[chosen]} di tangan</span>`;
  if(chosen!==null)hint.hidden=true;
  root.querySelector('[data-wardrobe-color]')!.setAttribute('fill',clothing[(s.outfits[1]+1)%clothing.length]);
  nodes.forEach((e,i)=>{
   const at=s.meals[i], [x,y]=at===1?(s.foodPositions[i]??serving[i]):coords[i];
   e.style.display=i===chosen||at>=2||(at===0&&!s.fridge)?'none':'';
   e.setAttribute('transform',`translate(${x} ${y})`);e.classList.toggle('k-selected',i===chosen);e.classList.remove('k-floating');
  });
  for(let i=0;i<2;i++){
   const shirt=root.querySelector('[data-shirt="'+i+'"]')!;
   shirt.setAttribute('fill',clothing[s.outfits[i]]);shirt.setAttribute('aria-label',clothes[s.outfits[i]]);
   const hat=root.querySelector('[data-hat="'+i+'"]')!;
   hat.setAttribute('d',['','M-32-48q0-35 32-35t32 35l-6 20 8 16q-36 18-68 0l8-16z M-23-46a23 25 0 1 0 46 0a23 25 0 1 0-46 0Z','M-24-65v-13q24-12 48 0v13Z'][s.headwear[i]]);
   hat.setAttribute('fill',s.headwear[i]===1?'#ae7fbc':'#fff3d7');hat.setAttribute('fill-rule','evenodd');
   root.querySelector('[data-sit="'+i+'"]')!.classList.toggle('k-seated',!!s.people[i]);
  }
 }
 function hit(x:number,y:number){return document.elementsFromPoint(x,y).map(el=>el.closest('[data-k]')).find(el=>el&&root.contains(el)&&!el.classList.contains('k-floating'))?.getAttribute('data-k')}
 function resetGesture(){
  const pointer=from?.pointer;from=null;
  root.classList.remove('k-panning');
  if(frame)cancelAnimationFrame(frame);frame=0;lastTime=0;
  if(pointer!==undefined&&svg.hasPointerCapture(pointer))svg.releasePointerCapture(pointer);
 }
 function worldPoint(cx:number,cy:number):Point{
  const r=svg.getBoundingClientRect();
  return [left+(cx-r.left)/r.width*span,sky+(cy-r.top)/r.height*tall];
 }
 function tryDrop(i:number,cx:number,cy:number,t:string|null|undefined){
  if(!canCarry(s,i))return;
  const r=svg.getBoundingClientRect();
  if(cx<r.left||cx>r.right||cy<r.top||cy>r.bottom)return;
  if(t==='mouth0'||t==='mouth1'){onAction('food'+i,t);return}
  if(t?.startsWith('person'))return;
  const p=worldPoint(cx,cy);
  if(validSpot(p))onAction('food'+i,'drop',p);
 }
 function stop(e:PointerEvent,drop:boolean){
  if(!from||from.pointer!==e.pointerId)return;
  const a=from;resetGesture();
  if(!a.active)return;
  avoidClick=true;setTimeout(()=>{avoidClick=false},0);
  if(a.id===null)return;
  const t=drop?hit(e.clientX,e.clientY):undefined;
  sync();
  if(drop)tryDrop(a.id,e.clientX,e.clientY,t);
 }
 function dragPosition(a:Gesture){
  if(a.id===null)return;
  const {width,height,left:edge,top}=svg.getBoundingClientRect();
  if(!width||!height)return;
  const x=left+clamp((a.mx-edge)/width*span,12,span-12);
  const y=sky+clamp((a.my-top)/height*tall,19,tall-12);
  nodes[a.id].setAttribute('transform',`translate(${x} ${y})`);
 }
 function edgePan(now:number){
  frame=0;
  if(!from?.active||from.id===null)return;
  const {left:edge,right,top,bottom,width}=svg.getBoundingClientRect();
  const margin=Math.min(54,width*.14);
  if(margin>0&&from.my>=top&&from.my<=bottom){
   const dx=clamp((from.mx-(right-margin))/margin,0,1)-clamp(((edge+margin)-from.mx)/margin,0,1);
   if(dx){updateView(left+dx*Math.min(35,lastTime?now-lastTime:16)*.31);dragPosition(from)}
  }
  lastTime=now;
  frame=requestAnimationFrame(edgePan);
 }
 svg.addEventListener('click',e=>{
  const a=(e.target as Element).closest('[data-k]')?.getAttribute('data-k');
  if(avoidClick)return;
  if(chosen!==null&&a!=='exit'){
   tryDrop(chosen,e.clientX,e.clientY,a);
   return;
  }
  if(a)onAction(a.startsWith('mouth')?'person'+a.slice(-1):a);
 });
 svg.addEventListener('keydown',e=>{
  if(e.key!=='Enter'&&e.key!==' ')return;
  const a=(e.target as Element).closest('.k-hotspot')?.getAttribute('data-k');
  if(a){e.preventDefault();onAction(a)}
 });
 svg.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||from)return;
  const a=(e.target as Element).closest('[data-k]')?.getAttribute('data-k');
  from={id:chosen===null&&a?.startsWith('food')?Number(a.slice(4)):null,x:e.clientX,y:e.clientY,mx:e.clientX,my:e.clientY,left,pointer:e.pointerId,active:false};
 });
 svg.addEventListener('pointermove',e=>{
  if(!from||from.pointer!==e.pointerId)return;
  const a=from,dx=e.clientX-a.x,dy=e.clientY-a.y;
  if(!a.active&&(a.id===null?Math.abs(dx):Math.hypot(dx,dy))<7)return;
  a.mx=e.clientX;a.my=e.clientY;
  if(!a.active){
   a.active=true;hint.hidden=true;svg.setPointerCapture(e.pointerId);
   if(a.id!==null){const node=nodes[a.id];node.parentElement!.append(node);node.classList.add('k-floating');targets(a.id);frame=requestAnimationFrame(edgePan)}
   else root.classList.add('k-panning');
  }
  if(a.id===null){const w=svg.getBoundingClientRect().width;if(w)updateView(a.left-dx*span/w)}
  else dragPosition(a);
 });
 svg.addEventListener('pointerup',e=>stop(e,true));
 svg.addEventListener('pointercancel',e=>stop(e,false));
 svg.addEventListener('pointerleave',()=>{if(from&&!from.active)resetGesture()});
 svg.addEventListener('lostpointercapture',e=>stop(e,false));
 function feed(i:number){const b=bob[i];b.classList.remove('k-fed');b.getBoundingClientRect();b.classList.add('k-fed')}
 bob.forEach(b=>b.addEventListener('animationend',e=>{if(e.animationName==='k-nod')b.classList.remove('k-fed')}));
 return {draw(state:State,pick:number|null){const entering=root.hidden;root.hidden=state.place!=='home';resetGesture();if(root.hidden){bob.forEach(b=>b.classList.remove('k-fed'));return} s=state;chosen=pick;sync();if(entering){left=0;resize();hint.hidden=false;clearTimeout(hintTimer);hintTimer=window.setTimeout(()=>{hint.hidden=true},3400)}},feed};
}
