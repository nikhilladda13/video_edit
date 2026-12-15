// Generates the sound effects (and a simple music bed) with ffmpeg only: no downloads, no licences.
// Usage: npm run sfx   -> public/sfx/*.wav, public/music/pulse.wav
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { root } from "./env.mjs";

const sfxDir = path.join(root, "public/sfx");
const musicDir = path.join(root, "public/music");
fs.mkdirSync(sfxDir, { recursive: true });
fs.mkdirSync(musicDir, { recursive: true });

const ff = (args, out) => {
  const r = spawnSync("ffmpeg", ["-y", "-v", "error", ...args, "-ar", "44100", "-ac", "2", out], { encoding: "utf8" });
  if (r.status !== 0) { console.error(`ffmpeg failed for ${out}:\n${r.stderr}`); process.exit(1); }
  console.log("wrote", path.relative(root, out));
};
const expr = (e, d) => ["-f", "lavfi", "-i", `aevalsrc='${e}':s=44100:d=${d}`];

// whoosh: pink noise swept through a band-pass, fade in/out
ff(["-f", "lavfi", "-i", "anoisesrc=d=0.45:c=pink:a=0.9", "-af",
  "bandpass=f=1400:w=1800,afade=t=in:d=0.22:curve=exp,afade=t=out:st=0.22:d=0.23,volume=1.6"], path.join(sfxDir, "whoosh.wav"));
// pop: quick downward pitch blip
ff(expr("0.9*sin(2*PI*(520+500*exp(-40*t))*t)*exp(-22*t)", 0.18), path.join(sfxDir, "pop.wav"));
// ding: notification, two bell partials
ff(expr("0.45*sin(2*PI*1318.5*t)*exp(-5*t)+0.3*sin(2*PI*1975.5*t)*exp(-7*t)+0.15*sin(2*PI*2637*t)*exp(-9*t)", 1.0), path.join(sfxDir, "ding.wav"));
// impact: low thump + noise hit (for big numbers)
ff(["-f", "lavfi", "-i", "aevalsrc='0.95*sin(2*PI*(48+90*exp(-25*t))*t)*exp(-6*t)':s=44100:d=0.6",
  "-f", "lavfi", "-i", "anoisesrc=d=0.6:c=brown:a=0.6",
  "-filter_complex", "[1]afade=t=out:st=0:d=0.12,lowpass=f=900[n];[0][n]amix=inputs=2:normalize=0,volume=1.2"], path.join(sfxDir, "impact.wav"));
// click: tiny tick (taps, list items)
ff(expr("0.8*sin(2*PI*2400*t)*exp(-120*t)", 0.06), path.join(sfxDir, "click.wav"));
// rise: short upward sweep before a reveal
ff(expr("0.35*sin(2*PI*(200*t+900*t*t))*min(1,t*4)*exp(-1.2*t)", 0.7), path.join(sfxDir, "rise.wav"));

// Music bed (8 s loop, 120 BPM): soft kick on beats, off-beat hat, low pad. Kept quiet under the voice.
const kick = "0.9*sin(2*PI*(45+110*exp(-30*mod(t,0.5)))*mod(t,0.5))*exp(-9*mod(t,0.5))";
const hat = "0.07*(2*random(0)-1)*exp(-70*mod(t+0.25,0.5))";
const pad = "0.10*(sin(2*PI*110*t)+0.6*sin(2*PI*164.8*t)+0.5*sin(2*PI*220*t))*(0.75+0.25*sin(2*PI*t/8))";
ff(["-f", "lavfi", "-i", `aevalsrc='${kick}+${hat}+${pad}':s=44100:d=8`, "-af", "lowpass=f=6000,volume=0.9"], path.join(musicDir, "pulse.wav"));
console.log("Done. Use <Sfx at={frame} name=\"pop\" /> and <MusicBed src=\"music/pulse.wav\" total={durationInFrames} /> in a reel.");

// ---- story / tension set (Paisa Plot) ----
// heartbeat: two low thumps (lub-dub)
ff(expr("0.95*sin(2*PI*55*t)*exp(-28*t)+0.8*sin(2*PI*50*(t-0.22))*exp(-30*(t-0.22))*gte(t,0.22)", 0.7), path.join(sfxDir, "heartbeat.wav"));
// tick: clock tick
ff(expr("0.7*sin(2*PI*3200*t)*exp(-180*t)+0.4*sin(2*PI*1900*t)*exp(-140*t)", 0.08), path.join(sfxDir, "tick.wav"));
// boom: cinematic sub drop with a noisy tail
ff(["-f", "lavfi", "-i", "aevalsrc='1.0*sin(2*PI*(30+120*exp(-9*t))*t)*exp(-2.2*t)':s=44100:d=2.2",
  "-f", "lavfi", "-i", "anoisesrc=d=2.2:c=brown:a=0.5",
  "-filter_complex", "[1]lowpass=f=300,afade=t=out:st=0.05:d=1.6[n];[0][n]amix=inputs=2:normalize=0,volume=1.3,aecho=0.6:0.4:90:0.3"], path.join(sfxDir, "boom.wav"));
// rewind: tape rewind, a rising chirpy sweep with noise
ff(["-f", "lavfi", "-i", "aevalsrc='0.4*sin(2*PI*(300*t+900*t*t)*1)*(1+0.5*sin(2*PI*28*t))':s=44100:d=0.9",
  "-f", "lavfi", "-i", "anoisesrc=d=0.9:c=white:a=0.25",
  "-filter_complex", "[1]highpass=f=2000,lowpass=f=6000[n];[0][n]amix=inputs=2:normalize=0,afade=t=in:d=0.1,afade=t=out:st=0.7:d=0.2"], path.join(sfxDir, "rewind.wav"));
// glitch: digital stutter
ff(["-f", "lavfi", "-i", "anoisesrc=d=0.35:c=white:a=0.6", "-af",
  "volume='if(lt(mod(t,0.05),0.025),1,0)':eval=frame,bandpass=f=2500:w=3000,afade=t=out:st=0.25:d=0.1"], path.join(sfxDir, "glitch.wav"));
// riser: tension build into a hit
ff(["-f", "lavfi", "-i", "anoisesrc=d=2.0:c=pink:a=0.7", "-af",
  "highpass=f=400,volume='0.05+0.95*pow(t/2,2)':eval=frame,afade=t=out:st=1.92:d=0.08"], path.join(sfxDir, "riser.wav"));
// tension bed: dark drone (low fifth + slow pulse + air), loops
ff(["-f", "lavfi", "-i",
  "aevalsrc='0.22*sin(2*PI*55*t)+0.14*sin(2*PI*82.4*t)+0.08*sin(2*PI*110*t+0.3*sin(2*PI*0.2*t))+0.18*sin(2*PI*41*t)*(0.5+0.5*sin(2*PI*1.0*t))':s=44100:d=16",
  "-f", "lavfi", "-i", "anoisesrc=d=16:c=pink:a=0.04",
  "-filter_complex", "[1]lowpass=f=1200[n];[0][n]amix=inputs=2:normalize=0,afade=t=in:d=0.5,afade=t=out:st=15.5:d=0.5"], path.join(musicDir, "tension.wav"));
