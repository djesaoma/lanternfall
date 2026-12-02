import { addScore } from './scoring.js';
import { burst } from './particles.js';
import { collideThreat } from './keeper.js';
import { dropPickup } from './pickups.js';
const DATA={drifter:{hp:1,speed:74,r:26,color:'#ff3d7f'},diver:{hp:1,speed:160,r:24,color:'#ff7a59'},splitter:{hp:2,speed:66,r:30,color:'#ff3d7f'},shielded:{hp:2,speed:52,r:31,color:'#7979bd'},'swarm-mite':{hp:1,speed:125,r:19,color:'#ff7a59'},'ember-spitter':{hp:2,speed:48,r:28,color:'#ff3d7f'}};
export function spawnEnemy(s,x,y,type,extra={}) {
  if(s.enemies.length>=130)return;
  const d=DATA[type]||DATA.drifter;
  s.enemies.push({x,y,type,hp:d.hp,speed:d.speed*(1+s.wave*.018)*s.difficulty,r:d.r,color:d.color,phase:s.random()*6.28,age:0,grazed:false,shield:type==='shielded',heat:0,...extra});
}
export function damageEnemy(s,e,damage=1) {
  if(e.dead)return false;
  if(e.shield) { e.shield=false; burst(s,'ash',e.x,e.y,8); s.events.push('shield'); return false; }
  e.hp-=damage; burst(s,'burn',e.x,e.y,8);
  if(e.hp>0) return false;
  addScore(s,e.type==='ember-spitter'?100:75);
  s.burned++; burst(s,'ash',e.x,e.y,18);
  if(e.type==='splitter') for(let i=0;i<3;i++) spawnEnemy(s,e.x+(i-1)*38,e.y,'swarm-mite');
  if(s.random()<.24) dropPickup(s,e.x,e.y);
  e.dead=true; s.events.push('burn'); return true;
}
export function updateEnemies(s,dt) {
  for(const e of [...s.enemies]) {
    if(e.dead)continue;
    e.age+=dt; e.y+=e.speed*dt;
    if(e.type==='drifter') e.x+=Math.sin(e.age*2+e.phase)*35*dt;
    if(e.type==='diver') { e.x+=Math.sin(e.age*5+e.phase)*120*dt;if(e.age>2.5)e.y+=55*dt; }
    if(e.type==='splitter') e.x+=Math.cos(e.age*2)*24*dt;
    if(e.type==='swarm-mite') { e.x+=(s.keeper.x-e.x)*dt*.1; e.y-=10*dt; }
    if(e.type==='ember-spitter' && e.y>100 && e.y<510 && Math.floor(e.age/2.4)!==Math.floor((e.age-dt)/2.4)) {
      const a=Math.atan2(s.keeper.y-e.y,s.keeper.x-e.x);
      s.projectiles.push({x:e.x,y:e.y,vx:Math.cos(a)*145,vy:Math.sin(a)*145,label:'EMBER-SPITTER',r:9});
    }
    if(e.y>755) { e.dead=true; s.canallights=Math.max(0,s.canallights-1); }
    else collideThreat(s,e,e.r);
  }
  for(const p of s.projectiles) {
    if(p.culprit&&s.death)continue;
    p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(collideThreat(s,p,p.r||9))p.culprit=true;
  }
  s.projectiles=s.projectiles.filter(p=>p.y<820&&p.x>-30&&p.x<1310).slice(-220);
  s.enemies=s.enemies.filter(e=>!e.dead);
}
export function enemyData(type){ return DATA[type]||DATA.drifter; }
export const ENEMY_ROSTER_SIZE = Object.keys(DATA).length;
