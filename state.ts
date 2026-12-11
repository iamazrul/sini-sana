export const locations = {map:'Kejiranan kita',home:'Rumah Kita',hana:'Rumah Hana',mosque:'Masjid',park:'Taman'} as const;
export type Place = keyof typeof locations;
export const food = ['Kuih','Kurma','Nasi lemak','Sandwic'] as const;
export const clothes = ['T-shirt & seluar','Baju kurung','Baju Melayu'] as const;
export const hats = ['Tanpa aksesori','Tudung','Kopiah'] as const;
export type Point=[number,number];
export type State={place:Place; fridge:boolean; meals:number[]; foodPositions:(Point|null)[]; people:number[]; outfits:number[]; headwear:number[]; mat:boolean; shoes:boolean; ball:boolean; greeting:boolean};
export const fresh=():State=>({place:'map',fridge:false,meals:[0,0,0,0],foodPositions:[null,null,null,null],people:[0,0],outfits:[0,0],headwear:[0,0],mat:false,shoes:false,ball:false,greeting:false});
function pair(a:unknown,n:number,max:number):a is number[]{return Array.isArray(a)&&a.length===n&&a.every(x=>Number.isInteger(x)&&x>=0&&x<=max)}
export function restore(raw:string|null):State{const d=fresh();try{const s=JSON.parse(raw??'null');if(!s||typeof s!=='object')return d;if(Object.hasOwn(locations,s.place))d.place=s.place;for(const k of ['fridge','mat','shoes','ball','greeting'] as const)if(typeof s[k]==='boolean')d[k]=s[k];if(pair(s.meals,4,3))d.meals=s.meals;if(Array.isArray(s.foodPositions)&&s.foodPositions.length===4)d.foodPositions=d.meals.map((m,i)=>m===1&&validSpot(s.foodPositions[i])?s.foodPositions[i]:null);if(pair(s.people,2,1))d.people=s.people;if(pair(s.outfits,2,2))d.outfits=s.outfits;if(pair(s.headwear,2,2))d.headwear=s.headwear;return d}catch{return d}}
export function moveFood(s:State,i:number,target:'plate'|'person0'|'person1'){const old=s.meals[i];if(old===undefined)return false;if(target==='plate'&&s.fridge&&old===0){s.meals[i]=1;s.foodPositions[i]=null;return true}if(target!=='plate'&&old===1){s.meals[i]=target==='person0'?2:3;s.foodPositions[i]=null;return true}return false}


export function validSpot(value:unknown):value is Point {
 if(!Array.isArray(value)||value.length!==2||!value.every(Number.isFinite))return false;
 const [x,y]=value;
 if(x<20||x>1060)return false;
 // Table, counter, low living-room table and floor. Walls don't accept stickers.
 if(x>=207&&x<=582&&y>=192&&y<=224)return true;
 if(((x-452)/82)**2+((y-302)/31)**2<=1)return true;
 if(((x-707)/55)**2+((y-313)/22)**2<=1)return true;
 if(y<(x<49?303:272)||y>404)return false;
 // Visible furniture and bodies aren't floor surfaces. The food's depth is its anchor point.
 return !(x<177&&x>=39&&y<326)&&!(x>=739&&x<=957&&y<327)&&!(x>=194&&x<=600&&y<289);
}
export function canCarry(s:State,i:number){
 return Number.isInteger(i)&&((s.meals[i]===0&&s.fridge)||s.meals[i]===1);
}
export function dropFood(s:State,i:number,p:Point){
 if(!canCarry(s,i)||!validSpot(p))return false;
 s.foodPositions[i]=p.map(x=>Math.round(x*10)/10) as Point;
 s.meals[i]=1;return true;
}
export function eatFood(s:State,i:number,who:0|1){
 if(!canCarry(s,i))return false;
 s.meals[i]=2+who;s.foodPositions[i]=null;return true;
}

export function toggleFridge(s:State){
 s.fridge=!s.fridge;
 if(s.fridge&&s.meals.every(m=>m===2||m===3)){
  s.meals=s.meals.map(()=>0);
  s.foodPositions=s.foodPositions.map(()=>null);
 }
}
