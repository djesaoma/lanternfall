const EFFECTS={burn:[740,120,.07,'sawtooth'],graze:[520,1040,.14,'sine'],pickup:[650,1300,.2,'sine'],hit:[170,35,.35,'sawtooth'],flare:[90,22,.6,'triangle'],shield:[1100,280,.2,'square'],wave:[260,780,.4,'triangle'],clear:[520,1560,.5,'sine'],warning:[300,150,.22,'square'],boss:[130,25,.8,'sawtooth'],empty:[180,120,.08,'square'],start:[330,990,.3,'sine']};
export function createAudio() {
  let context=null,master=null,muted=false,nextNote=0,note=0;
  function unlock(){try{context??=new (window.AudioContext||window.webkitAudioContext)();if(!master){master=context.createGain();master.gain.value=.22;master.connect(context.destination);}context.resume();}catch{}}
  function tone(from,to,duration,type='sine',gain=.16,when=0){if(!context||muted)return;const t=when||context.currentTime,o=context.createOscillator(),g=context.createGain();o.type=type;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(Math.max(10,to),t+duration);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(gain,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+duration);o.connect(g);g.connect(master);o.start(t);o.stop(t+duration+.02);}
  function effect(name){const p=EFFECTS[name];if(p)tone(...p);}
  function music(){if(!context||muted)return;const melody=[0,7,12,10,3,7,15,12,0,5,12,7,3,10,7,5];if(nextNote<context.currentTime)nextNote=context.currentTime;while(nextNote<context.currentTime+.12){const frequency=146.83*2**(melody[note%16]/12);tone(frequency,frequency,.32,'triangle',.045,nextNote);if(note%4===0)tone(73.42,73.42,.7,'sine',.08,nextNote);nextNote+=.24;note++;}}
  return {unlock,effect,music,toggle(){muted=!muted;if(master)master.gain.value=muted?0:.22;return muted;}};
}
export const SYNTH_EFFECT_COUNT = Object.keys(EFFECTS).length;
