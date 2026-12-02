import { burst, popup } from './particles.js';
import { addScore } from './scoring.js';
import { dropPickup } from './pickups.js';
export function spawnBoss(s,type) { const maxHp=1250*s.difficulty;s.boss={type,x:640,y:180,hp:maxHp,maxHp,phase:1,age:0,telegraph:1.3,attackClock:0,targets:[],label:type==='moth-queen'?'MOTH QUEEN':'WICK SERPENT'}; }
export function updateBoss(s,dt) {
  const b=s.boss;if(!b)return;
  b.age+=dt;b.x=640+Math.sin(b.age*.65)*300;b.y=220+Math.sin(b.age*1.2)*50;
  b.phase=b.hp>b.maxHp*.66?1:b.hp>b.maxHp*.33?2:3;
  b.attackClock+=dt;
  const cycle=b.phase===3?2.4:3.5;
  if(b.attackClock>=cycle){
    b.attackClock=0;b.telegraph=1.1;b.targets=[];
    const count=b.phase+2;
    for(let i=0;i<count;i++)b.targets.push({x:Math.max(65,Math.min(1215,s.keeper.x+(i-(count-1)/2)*155)),y:755});
    s.events.push('warning');
  }
  if(b.telegraph>0){b.telegraph-=dt;if(b.telegraph<=0)for(const target of b.targets){
    const a=Math.atan2(target.y-b.y,target.x-b.x),speed=b.type==='wick-serpent'?235:175;
    s.projectiles.push({x:b.x,y:b.y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,label:b.label,r:12});
  }}
  if(b.phase===3&&s.tick%60===0)dropPickup(s,b.x,b.y,'oil');
  if(b.hp<=0){addScore(s,2500);burst(s,'boss',b.x,b.y,100);popup(s,'BOSS DOWN',b.x-100,b.y,'#ffb347');s.events.push('boss');s.boss=null;s.bossDefeated=true;dropPickup(s,640,390,'spread');}
}
export const BOSS_PHASES = 3;
