const PALETTES={burn:['#fff0cc','#ffb347'],ash:['#ff3d7f','#7979bd'],graze:['#6df2c1','#ffffff'],pickup:['#6df2c1','#fff0cc'],boss:['#ff7a59','#ffb347'],beam:['#fff0cc','#ffb347'],hit:['#ff3d7f','#ffffff']};
export function burst(s,kind,x,y,count=12) {
  const palette=PALETTES[kind]||PALETTES.burn;
  count=Math.min(count,Math.max(0,750-s.particles.length));
  for(let i=0;i<count;i++) {
    const angle=s.random()*Math.PI*2, speed=35+s.random()*210;
    s.particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:.3+s.random()*.7,max:1,size:2+s.random()*6,color:palette[i%2],kind});
  }
}
export function popup(s,text,x,y,color='#ffb347') { s.popups.push({text,x,y,color,life:1.5}); }
export function updateParticles(s,dt) {
  for(const p of s.particles) { p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=45*dt; p.life-=dt; }
  s.particles=s.particles.filter(p=>p.life>0).slice(-750);
  for(const p of s.popups) { p.y-=25*dt; p.life-=dt; }
  s.popups=s.popups.filter(p=>p.life>0);
}
export const PARTICLE_EFFECTS = Object.freeze(Object.keys(PALETTES));
