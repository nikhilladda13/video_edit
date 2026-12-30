// DM handout: all Paisa Plot saving-challenge charts in one pack (English, per the guide-PDF rule). 1080x1920 pages.
import React from "react";
import { AbsoluteFill } from "remotion";
import { ALERT, DISPLAY, INK, LIME, MONO, PAPER } from "./Plot";

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

const Shell: React.FC<{ kicker: string; tag: string; title: string; lines: React.ReactNode; children: React.ReactNode; page: string }> = ({ kicker, tag, title, lines, children, page }) => (
  <AbsoluteFill style={{ background: LIME, alignItems: "center" }}>
    <div style={{ width: 980, marginTop: 56, display: "flex", flexDirection: "column", height: 1808 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, color: INK, letterSpacing: 2 }}>{kicker}</div>
        <div style={{ background: INK, color: LIME, fontFamily: MONO, fontWeight: 800, fontSize: 28, padding: "10px 24px", borderRadius: 999 }}>{tag}</div>
      </div>
      <div style={{ fontFamily: DISPLAY, fontSize: 96, lineHeight: 0.98, color: INK, marginTop: 22 }}>{title}</div>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 29, color: INK, marginTop: 14, lineHeight: 1.4 }}>{lines}</div>
      {children}
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 64, lineHeight: 0.86, color: INK }}>paisa<br />plot.</div>
        <div style={{ textAlign: "right", fontFamily: MONO, fontWeight: 700, fontSize: 24, color: INK, lineHeight: 1.4 }}>Print it · tick a box when you save<br />{page} · Follow @the.paisa.plot</div>
      </div>
    </div>
  </AbsoluteFill>
);

