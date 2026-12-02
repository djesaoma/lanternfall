// Hand-authored spatial recipes; y offsets are entry delays, never teleporting enemies.
export const FORMATIONS=[
 ['Crescent',()=>Array.from({length:7},(_,i)=>({x:260+i*127,y:-Math.abs(i-3)*50,type:i%3?'drifter':'diver'}))],
 ['Falling Ladder',()=>Array.from({length:8},(_,i)=>({x:150+i*140,y:-i*72,type:'diver'}))],
 ['Twin Lanterns',()=>Array.from({length:8},(_,i)=>({x:i%2?1010:270,y:-i*65,type:i%2?'shielded':'drifter'}))],
 ['Spiral Wake',()=>Array.from({length:10},(_,i)=>({x:640+Math.sin(i)*310,y:-i*52,type:'swarm-mite'}))],
 ['Split Arrow',()=>Array.from({length:9},(_,i)=>({x:640+(i-4)*90,y:-Math.abs(i-4)*55,type:i===4?'splitter':'drifter'}))],
 ['Coral Wall',()=>Array.from({length:9},(_,i)=>({x:140+i*125,y:-i*38,type:'ember-spitter'}))],
 ['Moth Rain',()=>Array.from({length:12},(_,i)=>({x:90+(i*97)%1100,y:-i*45,type:['drifter','diver','shielded'][i%3]}))],
 ['Wick Weave',()=>Array.from({length:10},(_,i)=>({x:220+(i%2)*700+(i%3)*35,y:-i*60,type:'ember-spitter'}))],
 ['Gutter Swarm',()=>Array.from({length:18},(_,i)=>({x:100+(i*61)%1080,y:-i*30,type:'swarm-mite'}))],
 ['Rose Window',()=>Array.from({length:13},(_,i)=>({x:640+Math.cos(i/13*Math.PI*2)*390,y:-i*44,type:i%2?'drifter':'splitter'}))],
 ['Diver Choir',()=>Array.from({length:8},(_,i)=>({x:160+i*140,y:-i*70,type:'diver'}))],
 ['Ash Comet',()=>Array.from({length:10},(_,i)=>({x:640+Math.sin(i*.8)*260,y:-i*50,type:'ember-spitter'}))]
];
export function formationFor(wave,index=0) { return FORMATIONS[((wave-1)*3+index)%FORMATIONS.length]; }
export const FORMATION_COUNT = FORMATIONS.length;
