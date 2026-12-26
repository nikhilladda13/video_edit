// Paisa Plot daily stories, 26 Dec 2026 (Saturday: market closed, so no market story; one line in the roundup).
// Big: "Bank of India temporarily suspends digital banking services amid suspected cyber breach" (Moneycontrol, 24 Dec 2026).
// Trending: "Groww crosses 5 crore demat accounts, capturing over 20% of India's market" (Moneycontrol, 23 Dec 2026).
// Roundup: Sensex/Nifty weekly loss (26 Dec), forex reserves (25 Dec, RBI), One Pensioner One Portal (25 Dec),
// FD rates (24 Dec), Straive IPO (Moneycontrol IPO page), credit growth vs deposits (RBI, Moneycontrol banks page).
import React from "react";
import { b, Headlines, Story, type S } from "./StoriesMC";

const BIG: S = { field: "BIG NEWS", img: "news/mc26/boi.jpg", pos: "50% 40%", tag: "BANKING · 24 DEC 2026", h1: "Bank of India", h2: "online banking paused",
  pts: [<>Suspected {b("cyber breach")}: some customers' login details may be compromised.</>,
    <>{b("Fund transfer")} and adding a {b("new beneficiary")} stopped on net and mobile banking.</>,
    <>{b("QR payments")} also paused. The Omni Neo app shows {b("balance only")}.</>,
    <>No date yet for restart. Bank says {b("no material impact")} on its business.</>],
  by: "Bank of India", by2: "Statement by the bank", src: "source: Moneycontrol, 24 Dec 2026" };

const TREND: S = { field: "TRENDING", img: "news/mc26/groww.jpg", pos: "50% 45%", tag: "INVESTING · 23 DEC 2026", h1: "Groww crosses", h2: "5 crore demat accounts",
  pts: [<>Over {b("20%")} of India's demat accounts are now on Groww.</>,
    <>It opened {b("27%")} of all new demat accounts in {b("2026")}.</>,
    <>{b("1.38 crore")} active NSE clients, close to {b("30%")} of the total.</>,
    <>New: {b("daily and weekly SIPs")} for gig workers and freelancers.</>],
  by: "Harsh Jain, co-founder & COO, Groww", by2: "Company statement", src: "source: Moneycontrol, 23 Dec 2026" };

const HEAD: [string, React.ReactNode][] = [
  ["MARKET", <>{b("Closed today")}. This week Sensex fell {b("1.76%")}, Nifty ended at {b("25,280")}</>],
  ["PENSION", <>Govt launches {b("One Pensioner, One Portal")}: all pension services at one place</>],
  ["FD", <>Small finance banks pay up to {b("8.25%")}; govt banks up to {b("7.1%")}</>],
  ["RBI", <>India's forex reserves rise to {b("$700.87 billion")}</>],
  ["BANKS", <>Loans growing over {b("20%")}, deposits lag: bank cash turns {b("deficit")}</>],
  ["IPO", <>EQT-backed {b("Straive")} files for a {b("₹3,000 Cr")} IPO</>],
];

export const StoryDay26Big: React.FC = () => <Story s={BIG} />;
export const StoryDay26Trend: React.FC = () => <Story s={TREND} />;
export const StoryDay26Headlines: React.FC = () => <Headlines date="26 DEC 2026" items={HEAD} src="source: Moneycontrol, 23–26 Dec 2026" />;
