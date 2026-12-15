// Reel "pp-sample2": Paisa Plot EP 01 cold open, v2 (open loop, rewind, payoff, cliffhanger).
import React from "react";
import { AbsoluteFill } from "remotion";
import { paisaPlot } from "../../presets";
import { ReelFrame, SceneBlock, type ReelProps } from "../../components";
import { CAPTION_BOTTOM, SAFE_BOX } from "../../layout";
import { MusicBed, Sfx, Shake } from "../../motion";
import { BankCard, CinemaFrame, Clock, Drain, EndCard2, Flash, LIME, Lines, Notification, Push, RED, Rewind, Slam, Subtitle } from "../../paisaplot/Cinema";
import { timing } from "../../timing";
import words from "../../../public/reels/pp-sample2/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/pp-sample2/vo.wav";
const w = (i: number, fb: number) => t.at(i, fb);
const END = w(98, 42.53) + 24;
export const durationInFrames = END + 105;

const S = {
  clock: [0, w(6, 2.6)],
  bank: [w(6, 2.6), w(15, 5.75)],
  msg: [w(15, 5.75), w(21, 8.28)],
  dread: [w(21, 8.28), w(32, 13.3)],
  rewind: [w(32, 13.3), w(43, 17.0)],
  salary: [w(43, 17.0), w(67, 27.93)],
  khatam: [w(67, 27.93), w(72, 32.04)],
  offer: [w(72, 32.04), w(92, 40.47)],
  outro: [w(92, 40.47), END],
  end: [END, durationInFrames],
} as const;

const box = (top: number): React.CSSProperties => ({ position: "absolute", left: SAFE_BOX.x, top, width: SAFE_BOX.width });
const mid = (top: number): React.CSSProperties => ({ ...box(top), display: "flex", justifyContent: "center" });

