export function createInput(canvas) {
  const keys=new Set(),edges=new Set();let fire=false,flare=false,aimX=640,aimY=200;
  const supported=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight','KeyR','KeyP','Escape','Enter','Space','KeyM']);
  window.addEventListener('keydown',e=>{if(!supported.has(e.code))return;e.preventDefault();keys.add(e.code);if(!e.repeat)edges.add(e.code);});
  window.addEventListener('keyup',e=>keys.delete(e.code));
  canvas.addEventListener('contextmenu',e=>e.preventDefault());
  canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect(),scale=Math.min(r.width/1280,r.height/800);aimX=(e.clientX-r.left-(r.width-1280*scale)/2)/scale;aimY=(e.clientY-r.top-(r.height-800*scale)/2)/scale;});
  canvas.addEventListener('pointerdown',e=>{e.preventDefault();canvas.focus();if(e.button===0){fire=true;edges.add('click');}if(e.button===2)flare=true;canvas.setPointerCapture?.(e.pointerId);});
  window.addEventListener('pointerup',e=>{if(e.button===0)fire=false;});
  window.addEventListener('blur',()=>{keys.clear();fire=false;edges.add('blur');});
  return {read(){const input={x:Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft')),y:Number(keys.has('KeyS')||keys.has('ArrowDown'))-Number(keys.has('KeyW')||keys.has('ArrowUp')),aimX,aimY,fire,flare,actions:new Set(edges)};edges.clear();flare=false;return input;}};
}
export const CONTEXT_MENU_BLOCKED = true;
