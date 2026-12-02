import { spawnEnemy } from './enemies.js';
const table=[
  {initials:'AAA',score:112480,wave:11,burned:340,newEntry:true},
  {initials:'CAN',score:98400,wave:10,burned:300,newEntry:false},
  {initials:'EMB',score:87250,wave:10,burned:270,newEntry:false},
  {initials:'WIC',score:76800,wave:9,burned:240,newEntry:false},
  {initials:'LAN',score:65300,wave:8,burned:210,newEntry:false},
  {initials:'MOT',score:54900,wave:7,burned:180,newEntry:false},
  {initials:'FLA',score:43200,wave:6,burned:150,newEntry:false},
  {initials:'DUS',score:32750,wave:5,burned:110,newEntry:false},
  {initials:'TID',score:21400,wave:4,burned:75,newEntry:false},
  {initials:'GLO',score:12600,wave:3,burned:40,newEntry:false}
];
const sharedRecords={table,bestWave:11,totalBurned:table.reduce((n,r)=>n+r.burned,0)};
export function stageShot(name,seed,createGame) {
  const game=createGame(seed);const s=game.state;
  const run=(ticks,input={})=>{for(let i=0;i<ticks;i++)game.step(input);};
  const steer={aimX:640,aimY:180,fire:true};
  if(name==='play'){
    run(840,steer);s.records=sharedRecords;s.wave=7;s.waveName='Lantern Storm';s.score=48250;s.multiplier=6;s.chain=30;s.lives=2;s.keeper.oil=60;s.keeper.firing=true;s.keeper.spread=10;s.mode='play';
    spawnEnemy(s,s.keeper.x,330,'diver',{speed:0});spawnEnemy(s,390,220,'splitter',{speed:0});spawnEnemy(s,890,180,'ember-spitter',{speed:0});
    s.popups.push({text:'+GRAZE 250',x:700,y:405,color:'#6df2c1',life:5});s.pickups.push({x:950,y:250,type:'spread',age:0});
    return {...s,mode:'play',tick:s.tick+1};
  }
  if(name==='boss'){
    run(1600,steer);s.records=sharedRecords;s.wave=8;s.waveName='Moth Queen';s.score=60000;s.mode='play';s.enemies=[];s.boss={type:'moth-queen',label:'MOTH QUEEN',x:640,y:220,hp:650,maxHp:1250,phase:2,age:4,telegraph:1,targets:[{x:350,y:755},{x:640,y:755},{x:930,y:755}]};s.keeper.flare=1;s.flareFlash=.9;s.projectiles.push({x:640,y:360,vx:0,vy:0,r:58,label:'FLARE'});return {...s,mode:'play'};
  }
  if(name==='death'){
    run(1200,steer);s.records=sharedRecords;s.wave=6;s.waveName='Split the Night';s.score=30000;s.lives=0;s.mode='play';s.keeper.invulnerable=0;s.death={x:720,y:410,label:'EMBER-SPITTER',time:2};s.projectiles=[{x:720,y:410,vx:0,vy:0,r:12,label:'EMBER-SPITTER'}];return {...s,mode:'play'};
  }
  run(2200,steer);s.records=sharedRecords;s.wave=11;s.waveName='Last Watch';s.score=112480;s.burned=340;s.lives=0;s.mode='over';
  return {...s,mode:'over'};
}
export const SHOT_NAMES=Object.freeze(['play','boss','death','end']);
