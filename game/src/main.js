import { STEP } from './config.js';
import { createRandom } from './random.js';
import { createKeeper,updateKeeper } from './keeper.js';
import { fireBeam,fireFlare } from './beam.js';
import { updateEnemies } from './enemies.js';
import { startWave,updateWave } from './waveDirector.js';
import { updateBoss } from './bosses.js';
import { updatePickups } from './pickups.js';
import { updateCombo } from './scoring.js';
import { updateParticles } from './particles.js';
import { createInput } from './input.js';
import { createRenderer } from './render.js';
import { createAudio } from './audio.js';
import { readRecords,rankRun,saveRecords } from './highscores.js';
import { stageShot } from './shots.js';
export function createGame(seed=1) {
  const state={random:createRandom(seed),seed,tick:0,time:0,mode:'play',keeper:createKeeper(),enemies:[],projectiles:[],particles:[],popups:[],pickups:[],lives:3,score:0,chain:0,multiplier:1,comboTime:0,burned:0,grazes:0,wave:1,difficulty:1,events:[],death:null,shake:0,flareFlash:0,canallights:80,records:{table:[],bestWave:1,totalBurned:0}};
  startWave(state,1);
  function step(input={}) {
    state.events=[];
    if(state.mode==='over'||state.mode==='paused')return;
    state.tick++;
    let dt=STEP;
    if(state.death){state.death.time-=STEP;if(state.death.time<=0){state.death=null;if(state.lives<=0){state.mode='over';return;}}else dt*=.15;}
    state.time+=dt;state.shake=Math.max(0,state.shake-35*STEP);state.flareFlash=Math.max(0,state.flareFlash-dt);
    updateKeeper(state,input,dt);
    if(input.flare)fireFlare(state);
    if(state.lives>0)fireBeam(state,input,dt);
    updateEnemies(state,dt);updateBoss(state,dt);updatePickups(state,dt);updateCombo(state,dt);updateParticles(state,dt);
    if(state.lives>0)updateWave(state,dt);
  }
  return {state,step};
}
function boot() {
  const params=new URLSearchParams(location.search),seed=Number(params.get('seed')||1),canvas=document.getElementById('game'),renderer=createRenderer(canvas),status=document.getElementById('status');
  if(params.has('shot')){
    const scene=stageShot(params.get('shot'),seed,createGame);let painted=0;
    function paint(){renderer.draw(scene);if(++painted<2)requestAnimationFrame(paint);else window.__shotReady=true;}requestAnimationFrame(paint);return;
  }
  const input=createInput(canvas),audio=createAudio();let game=createGame(seed),records=readRecords(),screen='title',last=performance.now(),accumulator=0,submitted=false;
  game.state.records=records;
  function restart(){game=createGame(seed);game.state.records=records;screen='play';submitted=false;accumulator=0;audio.unlock();audio.effect('start');status.textContent='Playing. Burn moths. Graze to refill oil.';}
  function frame(now){
    const controls=input.read(),actions=controls.actions;
    if(actions.has('KeyM'))audio.toggle();
    if(actions.has('KeyR')||((screen==='title'||screen==='over')&&(actions.has('click')||actions.has('Enter')||actions.has('Space'))))restart();
    if(actions.has('KeyP')||actions.has('Escape')||(actions.has('blur')&&screen==='play')){if(screen==='play'){screen='paused';status.textContent='Paused';}else if(screen==='paused')screen='play';}
    accumulator+=Math.min(.2,(now-last)/1000);last=now;
    let first=true;
    if(screen==='play')while(accumulator>=STEP){game.step({...controls,flare:first&&controls.flare});first=false;accumulator-=STEP;if(game.state.mode==='over'){screen='over';break;}}
    else accumulator=0;
    if(screen==='over'&&!submitted){records=rankRun(records,game.state);saveRecords(records);game.state.records=records;submitted=true;status.textContent='Game over. Press R or click to restart.';}
    for(const event of new Set(game.state.events))audio.effect(event);game.state.events=[];audio.music();
    renderer.draw({...game.state,mode:screen==='play'?game.state.mode:screen});requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&screen==='play')screen='paused';});
  requestAnimationFrame(frame);
}
if(typeof document!=='undefined')boot();
export const FIXED_STEP_SECONDS = STEP;
