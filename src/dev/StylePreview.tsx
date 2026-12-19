// A 12 s silent sampler of the v2 motion style (no voice). Render stills to preview the look:
//   npx remotion still StylePreview out/preview-hook.png --frame=40
import React from "react";
import { AbsoluteFill } from "remotion";
import { brand } from "../brand";
import { BrandProvider } from "../brand-context";
import { SAFE_BOX } from "../layout";
import { SceneBlock } from "../components";
import { CommentCta, CompareBars, Kinetic, MotionBackground, Phone, ProgressBar, Punch, StatSlam } from "../motion";

export const STYLE_PREVIEW_FRAMES = 360;

const Caption: React.FC<{ text: string; hot?: string }> = ({ text, hot }) => (
  <div style={{ position: "absolute", left: SAFE_BOX.x, width: SAFE_BOX.width, bottom: 420, textAlign: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 76, color: "#F6F5FF", textTransform: "uppercase", textShadow: "0 4px 0 rgba(0,0,0,0.55)" }}>
    {text} {hot ? <span style={{ background: "#2EE6A8", color: "#0A0A12", borderRadius: 16, padding: "0 16px" }}>{hot}</span> : null}
  </div>
);

export const StylePreview: React.FC = () => (
  <BrandProvider brand={brand}>
    <AbsoluteFill>
      <MotionBackground />
      <ProgressBar total={STYLE_PREVIEW_FRAMES} />
      <SceneBlock name="hook" from={0} to={120}>
        <Punch at={0}>
          <div style={{ position: "absolute", left: SAFE_BOX.x, top: 270, width: SAFE_BOX.width }}>
            <Kinetic lines={[[{ text: "3 buttons", at: 2, color: "accent" }, { text: "wala DM?", at: 8 }], [{ text: "Sirf", at: 18 }, { text: "2%", at: 22, color: "warn", big: true }]]} size={104} />
          </div>
          <div style={{ position: "absolute", left: (1080 - 480) / 2 - 30, top: 820 }}>
            <Phone at={6} width={480} height={620} items={[{ at: 14, kind: "me", text: "Hey! Yeh raha aapka guide 👇", buttons: ["Get the guide", "Free call", "Visit store"], dimButtons: { from: 50, keep: 0 } }]} />
          </div>
        </Punch>
        <Caption text="sirf do" hot="percent" />
      </SceneBlock>
      <SceneBlock name="bars" from={120} to={240}>
        <Punch at={120} from="right">
          <div style={{ position: "absolute", left: SAFE_BOX.x, top: 330, width: SAFE_BOX.width }}>
            <CompareBars title="DM buttons vs conversion" titleAt={120} rows={[{ label: "1 button", value: 32, tone: "accent2", at: 128 }, { label: "3 buttons", value: 2, tone: "warn", at: 140 }]} source="Source: Inrō, 798,041 DM conversations" />
          </div>
          <div style={{ position: "absolute", left: SAFE_BOX.x, top: 960, width: SAFE_BOX.width }}>
            <StatSlam value={16} suffix="x" label="zyada conversions" at={160} tone="accent" size={240} />
          </div>
        </Punch>
      </SceneBlock>
      <SceneBlock name="cta" from={240} to={STYLE_PREVIEW_FRAMES}>
        <Punch at={240}>
          <div style={{ position: "absolute", left: SAFE_BOX.x, top: 360, width: SAFE_BOX.width }}>
            <CommentCta keyword="AUTO" lead="DM template chahiye?" sub="Main bhej dungi" at={244} />
          </div>
        </Punch>
      </SceneBlock>
    </AbsoluteFill>
  </BrandProvider>
);
