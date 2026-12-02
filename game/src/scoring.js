import { clamp } from './config.js';
import { burst, popup } from './particles.js';
export function addScore(s,base) {
  const points=base*s.multiplier;
  s.score+=points;
  s.chain++;
  s.comboTime=7;
  s.multiplier=clamp(1+Math.floor(s.chain/6),1,8);
  return points;
}
export function grazeThreat(s,threat) {
  if(threat.grazed) return;
  threat.grazed=true;
  s.grazes++;
  s.keeper.oil=clamp(s.keeper.oil+14,0,100);
  const points=addScore(s,50);
  popup(s,'+GRAZE '+points,s.keeper.x-100,s.keeper.y-82,'#6df2c1');
  burst(s,'graze',threat.x,threat.y,12);
  s.events.push('graze');
}
export function updateCombo(s,dt) {
  s.comboTime=Math.max(0,s.comboTime-dt);
  if(s.comboTime===0 && s.chain>0) { s.chain=Math.max(0,s.chain-dt*2); s.multiplier=clamp(1+Math.floor(s.chain/6),1,8); }
}
export const MAX_MULTIPLIER = 8;
