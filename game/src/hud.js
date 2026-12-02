import { number } from './config.js';
export function hudSnapshot(state) {
  return {score:number(state.score),hi:number(Math.max(state.score,state.records?.table?.[0]?.score||0)),wave:`WAVE ${state.wave}`,multiplier:`x${state.multiplier}`,lives:state.lives,oil:Math.round(state.keeper.oil),flares:state.keeper.flare,timers:{spread:Math.ceil(state.keeper.spread),shield:Math.ceil(state.keeper.shield),magnet:Math.ceil(state.keeper.magnet)}};
}
export const HUD_REQUIREMENTS = Object.freeze(['score','hi','wave','multiplier','lives','oil','flares','timers']);
