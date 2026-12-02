import { WAVE_NAMES } from './config.js';
import { formationFor } from './formations.js';
import { spawnEnemy } from './enemies.js';
import { spawnBoss } from './bosses.js';
import { dropPickup } from './pickups.js';
export function spawnFormation(s,index) {
  const [name,make]=formationFor(s.wave,index);s.formation=name;
  for(const e of make(s.wave))spawnEnemy(s,e.x,e.y,e.type);
}
export function startWave(s,wave) {
  s.wave=wave;s.difficulty=1+Math.floor((wave-1)/16)*.28;s.waveName=WAVE_NAMES[(wave-1)%WAVE_NAMES.length];s.waveTime=0;s.mode='play';s.boss=null;s.bossDefeated=false;s.formationIndex=0;s.waveStartScore=s.score;
  s.banner=3;s.events.push('wave');
  if(wave%4===0)spawnBoss(s,wave%16===12?'wick-serpent':'moth-queen');
  spawnFormation(s,0);
}
export function updateWave(s,dt) {
  if(s.mode==='clear'){s.clearTime-=dt;if(s.clearTime<=0)startWave(s,s.wave+1);return;}
  s.waveTime+=dt;s.banner=Math.max(0,s.banner-dt);
  const target=Math.floor(s.waveTime/6);
  if(target>s.formationIndex&&s.waveTime<25){s.formationIndex=target;spawnFormation(s,target);}
  if(s.waveTime>0&&Math.floor(s.waveTime/9)>Math.floor((s.waveTime-dt)/9))dropPickup(s,150+s.random()*980,240,'oil');
  if((s.wave%4===0&&s.bossDefeated)||(s.wave%4!==0&&s.waveTime>=34)){
    s.mode='clear';s.clearTime=3;s.tally=s.score-s.waveStartScore;s.events.push('clear');s.keeper.oil=Math.min(100,s.keeper.oil+35);
  }
}
export const BOSS_INTERVAL = 4;
