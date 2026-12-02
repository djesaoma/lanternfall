import { burst } from './particles.js';
import { damageEnemy } from './enemies.js';
export function beamAngles(k) { return k.spread>0?[k.angle-.16,k.angle,k.angle+.16]:[k.angle]; }
export function fireBeam(s,input,dt) {
  const k=s.keeper; k.firing=Boolean(input.fire&&k.oil>0&&s.mode==='play');
  if(!k.firing) return;
  k.oil=Math.max(0,k.oil-(12+k.level*2)*dt);
  const angles=beamAngles(k),reach=680;
  if(s.tick%4===0) burst(s,'beam',k.x+Math.cos(k.angle)*40,k.y+Math.sin(k.angle)*40,2);
  for(const e of [...s.enemies]) {
    if(e.dead)continue;
    const ex=e.x-k.x,ey=e.y-k.y;
    if(angles.some(a=>{const dx=Math.cos(a),dy=Math.sin(a),along=ex*dx+ey*dy;return along>0&&along<reach&&Math.abs(ex*dy-ey*dx)<e.r+9+k.level*3;})) {
      e.heat+=dt*(4+k.level*2);
      if(e.heat>=1){e.heat=0;damageEnemy(s,e);}
      if(s.tick%5===0)burst(s,'burn',e.x,e.y,3);
    }else e.heat=Math.max(0,e.heat-dt);
  }
  if(s.boss && angles.some(a=>Math.abs((s.boss.x-k.x)*Math.sin(a)-(s.boss.y-k.y)*Math.cos(a))<95 && (s.boss.x-k.x)*Math.cos(a)+(s.boss.y-k.y)*Math.sin(a)>0)) {
    s.boss.hp-=dt*(32+k.level*12); if(s.tick%4===0)burst(s,'burn',s.boss.x,s.boss.y+30,3);
  }
}
export function fireFlare(s) {
  const k=s.keeper;if(k.flare<=0||s.mode!=='play') return false;k.flare--;s.flareFlash=1.2;
  for(const e of [...s.enemies]){e.shield=false;damageEnemy(s,e,9);}
  s.projectiles=[];if(s.boss)s.boss.hp-=180;
  burst(s,'boss',640,360,70); s.events.push('flare'); return true;
}
export const BEAM_UPGRADE_LEVELS = 3;
