const KEY='lanternfall.records.v1';
export function readRecords(storage=globalThis.localStorage) {
  try{const data=JSON.parse(storage.getItem(KEY)||'{}');return {table:Array.isArray(data.table)?data.table.slice(0,10):[],bestWave:Number(data.bestWave)||1,totalBurned:Number(data.totalBurned)||0};}catch{return {table:[],bestWave:1,totalBurned:0};}
}
export function rankRun(records,s,initials='YOU') {
  const row={initials:initials.slice(0,3).toUpperCase(),score:Math.round(s.score),wave:s.wave,burned:s.burned,newEntry:true};
  return {table:[...records.table.map(r=>({...r,newEntry:false})),row].sort((a,b)=>b.score-a.score).slice(0,10),bestWave:Math.max(records.bestWave,s.wave),totalBurned:records.totalBurned+s.burned};
}
export function saveRecords(records,storage=globalThis.localStorage) {try{storage.setItem(KEY,JSON.stringify(records));}catch{ /* This visit still keeps its scores when storage is unavailable. */ }}
export const HIGH_SCORE_LIMIT = 10;
