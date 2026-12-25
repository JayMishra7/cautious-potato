/* JP RIDER Audio Pack v001 — original procedural Web Audio effects.
 * No external samples, downloads, or runtime dependencies.
 * Usage: JPRiderAudio.init(); JPRiderAudio.engineStart(); JPRiderAudio.engineRev(0.7);
 */
(function (root) {
  "use strict";
  let ctx = null, master = null, muted = false, engine = null, ambience = null;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function init() {
    if (!ctx) {
      const AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = muted ? 0 : 0.55; master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return true;
  }
  function output() { if (!init()) return null; const g=ctx.createGain(); g.connect(master); return g; }
  function tone(freq, duration, type="sine", volume=.25, endFreq=null) {
    const out=output(); if(!out)return;
    const now=ctx.currentTime, osc=ctx.createOscillator(), env=ctx.createGain();
    osc.type=type; osc.frequency.setValueAtTime(freq,now);
    if(endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(1,endFreq),now+duration);
    env.gain.setValueAtTime(.0001,now); env.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),now+.015);
    env.gain.exponentialRampToValueAtTime(.0001,now+duration);
    osc.connect(env);env.connect(out);osc.start(now);osc.stop(now+duration+.03);
  }
  function noise(duration, volume=.15, filter=1200, type="lowpass") {
    const out=output();if(!out)return;
    const n=Math.max(1,Math.floor(ctx.sampleRate*duration)),buf=ctx.createBuffer(1,n,ctx.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
    const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),env=ctx.createGain(),now=ctx.currentTime;
    src.buffer=buf;f.type=type;f.frequency.value=filter;env.gain.setValueAtTime(volume,now);env.gain.exponentialRampToValueAtTime(.0001,now+duration);
    src.connect(f);f.connect(env);env.connect(out);src.start(now);src.stop(now+duration);
  }
  function engineStart(){tone(72,.7,"sawtooth",.18,155);setTimeout(()=>tone(110,.45,"triangle",.12,78),220);}
  function engineRev(amount=.65){const v=clamp(amount,0,1),out=output();if(!out)return;const now=ctx.currentTime,osc=ctx.createOscillator(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();osc.type="sawtooth";osc.frequency.setValueAtTime(58+v*45,now);osc.frequency.exponentialRampToValueAtTime(95+v*190,now+.24);osc.frequency.exponentialRampToValueAtTime(65+v*85,now+.8);filter.type="lowpass";filter.frequency.value=500+v*1500;gain.gain.setValueAtTime(.0001,now);gain.gain.linearRampToValueAtTime(.16,now+.08);gain.gain.exponentialRampToValueAtTime(.0001,now+.85);osc.connect(filter);filter.connect(gain);gain.connect(out);osc.start(now);osc.stop(now+.9);}
  function engineIdleStart(){if(engine||!init())return;const osc=ctx.createOscillator(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();osc.type="sawtooth";osc.frequency.value=67;filter.type="lowpass";filter.frequency.value=240;gain.gain.value=.045;osc.connect(filter);filter.connect(gain);gain.connect(master);osc.start();engine={osc,gain,filter};}
  function engineIdleStop(){if(!engine)return;const e=engine;engine=null;e.gain.gain.setTargetAtTime(.0001,ctx.currentTime,.08);e.osc.stop(ctx.currentTime+.4);}
  function brake(){noise(.42,.24,1800,"bandpass");tone(420,.25,"sawtooth",.07,180);}
  function bikeHorn(){tone(390,.48,"square",.17,370);tone(490,.48,"square",.14,465);}
  function autoHorn(){tone(310,.2,"sawtooth",.16,340);setTimeout(()=>tone(440,.24,"sawtooth",.15,405),170);}
  function trafficStart(){if(ambience||!init())return;const n=Math.floor(ctx.sampleRate*2),buf=ctx.createBuffer(1,n,ctx.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*.25;const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();src.buffer=buf;src.loop=true;f.type="lowpass";f.frequency.value=360;g.gain.value=.12;src.connect(f);f.connect(g);g.connect(master);src.start();ambience={src,g};}
  function trafficStop(){if(!ambience)return;ambience.g.stop(ctx.currentTime+.1);ambience.src.stop(ctx.currentTime+.15);ambience=null;}
  function deliveryComplete(){[660,830,990].forEach((f,i)=>setTimeout(()=>tone(f,.24,"sine",.18),i*115));}
  function coin(){tone(1040,.12,"sine",.16,1320);setTimeout(()=>tone(1560,.18,"sine",.13,1780),75);}
  function missionFail(){tone(320,.35,"triangle",.18,230);setTimeout(()=>tone(220,.55,"triangle",.16,115),230);}
  function uiClick(){tone(720,.055,"sine",.07,520);}
  function rainStart(){if(ambience)return;const out=output();if(!out)return;const n=ctx.sampleRate*2,buf=ctx.createBuffer(1,n,ctx.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();src.buffer=buf;src.loop=true;f.type="lowpass";f.frequency.value=1700;g.gain.value=.12;src.connect(f);f.connect(g);g.connect(out);src.start();ambience={src,g};}
  function ambienceStop(){trafficStop();}
  function countdownBeep(final=false){tone(final?920:620,.16,"sine",.17);}
  function setMuted(value){muted=!!value;if(master)master.gain.setTargetAtTime(muted?0:.55,ctx.currentTime,.025);}
  function destroy(){engineIdleStop();trafficStop();if(ctx){ctx.close();ctx=null;master=null;}}
  root.JPRiderAudio={init,engineStart,engineRev,engineIdleStart,engineIdleStop,brake,bikeHorn,autoHorn,trafficStart,trafficStop,deliveryComplete,coin,missionFail,uiClick,rainStart,ambienceStop,countdownBeep,setMuted,destroy};
})(window);
