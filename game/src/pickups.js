import { clamp, distance, PICKUP_TYPES } from './config.js';
import { burst, popup } from './particles.js';
export function dropPickup(s,x,y,type) { if(s.pickups.length<24) s.pickups.push({x,y,type:type||PICKUP_TYPES[Math.floor(s.random()*6)],age:0}); }
export function collectPickup(s,p) {
  const k=s.keeper;
  if(p.type==='oil') k.oil=100;
  if(p.type==='spread') { k.spread=14; k.level=clamp(k.level+1,1,3); }
  if(p.type==='shield') k.shield=12;
  if(p.type==='flare') k.flare=Math.min(5,k.flare+1);
  if(p.type==='life') s.lives=Math.min(3,s.lives+1);
  if(p.type==='magnet') k.magnet=16;
  burst(s,'pickup',p.x,p.y,22); popup(s,p.type.toUpperCase()+' +',p.x,p.y-25,'#6df2c1');
  s.events.push('pickup');
}
export function updatePickups(s,dt) {
  for(const p of s.pickups) {
    p.age+=dt; p.y+=70*dt;
    const d=distance(p,s.keeper);
    if(s.keeper.magnet>0 && d<280) { p.x+=(s.keeper.x-p.x)*dt*4; p.y+=(s.keeper.y-p.y)*dt*4; }
    if(d<40) { collectPickup(s,p); p.collected=true; }
  }
  s.pickups=s.pickups.filter(p=>!p.collected&&p.y<790);
}
export const PICKUP_COUNT = PICKUP_TYPES.length;