const Grid: React.FC<{ cells: string[]; cols: number; h: number; fs: number; hi?: number }> = ({ cells, cols, h, fs, hi }) => (
  <div style={{ marginTop: 28, background: "#FFFDF8", border: `5px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, borderRadius: 18, padding: 16 }}>
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 5 }}>
      {cells.map((c, i) => (
        <div key={i} style={{ height: h, border: `2px solid ${i === hi ? ALERT : "rgba(18,18,18,0.22)"}`, borderRadius: 8, background: i === hi ? "#FFE3DF" : "#fff",
          fontFamily: MONO, fontWeight: 800, fontSize: fs, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", color: INK, lineHeight: 1.15, whiteSpace: "pre-line" }}>{c}</div>
      ))}
    </div>
  </div>
);

const Totals: React.FC<{ label: string; total: number }> = ({ label, total }) => (
  <div style={{ display: "flex", gap: 18, marginTop: 30, alignItems: "stretch" }}>
    <div style={{ flex: 1, background: INK, borderRadius: 18, padding: "18px 24px" }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: LIME }}>{label}</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 88, color: PAPER, lineHeight: 1 }}>{inr(total)}</div>
    </div>
    <div style={{ flex: 1, background: "#FFFDF8", border: `5px solid ${INK}`, borderRadius: 18, padding: "18px 24px" }}>
      <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 24, color: INK }}>MY TOTAL SO FAR</div>
      <div style={{ marginTop: 34, borderBottom: `4px dashed ${INK}`, fontFamily: DISPLAY, fontSize: 50, color: INK }}>₹</div>
    </div>
  </div>
);

export const PackCover: React.FC = () => (
  <AbsoluteFill style={{ background: LIME, alignItems: "center" }}>
    <div style={{ width: 960, marginTop: 130, display: "flex", flexDirection: "column", height: 1720 }}>
      <div style={{ alignSelf: "flex-start", background: INK, color: LIME, fontFamily: MONO, fontWeight: 800, fontSize: 30, padding: "12px 26px", borderRadius: 999 }}>FREE · 2027 SAVING PACK</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 150, lineHeight: 0.92, color: INK, marginTop: 40 }}>5 money<br />challenges.<br />1 pack.</div>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: INK, marginTop: 40, lineHeight: 1.45 }}>Pick the one that fits your pocket. Print the chart, stick it on the wall, tick a box every time you save.</div>
      <div style={{ marginTop: 50, display: "flex", flexDirection: "column", gap: 18 }}>
        {[["01", "₹1 a day, 365 days", 66795], ["02", "₹100 more every week", 137800], ["03", "₹1,000 more every month", 78000], ["04", "₹10 × the date", 57380], ["05", "₹1,000 side hustle", 24000]].map(([n, t, v]) => (
          <div key={n as string} style={{ display: "flex", alignItems: "center", gap: 22, background: "#FFFDF8", border: `5px solid ${INK}`, borderRadius: 18, padding: "18px 24px" }}>
            <div style={{ fontFamily: DISPLAY, fontSize: 52, color: INK }}>{n}</div>
            <div style={{ flex: 1, fontFamily: MONO, fontWeight: 800, fontSize: 32, color: INK }}>{t}</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 52, color: INK }}>{inr(v as number)}</div>
          </div>
        ))}
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 80, lineHeight: 0.86, color: INK }}>paisa<br />plot.</div>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, color: INK }}>@the.paisa.plot</div>
      </div>
    </div>
  </AbsoluteFill>
);

export const PackDaily: React.FC = () => (
  <Shell page="1/5" kicker="365 DAYS · ₹1 MORE A DAY" tag="2027" title="THE ₹1 CHALLENGE" lines={<>Every day, cross out any one number. Save that many rupees.<br />Tight day? Pick ₹1. Salary day? Pick ₹365.</>}>
    <Grid cells={Array.from({ length: 365 }, (_, i) => String(i + 1))} cols={15} h={33} fs={19} hi={364} />
    <Totals label="ALL 365 DONE =" total={66795} />
  </Shell>
);

export const PackWeekly: React.FC = () => (
  <Shell page="2/5" kicker="52 WEEKS · ₹100 MORE EVERY WEEK" tag="2027" title="THE 52-WEEK CHALLENGE" lines={<>Week 1 save ₹100, week 2 ₹200 ... week 52 ₹5,200.<br />Tip: do it in reverse, the big weeks first while the energy is high.</>}>
    <Grid cells={Array.from({ length: 52 }, (_, i) => `WK ${i + 1}\n${inr((i + 1) * 100)}`)} cols={4} h={72} fs={24} hi={51} />
    <Totals label="ALL 52 WEEKS =" total={137800} />
  </Shell>
);

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
export const PackMonthly: React.FC = () => (
  <Shell page="3/5" kicker="12 MONTHS · ₹1,000 MORE EVERY MONTH" tag="2027" title="THE 12-MONTH CHALLENGE" lines={<>January ₹1,000, February ₹2,000 ... December ₹12,000.<br />December is the hard one, so you can also start from ₹12,000 and go down.</>}>
    <Grid cells={MONTHS.map((m, i) => `${m}\n${inr((i + 1) * 1000)}`)} cols={3} h={190} fs={44} hi={11} />
    <Totals label="ALL 12 MONTHS =" total={78000} />
  </Shell>
);

export const PackDate: React.FC = () => (
  <Shell page="4/5" kicker="EVERY DAY · ₹10 × TODAY'S DATE" tag="2027" title="THE DATE CHALLENGE" lines={<>On the 5th save ₹50, on the 20th ₹200, on the 31st ₹310.<br />One chart per month. A 31-day month adds up to ₹4,960.</>}>
    <Grid cells={Array.from({ length: 31 }, (_, i) => `${i + 1}\n${inr((i + 1) * 10)}`)} cols={5} h={128} fs={32} hi={30} />
    <Totals label="FULL YEAR 2027 =" total={57380} />
  </Shell>
);

export const PackHustle: React.FC = () => (
  <Shell page="5/5" kicker="12 MONTHS · ₹1,000 START, ₹2,000 A MONTH" tag="2027" title="THE ₹1,000 SIDE HUSTLE" lines={<>Put ₹1,000 into a small skill (mehndi, tuition, tiffin, reselling), not a bank.<br />Example: ₹2,000 a month. Tick each month you earn. An example, not a guarantee.</>}>
    <Grid cells={MONTHS.map((m, i) => `${m}\n+${inr(2000)}\n= ${inr((i + 1) * 2000)}`)} cols={3} h={190} fs={38} hi={11} />
    <Totals label="DECEMBER TOTAL =" total={24000} />
  </Shell>
);
