export const locations = {map:'Kejiranan kita',home:'Rumah Kita',hana:'Rumah Hana',mosque:'Masjid',park:'Taman'} as const;
export type Place = keyof typeof locations;
export const food = ['Kuih','Kurma','Nasi lemak','Sandwic'] as const;
export const clothes = ['T-shirt & seluar','Baju kurung','Baju Melayu'] as const;
export const hats = ['Tanpa aksesori','Tudung','Kopiah'] as const;
export type State={place:Place; fridge:boolean; meals:number[]; people:number[]; outfits:number[]; headwear:number[]; mat:boolean; shoes:boolean; ball:boolean; greeting:boolean};
export const fresh=():State=>({place:'map',fridge:false,meals:[0,0,0,0],people:[0,0],outfits:[0,0],headwear:[0,0],mat:false,shoes:false,ball:false,greeting:false});
function pair(a:unknown,n:number,max:number):a is number[]{return Array.isArray(a)&&a.length===n&&a.every(x=>Number.isInteger(x)&&x>=0&&x<=max)}
export function restore(raw:string|null):State{const d=fresh();try{const s=JSON.parse(raw??'null');if(!s||typeof s!=='object')return d;if(Object.hasOwn(locations,s.place))d.place=s.place;for(const k of ['fridge','mat','shoes','ball','greeting'] as const)if(typeof s[k]==='boolean')d[k]=s[k];if(pair(s.meals,4,3))d.meals=s.meals;if(pair(s.people,2,1))d.people=s.people;if(pair(s.outfits,2,2))d.outfits=s.outfits;if(pair(s.headwear,2,2))d.headwear=s.headwear;return d}catch{return d}}
export function moveFood(s:State,i:number,target:'plate'|'person0'|'person1'){const old=s.meals[i];if(old===undefined)return false;if(target==='plate'&&s.fridge&&old===0){s.meals[i]=1;return true}if(target!=='plate'&&old===1){s.meals[i]=target==='person0'?2:3;return true}return false}
