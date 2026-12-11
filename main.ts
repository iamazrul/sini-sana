import './style.css';
import {fresh,restore,moveFood,dropFood,eatFood,toggleFridge,locations,food,clothes,hats,type State,type Place,type Point} from './state';
import {world,pins} from './world';
import {kitchen} from './kitchen';
const id=<T extends HTMLElement>(k:string)=>document.getElementById(k)! as T;
const key='sini-sana-v1';
let s:State;try{s=restore(localStorage.getItem(key))}catch{s=fresh()}
let note='',selected:number|null=null,person=0,noSave=false;
const canvas=id('canvas'),controls=id('controls'),status=id('status'),pinBar=id('pins');
let three:ReturnType<typeof world>|undefined;try{three=world(canvas,interact)}catch{canvas.textContent='Paparan 3D tidak tersedia pada peranti ini. Pilihan di bawah masih boleh dimainkan.'}
const room=kitchen(id('stage'),interact);
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{noSave=true}}
function change(msg:string){note=msg;save();render()}
function go(place:Place){s.place=place;selected=null;change('')}
function action(text:string,fn:()=>void,active?:boolean){const b=document.createElement('button');b.type='button';b.textContent=text;if(active!==undefined)b.setAttribute('aria-pressed',String(active));b.onclick=fn;return b}
function row(label:string,...elements:HTMLElement[]){const div=document.createElement('div');div.className='row';const t=document.createElement('span');t.textContent=label;div.append(t,...elements);controls.append(div)}
function placeFood(target:'plate'|'person0'|'person1',foodId=selected){if(foodId===null||!moveFood(s,foodId,target)){note='Ambil makanan dari peti sejuk, letak di pinggan, kemudian hidang.';status.textContent=note;return}selected=target==='plate'?foodId:null;change(target==='plate'?food[foodId]+' ada di pinggan.':food[foodId]+' dah dihidang kepada '+(target==='person0'?'Amin.':'Sara.'));if(target!=='plate')room.feed(target==='person0'?0:1)}
function interact(a:string,b?:string,p?:Point){
 if(s.place==='home'&&a.startsWith('food')&&b){
  const i=Number(a.slice(4));
  if(b==='drop'&&p&&dropFood(s,i,p)){selected=null;change(food[i]+' diletakkan.');return}
  if(b==='mouth0'||b==='mouth1'){
   const who=b==='mouth0'?0:1;
   if(eatFood(s,i,who)){selected=null;change((who===0?'Amin':'Sara')+' makan '+food[i].toLowerCase()+'.');room.feed(who)}return;
  }
 }
 if(s.place==='home'&&!b){
  if(a==='exit'){go('map');return}
  if(a==='wear'){s.outfits[1]=(s.outfits[1]+1)%clothes.length;change('Pakaian Sara ditukar.');return}
  if(a==='hat'){s.headwear[1]=(s.headwear[1]+1)%hats.length;change('Aksesori Sara ditukar.');return}
 }if(s.place==='map'&&Object.hasOwn(pins,a)){go(a as Place);return}if(a.startsWith('food')){const i=Number(a.slice(4));if(b==='plate'||b==='person0'||b==='person1'){placeFood(b,i);return}if(!b){selected=i;note=food[i]+' dipilih.';render()}return}if(b)return;
 if(a==='fridge'){toggleFridge(s);change(s.fridge?'Peti sejuk dibuka.':'Peti sejuk ditutup.')}
 if(a==='plate')placeFood('plate');
 if(a==='person0'||a==='person1'){const i=Number(a.slice(6));if(selected!==null){placeFood(a);return}person=i;s.people[i]=1-s.people[i];change(s.people[i]?'Watak duduk.':'Watak berdiri.')}
 if(a==='wardrobe')id('wardrobe').focus();
 if(a==='mat'){s.mat=!s.mat;change(s.mat?'Sejadah dibentang.':'Sejadah dilipat.')}
 if(a==='knock'){s.greeting=true;change('Hana buka pintu.')}
 if(a==='shoes'){s.shoes=!s.shoes;change(s.shoes?'Selipar disusun di rak.':'Selipar diturunkan dari rak.')}
 if(a==='ball'){s.ball=!s.ball;change('Bola dialihkan.')}
}
function selector(name:string,values:readonly string[],value:number,fn:(i:number)=>void){const e=document.createElement('select');e.setAttribute('aria-label',name);values.forEach((v,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=v;e.append(o)});e.value=String(value);e.onchange=()=>fn(Number(e.value));return e}
function orient(){if(s.place!=='map'||!three)return;for(const child of pinBar.children){const e=child as HTMLButtonElement;const p=three.pin(pins[e.dataset.loc! as keyof typeof pins]);e.style.left=p.left+'%';e.style.top=p.top+'%'}}
function render(){const old=document.activeElement;const focus=old instanceof HTMLElement?(old.id||old.getAttribute('aria-label')||old.textContent):null;
 id('home').hidden=s.place==='map';id('title').textContent=locations[s.place];id('view').textContent=locations[s.place];
 const defaults={map:'Nak singgah mana dulu?',home:'Bawa makanan dan letak di ruang pilihan, atau suap terus.',hana:'Jom singgah rumah Hana.',mosque:'Mari susun selipar di anjung.',park:'Jom main bola di taman.'};
 status.textContent=(note||defaults[s.place])+(noSave?' Simpanan tak tersedia dalam pelayar ini.':'');
 controls.replaceChildren();pinBar.replaceChildren();
 if(s.place==='map'){
 const places=['home','hana','mosque','park'] as const;
 if(three)for(const p of places){const el=action(locations[p],()=>go(p));el.className='pin';el.dataset.loc=p;pinBar.append(el)}
 row('Pilih tempat',...places.map(p=>action(locations[p],()=>go(p))));
 }else if(s.place==='home'){
 row('Dapur',action(s.fridge?'Tutup peti sejuk':'Buka peti sejuk',()=>interact('fridge')));
 const meals=food.map((x,i)=>({x,i})).filter(({i})=>s.meals[i]===1||(s.fridge&&s.meals[i]===0));if(meals.length)row('Pilih makanan',...meals.map(({x,i})=>action(x+(s.meals[i]===1?' · Di ruang':''),()=>{selected=i;note=x+' dipilih.';render()},selected===i)));
 if(selected!==null){if(s.meals[selected]===0)row('Letak',action('Atas pinggan',()=>placeFood('plate')));const i=selected;
 row('Hidang',...([0,1] as const).map(who=>action(who===0?'Amin':'Sara',()=>interact('food'+i,'mouth'+who))))}
 row('Ruang tamu',action(s.people[0]?'Amin berdiri':'Amin duduk',()=>interact('person0')),action(s.people[1]?'Sara berdiri':'Sara duduk',()=>interact('person1')),action(s.mat?'Lipat sejadah':'Bentang sejadah',()=>{s.mat=!s.mat;change(s.mat?'Sejadah dibentang.':'Sejadah dilipat.')}));
 const who=selector('Watak',['Amin','Sara'],person,i=>{person=i;render()});who.id='wardrobe';
 row('Almari',who,selector('Pakaian',clothes,s.outfits[person],i=>{s.outfits[person]=i;change('Pakaian ditukar.')}),selector('Aksesori kepala',hats,s.headwear[person],i=>{s.headwear[person]=i;change('Aksesori ditukar.')}));
 }else if(s.place==='hana')row('Pintu',action('Ketuk pintu',()=>interact('knock')),action('Beri salam',()=>{s.greeting=true;change('“Waalaikumussalam!” Hana buka pintu.')}));
 else if(s.place==='mosque')row('Rak',action(s.shoes?'Turunkan selipar':'Susun selipar',()=>interact('shoes')));
 else row('Bola',action('Alihkan bola',()=>interact('ball')));
 const isKitchen=s.place==='home';document.documentElement.classList.toggle('k-play',isKitchen);canvas.hidden=isKitchen;id('stage').classList.toggle('kitchen-stage',isKitchen);room.draw(s,selected);
 if(!isKitchen)three?.draw(s);orient();
 if(focus){const same=[...document.querySelectorAll<HTMLElement>('button,select')].find(x=>(x.id||x.getAttribute('aria-label')||x.textContent)===focus&&!x.hidden);if(same&&!document.contains(old))same.focus({preventScroll:true})}
}
canvas.addEventListener('rendered',orient);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&s.place==='home')go('map')});
id('home').addEventListener('click',()=>go('map'));id('reset').addEventListener('click',()=>{if(confirm('Mula semula dan kosongkan susun atur permainan ini?')){s=fresh();selected=null;person=0;change('Permainan dimulakan semula.')}});
render();
