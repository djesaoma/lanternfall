import { FIELD, clamp, distance } from './config.js';
import { burst, popup } from './particles.js';
import { grazeThreat } from './scoring.js';
export function createKeeper() { return {x:640,y:648,oil:100,invulnerable:0,shield:0,spread:0,magnet:0,level:1,flare:2,angle:-Math.PI/2,firing:false}; }
export function updateKeeper(s,input,dt) {
  const k=s.keeper, length=Math.hypot(input.x||0,input.y||0)||1;
  k.x=clamp(k.x+(input.x||0)/length*420*dt,40,1240);
  k.y=clamp(k.y+(input.y||0)/length*420*dt,FIELD.top,FIELD.bottom);
  k.angle=Math.atan2((input.aimY??200)-k.y,(input.aimX??640)-k.x);
  for(const timer of ['invulnerable','shield','spread','magnet']) k[timer]=Math.max(0,k[timer]-dt);
  k.oil=clamp(k.oil+(input.fire?0:3.5)*dt,0,100);
}
export function hitKeeper(s,source) {
  const k=s.keeper;
  if(k.invulnerable>0 || s.lives<=0) return false;
  if(k.shield>0) { k.shield=0; k.invulnerable=1; burst(s,'pickup',k.x,k.y,28); s.events.push('shield'); return false; }
  s.lives--; s.chain=0; s.multiplier=1;
  k.invulnerable=2.2; k.firing=false;
  source.culprit=true;
  s.death={x:source.x,y:source.y,label:source.label||source.type.toUpperCase()+' MOTH',time:1.25};
  s.shake=14;
  burst(s,'hit',k.x,k.y,35);
  popup(s,'LANTERN LOST',k.x,k.y-75,'#ff7a59');
  s.events.push('hit');
  return true;
}
export function collideThreat(s,threat,radius) {
  const d=distance(s.keeper,threat);
  if(d<radius+15) return hitKeeper(s,threat);
  if(d<radius+57) grazeThreat(s,threat);
  return false;
}
export const KEEPER_RULE = 'oil drains while burning and refills while idle';
