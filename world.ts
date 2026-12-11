import * as T from 'three';
import {type Place,type State} from './state';
const mat=new Map<string,T.MeshLambertMaterial>();
const material=(c:string)=>{if(!mat.has(c))mat.set(c,new T.MeshLambertMaterial({color:c}));return mat.get(c)!};
const cube=new T.BoxGeometry(1,1,1), ball=new T.SphereGeometry(1,10,8), cyl=new T.CylinderGeometry(1,1,1,12);
type Hit = string;
export const pins:Record<Exclude<Place,'map'>,T.Vector3>={home:new T.Vector3(-3.8,.6,1.5),hana:new T.Vector3(-3.5,.6,-3.0),mosque:new T.Vector3(3.8,.6,-2.9),park:new T.Vector3(3.6,.6,3.3)};
export function world(mount:HTMLElement,onHit:(a:Hit,b?:Hit)=>void){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));mount.append(renderer.domElement);
 const scene=new T.Scene();scene.background=new T.Color('#c9eadf');scene.add(new T.HemisphereLight('#fff9e9','#476d57',2.25));const light=new T.DirectionalLight('#fff4d7',2.1);light.position.set(-4,10,6);scene.add(light);
 const camera=new T.OrthographicCamera(-9,9,7,-7,.1,80), root=new T.Group();scene.add(root);
 let hits:T.Mesh[]=[];let st:State;
 const box=(x:number,y:number,z:number,w:number,h:number,d:number,c:string,id?:Hit,g:T.BufferGeometry=cube)=>{const m=new T.Mesh(g,material(c));m.position.set(x,y,z);m.scale.set(w,h,d);root.add(m);if(id){m.userData.id=id;hits.push(m)}return m};
 const sph=(x:number,y:number,z:number,w:number,h:number,d:number,c:string,id?:Hit)=>box(x,y,z,w,h,d,c,id,ball);
 const column=(x:number,y:number,z:number,w:number,h:number,c:string)=>box(x,y,z,w,h,w,c,undefined,cyl);
 const tree=(x:number,z:number,i=0)=>{column(x,.55,z,.12,1.25,'#97583d');sph(x,1.43,z,.72,.69,.65,i%2?'#529b57':'#72ad5c');sph(x+.33,1.29,z,.42,.46,.42,'#8fbc65')};
 const house=(x:number,z:number,color:string,roof:string,hit:string)=>{box(x,.91,z,2.4,1.8,1.8,color,hit);for(const sign of [-1,1]){const m=box(x,1.93,z+sign*.51,2.65,.15,1.23,roof,hit);m.rotation.x=sign*.43}box(x,.13,z+1.05,2.48,.24,.55,'#d69862',hit);box(x,.62,z+.92,.55,1.13,.1,'#8f5542',hit);for(const dx of [-.78,.78])box(x+dx,1.02,z+.93,.44,.42,.09,'#f9edba',hit)};
 const avatar=(x:number,z:number,i:number)=>{const id='person'+i, seated=st.people[i]===1,y=seated?.24:0,c=st.outfits[i]===1?'#c85082':st.outfits[i]===2?'#35a99e':i?'#f4ad46':'#537dca';sph(x,.72+y,z,.35,.48,.25,c,id);sph(x,1.31+y,z,.32,.35,.31,i?'#d58f64':'#ebaf7e',id);sph(x,1.51+y,z,.33,.17,.31,st.headwear[i]===1?'#d95c8f':st.headwear[i]===2?'#233936':'#4c352e',id);if(st.headwear[i]===1){sph(x-.24,1.26+y,z,.11,.28,.25,'#d95c8f',id);sph(x+.24,1.26+y,z,.11,.28,.25,'#d95c8f',id)}for(const d of [-1,1]){box(x+d*.42,.8+y,z,.15,.44,.16,c,id);box(x+d*.14,.26+y,z,.19,.46,.22,'#50705c',id);sph(x+d*.11,1.34+y,z+.285,.035,.05,.02,'#29262c',id)}};
 const floor=(c:string)=>box(0,-.14,0,14,.25,11,c);
 function redraw(s:State){st=s;root.clear();hits=[];const map=s.place==='map';floor(map||s.place==='park'?'#9ec971':'#dfb883');
 if(map){
 box(0,.01,0,1.15,.05,10.8,'#e6bf88');box(0,.02,0,13.5,.06,.9,'#e6bf88');
 house(-3.7,-.0,'#f9d995','#378d82','home');house(-3.6,-3.25,'#fde4a8','#cf7467','hana');
 box(3.55,.69,-3.0,2.66,1.35,1.94,'#fff0ca','mosque');sph(3.55,1.4,-3,.87,.75,.86,'#69a985','mosque');column(5.16,1.18,-3,.23,2.34,'#fff0ca');sph(5.16,2.36,-3,.28,.33,.28,'#69a985','mosque');box(3.55,.51,-1.99,.65,1,.10,'#568578','mosque');
 box(3.85,.025,2.42,3.3,.05,2.65,'#e8cc82','park');box(3.2,.53,2.1,1.3,.12,.65,'#d87f54','park').rotation.z=.55;column(4.58,.61,2.0,.11,1.2,'#527caa');column(4.58,.61,2.9,.11,1.2,'#527caa');box(4.58,1.22,2.45,.15,.13,1.1,'#527caa','park');sph(3.82,.25,3.25,.24,.24,.24,'#c65c56','park');
 [[-5.8,3.7],[-5.8,2.4],[-5.8,-4.2],[-1.3,-4.35],[1.18,-4.4],[6.1,-4.45],[6.0,3.3],[5.75,4.3],[1.55,4.65],[-2.72,4.35]].forEach(([x,z],i)=>tree(x,z,i));
 } else if(s.place==='home'){
 box(0,1.35,-3.6,11,2.7,.25,'#f4dfa8');box(-5.52,1.35,-.8,.23,2.7,5.6,'#a8cdb0');
 box(-3.85,1.12,-2.55,1.35,2.23,.93,'#70a6a7','fridge');const door=box(s.fridge?-4.57:-3.85,1.15,s.fridge?-1.55:-2.03,1.35,2.15,.13,'#b9dad4','fridge');if(s.fridge)door.rotation.y=Math.PI/2;else box(-3.43,1.35,-1.94,.12,.48,.1,'#526c62','fridge');
 box(-1.5,.56,-2.56,2.45,1.12,.95,'#d68f5b');box(-1.5,1.14,-2.54,2.52,.12,1,'#fbebbd');
 box(2.72,.59,-2.42,2.58,.62,1.03,'#f09c71');box(2.72,1.02,-2.89,2.58,.84,.34,'#f09c71');
 box(-.75,.75,.85,2.85,.18,1.46,'#bd7853','plate');for(const x of [-1.8,.3])for(const z of [.33,1.36])box(x,.35,z,.15,.7,.15,'#a76d4e');box(-.75,.87,.85,1,.07,.33,'#fdf5e0','plate',cyl);
 const colors=['#79a356','#965237','#dadfbd','#dd8e4c'];
 s.meals.forEach((step,i)=>{if(step===0&&s.fridge)sph(-4.28+.28*i,1.18,-1.99,.13,.12,.12,colors[i],'food'+i);if(step===1)sph(-1.20+.30*i,.99,.85,.16,.11,.14,colors[i],'food'+i)});
 avatar(2.1,s.people[0]?-2.29:1.15,0);avatar(3.42,s.people[1]?-2.29:1.31,1);
 const wardrobe=box(4,1.36,-2.85,1.2,2.68,.83,'#bd8654','wardrobe');box(4,1.3,-2.39,.065,.42,.06,'#f5d58b','wardrobe');void wardrobe;
 sph(4.45,.25,2.2,.31,.21,.22,'#edab54');sph(4.69,.38,2.2,.185,.17,.16,'#edab54');if(s.mat)box(.66,.01,2.48,1.23,.045,1.62,'#547f77','mat');
 }else if(s.place==='hana'){
 house(0,-1.1,'#ffe5a9','#d67e68','knock');tree(-3.5,-1.6);tree(3.8,-1.9);box(0,.015,2,1.2,.06,5,'#efd4a7');if(s.greeting)avatar(.85,1.2,1);
 }else if(s.place==='mosque'){
 box(0,1.29,-2.8,8.8,2.58,.23,'#f9e9c2');box(0,.09,-.1,8.8,.2,5,'#d4bc8f');box(0,.92,-2.62,1.2,1.8,.12,'#67a591');box(2.65,.49,-1.84,1.6,.9,.55,'#9c734d','shoes');box(2.65,.59,-1.50,1.6,.1,.65,'#c38b50','shoes');for(const x of [-.3,.15])box((s.shoes?2.65:.9)+x,s.shoes?.66:.17,s.shoes?-1.44:1.4,.24,.08,.42,'#42788a','shoes');
 }else{
 tree(-4,-2);tree(4,-2);tree(-4.5,2.8);box(0,.7,-1.8,3,.2,.75,'#b6754d');box(0,1,-2.17,3,.6,.15,'#c68758');for(const x of [-1.2,1.2])box(x,.33,-1.8,.16,.68,.49,'#685d44');sph(s.ball?2.5:-2.4,.43,1.7,.42,.42,.42,'#e07f50','ball');avatar(1.4,1.2,0);
 }
 fit();
 }
 function fit(){if(!st)return;const {clientWidth:w,clientHeight:h}=mount;if(!w||!h)return;const a=w/h,map=st.place==='map',halfW=map?9.5:7.2,halfH=map?5.6:4.3,k=Math.max(halfH,halfW/a);camera.left=-k*a;camera.right=k*a;camera.top=k;camera.bottom=-k;camera.position.set(map?2.5:5,map?16:12,map?16:18);camera.lookAt(0,.35,0);camera.updateProjectionMatrix();renderer.setSize(w,h);renderer.render(scene,camera);mount.dispatchEvent(new Event('rendered'))}
 const ray=new T.Raycaster(), pt=new T.Vector2();
 function pick(e:PointerEvent){const b=renderer.domElement.getBoundingClientRect();pt.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(pt,camera);return ray.intersectObjects(hits)[0]?.object.userData.id as Hit|undefined}
 let down:{id?:Hit;x:number;y:number}|undefined;
 const canvas=renderer.domElement;canvas.addEventListener('pointerdown',e=>{if(down)return;down={id:pick(e),x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointercancel',()=>{down=undefined});canvas.addEventListener('pointerup',e=>{if(!down)return;const id=down.id, end=pick(e), moved=Math.hypot(e.clientX-down.x,e.clientY-down.y)>10;down=undefined;if(id&&(!moved||end))onHit(id,moved?end:undefined)});
 new ResizeObserver(fit).observe(mount);
 return {draw:redraw,pin:(v:T.Vector3)=>{const p=v.clone().project(camera);return {left:(p.x*.5+.5)*100,top:(.5-p.y*.5)*100}}};
}