export const Reel: React.FC<ReelProps> = ({ brand = paisaPlot, debugSafeZones, probe }) => (
  <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
    <CinemaFrame ep="EP 01" total={durationInFrames} />
    <MusicBed src="music/tension.wav" volume={0.22} total={END} />

    {/* 1. 11:47 PM */}
    <SceneBlock name="clock" from={S.clock[0]} to={S.clock[1]}>
      <Push from={S.clock[0]} to={S.clock[1]} amount={0.08}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, rgba(255,255,255,0.35), transparent 55%)" }} />
        <div style={box(340)}>
          <Lines size={72} align="center" lines={[[{ t: "ek message.", at: -10 }], [{ t: "3 sabse bure mahine.", at: -10, c: RED }]]} />
        </div>
        <div style={mid(620)}>
          <Clock at={0} time="11:47" ampm="PM" />
        </div>
      </Push>
      {[0, 30, 60].map((f) => (
        <Sfx key={f} at={f} name="tick" />
      ))}
      <Sfx at={4} name="heartbeat" />
      <Sfx at={44} name="heartbeat" />
    </SceneBlock>

    {/* 2. balance ₹800 */}
    <SceneBlock name="bank" from={S.bank[0]} to={S.bank[1]}>
      <Push from={S.bank[0]} to={S.bank[1]} amount={0.05}>
        <div style={box(380)}>
          <Lines size={84} lines={[[{ t: "rohan ka account.", at: S.bank[0] }]]} />
        </div>
        <div style={mid(560)}>
          <Shake at={w(11, 4.11)} strength={10}>
            <BankCard at={S.bank[0] + 4} name="Rohan" balance="₹800.00" rows={[["Swiggy", "−₹486"], ["Rent · Mr. Kulkarni", "−₹11,000"], ["Amazon EMI", "−₹4,500"]]} />
          </Shake>
        </div>
      </Push>
      <Sfx at={S.bank[0]} name="whoosh" />
      <Sfx at={w(11, 4.11)} name="impact" />
      <Sfx at={w(11, 4.11) + 30} name="heartbeat" />
    </SceneBlock>

    {/* 3. the message */}
    <SceneBlock name="msg" from={S.msg[0]} to={S.msg[1]}>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, rgba(255,255,255,0.25), transparent 60%)" }} />
      <div style={mid(620)}>
        <Notification at={w(19, 6.86)} app="QuickLoan" title="Congratulations Rohan! 🎉" body="Aapke liye ₹2,00,000 ka loan approve ho gaya hai. Bas ek click..." blurAfter={2} />
      </div>
      <div style={box(400)}>
        <Lines size={96} lines={[[{ t: "tabhi...", at: S.msg[0] }]]} />
      </div>
      <Sfx at={w(19, 6.86)} name="ding" volume={0.7} />
      <Sfx at={w(20, 7.25)} name="boom" />
    </SceneBlock>

    {/* 4. dread */}
    <SceneBlock name="dread" from={S.dread[0]} to={S.dread[1]}>
      <Push from={S.dread[0]} to={S.dread[1]} amount={0.1}>
        <div style={box(560)}>
          <Lines size={120} lines={[[{ t: "agle", at: w(22, 8.63) }, { t: "3 mahine...", at: w(23, 8.96) }]]} />
        </div>
        <div style={box(820)}>
          <Slam text="zindagi ke" at={w(26, 10.54)} size={130} align="left" />
          <Slam text="sabse bure." at={w(28, 11.16)} size={140} color={RED} align="left" split />
        </div>
      </Push>
      <Sfx at={w(22, 8.63)} name="heartbeat" />
      <Sfx at={w(28, 11.16)} name="glitch" />
      <Sfx at={w(29, 11.6)} name="heartbeat" />
    </SceneBlock>

    {/* 5. rewind */}
    <SceneBlock name="rewind" from={S.rewind[0]} to={S.rewind[1]}>
      <div style={box(600)}>
        <Lines size={110} lines={[[{ t: "par ye", at: S.rewind[0] }, { t: "shuru", at: w(34, 13.65) }], [{ t: "kahan se hua?", at: w(35, 13.89), c: LIME }]]} />
      </div>
      <div style={box(900)}>
        <Slam text="5 din pehle." at={w(38, 15.11)} size={136} split />
      </div>
      <Rewind at={w(38, 15.11) - 6} to={S.rewind[1]} label="−5 DIN" />
      <Flash at={w(38, 15.11) - 6} color="#ffffff" frames={4} />
      <Sfx at={w(38, 15.11) - 8} name="rewind" />
    </SceneBlock>

    {/* 6. salary drain */}
    <SceneBlock name="salary" from={S.salary[0]} to={S.salary[1]}>
      <div style={box(380)}>
        <Lines size={84} lines={[[{ t: "pehli salary.", at: S.salary[0], c: LIME }]]} />
      </div>
      <div style={box(520)}>
        <Drain
          salary={32000}
          items={[
            { label: "kiraya", amount: 11000, at: w(47, 19.41) },
            { label: "ghar bheje", amount: 8000, at: w(50, 21.01) },
            { label: "phone EMI", amount: 4500, at: w(54, 22.75) },
            { label: "party + swiggy", amount: 7700, at: w(60, 25.18) },
          ]}
        />
      </div>
      <Sfx at={S.salary[0]} name="rise" />
      {[47, 50, 54, 60].map((i, k) => (
        <Sfx key={i} at={w(i, 19 + k * 2)} name="click" volume={0.6} />
      ))}
    </SceneBlock>

    {/* 7. khatam */}
    <SceneBlock name="khatam" from={S.khatam[0]} to={S.khatam[1]}>
      <div style={box(520)}>
        <Lines size={130} lines={[[{ t: "5 din.", at: w(67, 27.93) }], [{ t: "₹32,000.", at: w(69, 28.99), c: LIME }]]} />
      </div>
      <div style={box(880)}>
        <Shake at={w(71, 30.71)} strength={22}>
          <Slam text="KHATAM." at={w(71, 30.71)} size={186} color={RED} split />
        </Shake>
      </div>
      <Flash at={w(71, 30.71)} color="#000000" frames={5} />
      <Sfx at={w(69, 28.99) - 50} name="riser" />
      <Sfx at={w(71, 30.71)} name="boom" volume={0.8} />
    </SceneBlock>

    {/* 8. the offer + click */}
    <SceneBlock name="offer" from={S.offer[0]} to={S.offer[1]}>
      <div style={box(380)}>
        <Lines size={90} lines={[[{ t: "aur ab...", at: S.offer[0] }, { t: "woh message.", at: w(74, 32.95), c: LIME }]]} />
      </div>
      <div style={mid(640)}>
        <Notification at={w(75, 33.2)} app="QuickLoan" title="Badhaai ho Rohan! 🎉" body="₹2,00,000 ka personal loan ready hai. Bas ek click door." button="CLAIM NOW →" tapAt={w(89, 38.98)} />
      </div>
      <Flash at={w(89, 38.98) + 4} color="#ffffff" frames={14} />
      <Sfx at={w(75, 33.2)} name="ding" volume={0.6} />
      <Sfx at={w(89, 38.98)} name="click" volume={0.8} />
      <Sfx at={w(89, 38.98) + 4} name="boom" volume={0.8} />
    </SceneBlock>

    {/* 9. outro line */}
    <SceneBlock name="outro" from={S.outro[0]} to={S.outro[1]}>
      <div style={box(700)}>
        <Lines size={110} align="center" lines={[[{ t: "yahin se", at: S.outro[0] }], [{ t: "asli kahani", at: w(94, 41.12), c: LIME }], [{ t: "shuru hoti hai.", at: w(96, 41.95) }]]} />
      </div>
      <Sfx at={S.outro[0]} name="heartbeat" />
    </SceneBlock>

    {/* 10. next episode */}
    <SceneBlock name="end" from={S.end[0]} to={S.end[1]}>
      <EndCard2 at={END} next="EP 02" title="₹2 lakh ka 'easy' loan. asli keemat kya thi?" />
      <Sfx at={END} name="whoosh" />
    </SceneBlock>

    <div style={{ position: "absolute", left: SAFE_BOX.x, width: SAFE_BOX.width, bottom: CAPTION_BOTTOM }}>
      <Subtitle words={words.filter((x) => x.start < END / 30)} />
    </div>
  </ReelFrame>
);
