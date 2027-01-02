// Every reel the studio and the renderer know about. `npm run new -- <id>` adds a line here.
import type React from "react";
import type { ReelProps } from "../components";
import type { Word } from "../timing";
import { PRESETS } from "../presets";
import * as demo from "./demo/Reel";
import * as r_dm_automation from "./dm-automation/Reel";
import * as r_dm_buttons from "./dm-buttons/Reel";
import * as r_ind_sl_2nd_odi from "./ind-sl-2nd-odi/Reel";
import * as r_ind_sl_odi2_analysis from "./ind-sl-odi2-analysis/Reel";
import * as r_pp_sample from "./pp-sample/Reel";
import * as r_pp_sample2 from "./pp-sample2/Reel";
import * as r_pp_ep01 from "./pp-ep01/Reel";
import * as r_pp_s1p1 from "./pp-s1p1/Reel";
import * as r_pp_s1p2 from "./pp-s1p2/Reel";
import * as r_ind_sl_odi2_preview from "./ind-sl-odi2-preview/Reel";
import * as r_ind_sl_odi2_full from "./ind-sl-odi2-full/Reel";
import * as r_bbl16_m3 from "./bbl16-m3/Reel";
import * as r_bbl16_m3b from "./bbl16-m3b/Reel";
import * as r_ipl27_pathirana from "./ipl27-pathirana/Reel";
import * as r_ipl27_joon from "./ipl27-joon/Reel";
import * as r_ipl27_topbuys from "./ipl27-topbuys/Reel";
import * as r_ind_sl_odi2_verdict from "./ind-sl-odi2-verdict/Reel";
import * as r_ipl27_xi_rcb from "./ipl27-xi-rcb/Reel";
import * as r_pp_s1p3 from "./pp-s1p3/Reel";
import * as r_pp_emi from "./pp-emi/Reel";
import * as r_pp_lock from "./pp-lock/Reel";
import * as r_ipl27_xi_mi from "./ipl27-xi-mi/Reel";
import * as r_ipl27_xi_csk from "./ipl27-xi-csk/Reel";
import * as r_ind_sl_odi3 from "./ind-sl-odi3/Reel";
import * as r_mi_polly from "./mi-polly/Reel";
import * as r_pp_goldsilver from "./pp-goldsilver/Reel";
import * as r_pp_1croremath from "./pp-1croremath/Reel";
import * as r_pp_fdloan from "./pp-fdloan/Reel";
import * as r_pp_network from "./pp-network/Reel";
import * as r_pp_phone15k from "./pp-phone15k/Reel";
import * as r_pp_jan1rules from "./pp-jan1rules/Reel";
import * as r_pp_salaryday from "./pp-salaryday/Reel";
import * as r_pp_pomis from "./pp-pomis/Reel";
import * as r_pp_copper from "./pp-copper/Reel";
import * as r_od_wobble from "./od-wobble-seam/Reel";
import * as r_pp_views from "./pp-views/Reel";
import * as r_ipl27_xi_gt from "./ipl27-xi-gt/Reel";
import * as r_ipl27_xi_dc from "./ipl27-xi-dc/Reel";
import * as r_ipl27_xi_kkr from "./ipl27-xi-kkr/Reel";
import * as r_ipl27_xi_lsg from "./ipl27-xi-lsg/Reel";
import * as r_ipl27_xi_rr from "./ipl27-xi-rr/Reel";
import * as r_ipl27_xi_srh from "./ipl27-xi-srh/Reel";
import * as r_ipl27_xi_pbks from "./ipl27-xi-pbks/Reel";
import * as r_od_vaibhav15 from "./od-vaibhav15/Reel";
import * as r_pp_chai from "./pp-chai/Reel";
import * as r_pp_2027 from "./pp-2027/Reel";
import * as r_pp_52hafte from "./pp-52hafte/Reel";
import * as r_pp_52hafte_v2 from "./pp-52hafte-v2/Reel";
import * as r_pp_intro from "./pp-intro/Reel";
import * as r_sqkit_demo from "./sqkit-demo/Reel";
import * as r_pp_fin_ipo_v2 from "./pp-fin-ipo-v2/Reel";
import * as r_pp_fin_ipo_v3 from "./pp-fin-ipo-v3/Reel";
import * as r_pp_ameer10 from "./pp-ameer10/Reel";
import * as r_pp_20kcrore from "./pp-20kcrore/Reel";
import * as r_pp_25cr_loop from "./pp-25cr-loop/Reel";
import * as r_pp_3aadat from "./pp-3aadat/Reel";
import * as r_pp_3aadat_ref from "./pp-3aadat-ref/Reel";
import * as r_pp_12mahine from "./pp-12mahine/Reel";
import * as r_pp_pmegp from "./pp-pmegp/Reel";
import * as r_pp_smartfacts from "./pp-smartfacts/Reel";
import * as r_pp_bankattack from "./pp-bankattack/Reel";
import * as r_pp_12mahine_v2 from "./pp-12mahine-v2/Reel";
import * as r_pp_tareekh from "./pp-tareekh/Reel";
import * as r_pp_1000hustle from "./pp-1000hustle/Reel";
import * as r_pp_2026_report from "./pp-2026-report/Reel";
import * as r_pp_fin_ipo from "./pp-fin-ipo/Reel";
import * as r_od_bumrah_vs_bhuvi from "./od-bumrah-vs-bhuvi/Reel";
import * as r_od_death_best from "./od-death-best/Reel";
import * as r_od_virat_vs_rohit from "./od-virat-vs-rohit/Reel";
import * as r_od_rcb_mi_alltime from "./od-rcb-mi-alltime/Reel";
import * as r_od_one_per_team from "./od-one-per-team/Reel";
import * as r_od_ind_zim_squad from "./od-ind-zim-squad/Reel";
import * as r_od_zim_opening from "./od-zim-opening/Reel";
import * as r_od_jaiswal_case from "./od-jaiswal-case/Reel";
import * as r_od_no1_tie from "./od-no1-tie/Reel";
import * as r_od_rcb_spin from "./od-rcb-spin/Reel";
import * as r_od_abhishek32 from "./od-abhishek32/Reel";
import * as r_pp_bd01_parleg from "./pp-bd01-parleg/Reel";
import * as r_od_xi_no_indian from "./od-xi-no-indian/Reel";
// <new-reel-imports>

export type ReelEntry = {
  id: string;
  Component: React.FC<ReelProps>;
  durationInFrames: number;
  /** Extra compositions of the same reel with other props, e.g. another avatar style or brand preset. */
  variants?: { suffix: string; props: ReelProps }[];
};

export const REELS: ReelEntry[] = [
  {
    id: "Demo",
    Component: demo.Reel,
    durationInFrames: demo.durationInFrames,
    variants: [
      { suffix: "Illustrated", props: { avatar: "illustrated" } },
      { suffix: "Pixel", props: { avatar: "pixel" } },
      { suffix: "BoldDark", props: { brand: PRESETS.boldDark } },
      { suffix: "SoftPastel", props: { brand: PRESETS.softPastel } },
    ],
  },
  { id: "dm-automation", Component: r_dm_automation.Reel, durationInFrames: r_dm_automation.durationInFrames },
  { id: "dm-buttons", Component: r_dm_buttons.Reel, durationInFrames: r_dm_buttons.durationInFrames },
  { id: "ind-sl-2nd-odi", Component: r_ind_sl_2nd_odi.Reel, durationInFrames: r_ind_sl_2nd_odi.durationInFrames },
  { id: "ind-sl-odi2-analysis", Component: r_ind_sl_odi2_analysis.Reel, durationInFrames: r_ind_sl_odi2_analysis.durationInFrames },
  { id: "pp-sample", Component: r_pp_sample.Reel, durationInFrames: r_pp_sample.durationInFrames },
  { id: "pp-sample2", Component: r_pp_sample2.Reel, durationInFrames: r_pp_sample2.durationInFrames },
  { id: "pp-ep01", Component: r_pp_ep01.Reel, durationInFrames: r_pp_ep01.durationInFrames },
  { id: "pp-s1p1", Component: r_pp_s1p1.Reel, durationInFrames: r_pp_s1p1.durationInFrames },
  { id: "pp-s1p2", Component: r_pp_s1p2.Reel, durationInFrames: r_pp_s1p2.durationInFrames },
  { id: "ind-sl-odi2-preview", Component: r_ind_sl_odi2_preview.Reel, durationInFrames: r_ind_sl_odi2_preview.durationInFrames },
  { id: "ind-sl-odi2-full", Component: r_ind_sl_odi2_full.Reel, durationInFrames: r_ind_sl_odi2_full.durationInFrames },
  { id: "bbl16-m3", Component: r_bbl16_m3.Reel, durationInFrames: r_bbl16_m3.durationInFrames },
  { id: "bbl16-m3b", Component: r_bbl16_m3b.Reel, durationInFrames: r_bbl16_m3b.durationInFrames },
  { id: "ipl27-pathirana", Component: r_ipl27_pathirana.Reel, durationInFrames: r_ipl27_pathirana.durationInFrames },
  { id: "ipl27-joon", Component: r_ipl27_joon.Reel, durationInFrames: r_ipl27_joon.durationInFrames },
  { id: "ipl27-topbuys", Component: r_ipl27_topbuys.Reel, durationInFrames: r_ipl27_topbuys.durationInFrames },
  { id: "ind-sl-odi2-verdict", Component: r_ind_sl_odi2_verdict.Reel, durationInFrames: r_ind_sl_odi2_verdict.durationInFrames },
  { id: "ipl27-xi-rcb", Component: r_ipl27_xi_rcb.Reel, durationInFrames: r_ipl27_xi_rcb.durationInFrames },
  { id: "pp-s1p3", Component: r_pp_s1p3.Reel, durationInFrames: r_pp_s1p3.durationInFrames },
  { id: "pp-emi", Component: r_pp_emi.Reel, durationInFrames: r_pp_emi.durationInFrames },
  { id: "pp-lock", Component: r_pp_lock.Reel, durationInFrames: r_pp_lock.durationInFrames },
  { id: "ipl27-xi-mi", Component: r_ipl27_xi_mi.Reel, durationInFrames: r_ipl27_xi_mi.durationInFrames },
  { id: "ipl27-xi-csk", Component: r_ipl27_xi_csk.Reel, durationInFrames: r_ipl27_xi_csk.durationInFrames },
  { id: "ind-sl-odi3", Component: r_ind_sl_odi3.Reel, durationInFrames: r_ind_sl_odi3.durationInFrames },
  { id: "mi-polly", Component: r_mi_polly.Reel, durationInFrames: r_mi_polly.durationInFrames },
  { id: "pp-goldsilver", Component: r_pp_goldsilver.Reel, durationInFrames: r_pp_goldsilver.durationInFrames },
  { id: "pp-1croremath", Component: r_pp_1croremath.Reel, durationInFrames: r_pp_1croremath.durationInFrames },
  { id: "pp-fdloan", Component: r_pp_fdloan.Reel, durationInFrames: r_pp_fdloan.durationInFrames },
  { id: "pp-network", Component: r_pp_network.Reel, durationInFrames: r_pp_network.durationInFrames },
  { id: "pp-phone15k", Component: r_pp_phone15k.Reel, durationInFrames: r_pp_phone15k.durationInFrames },
  { id: "pp-jan1rules", Component: r_pp_jan1rules.Reel, durationInFrames: r_pp_jan1rules.durationInFrames },
  { id: "pp-salaryday", Component: r_pp_salaryday.Reel, durationInFrames: r_pp_salaryday.durationInFrames },
  { id: "pp-pomis", Component: r_pp_pomis.Reel, durationInFrames: r_pp_pomis.durationInFrames },
  { id: "pp-copper", Component: r_pp_copper.Reel, durationInFrames: r_pp_copper.durationInFrames },
  { id: "od-wobble-seam", Component: r_od_wobble.Reel, durationInFrames: r_od_wobble.durationInFrames },
  { id: "pp-views", Component: r_pp_views.Reel, durationInFrames: r_pp_views.durationInFrames },
  { id: "ipl27-xi-gt", Component: r_ipl27_xi_gt.Reel, durationInFrames: r_ipl27_xi_gt.durationInFrames },
  { id: "ipl27-xi-dc", Component: r_ipl27_xi_dc.Reel, durationInFrames: r_ipl27_xi_dc.durationInFrames },
  { id: "ipl27-xi-kkr", Component: r_ipl27_xi_kkr.Reel, durationInFrames: r_ipl27_xi_kkr.durationInFrames },
  { id: "ipl27-xi-lsg", Component: r_ipl27_xi_lsg.Reel, durationInFrames: r_ipl27_xi_lsg.durationInFrames },
  { id: "ipl27-xi-rr", Component: r_ipl27_xi_rr.Reel, durationInFrames: r_ipl27_xi_rr.durationInFrames },
  { id: "ipl27-xi-srh", Component: r_ipl27_xi_srh.Reel, durationInFrames: r_ipl27_xi_srh.durationInFrames },
  { id: "ipl27-xi-pbks", Component: r_ipl27_xi_pbks.Reel, durationInFrames: r_ipl27_xi_pbks.durationInFrames },
  { id: "od-vaibhav15", Component: r_od_vaibhav15.Reel, durationInFrames: r_od_vaibhav15.durationInFrames },
  { id: "pp-chai", Component: r_pp_chai.Reel, durationInFrames: r_pp_chai.durationInFrames },
  { id: "pp-2027", Component: r_pp_2027.Reel, durationInFrames: r_pp_2027.durationInFrames },
  { id: "pp-52hafte", Component: r_pp_52hafte.Reel, durationInFrames: r_pp_52hafte.durationInFrames },
  { id: "pp-52hafte-v2", Component: r_pp_52hafte_v2.Reel, durationInFrames: r_pp_52hafte_v2.durationInFrames },
  { id: "pp-intro", Component: r_pp_intro.Reel, durationInFrames: r_pp_intro.durationInFrames },
  { id: "sqkit-demo", Component: r_sqkit_demo.Reel, durationInFrames: r_sqkit_demo.durationInFrames },
  { id: "pp-fin-ipo-v2", Component: r_pp_fin_ipo_v2.Reel, durationInFrames: r_pp_fin_ipo_v2.durationInFrames },
  { id: "pp-fin-ipo-v3", Component: r_pp_fin_ipo_v3.Reel, durationInFrames: r_pp_fin_ipo_v3.durationInFrames },
  { id: "pp-ameer10", Component: r_pp_ameer10.Reel, durationInFrames: r_pp_ameer10.durationInFrames },
  { id: "pp-25cr-loop", Component: r_pp_25cr_loop.Reel, durationInFrames: r_pp_25cr_loop.durationInFrames },
  { id: "pp-20kcrore", Component: r_pp_20kcrore.Reel, durationInFrames: r_pp_20kcrore.durationInFrames },
  { id: "pp-3aadat", Component: r_pp_3aadat.Reel, durationInFrames: r_pp_3aadat.durationInFrames },
  { id: "pp-3aadat-ref", Component: r_pp_3aadat_ref.Reel, durationInFrames: r_pp_3aadat_ref.durationInFrames },
  { id: "pp-12mahine-v2", Component: r_pp_12mahine_v2.Reel, durationInFrames: r_pp_12mahine_v2.durationInFrames },
  { id: "pp-tareekh", Component: r_pp_tareekh.Reel, durationInFrames: r_pp_tareekh.durationInFrames },
  { id: "pp-1000hustle", Component: r_pp_1000hustle.Reel, durationInFrames: r_pp_1000hustle.durationInFrames },
  { id: "pp-pmegp", Component: r_pp_pmegp.Reel, durationInFrames: r_pp_pmegp.durationInFrames },
  { id: "pp-bankattack", Component: r_pp_bankattack.Reel as React.FC<ReelProps>, durationInFrames: r_pp_bankattack.durationInFrames },
  { id: "pp-smartfacts", Component: r_pp_smartfacts.Reel as React.FC<ReelProps>, durationInFrames: r_pp_smartfacts.durationInFrames },
  { id: "pp-12mahine", Component: r_pp_12mahine.Reel, durationInFrames: r_pp_12mahine.durationInFrames },
  { id: "pp-2026-report", Component: r_pp_2026_report.Reel, durationInFrames: r_pp_2026_report.durationInFrames },
  { id: "pp-fin-ipo", Component: r_pp_fin_ipo.Reel, durationInFrames: r_pp_fin_ipo.durationInFrames },
  { id: "od-bumrah-vs-bhuvi", Component: r_od_bumrah_vs_bhuvi.Reel, durationInFrames: r_od_bumrah_vs_bhuvi.durationInFrames },
  { id: "od-death-best", Component: r_od_death_best.Reel, durationInFrames: r_od_death_best.durationInFrames },
  { id: "od-virat-vs-rohit", Component: r_od_virat_vs_rohit.Reel, durationInFrames: r_od_virat_vs_rohit.durationInFrames },
  { id: "od-rcb-mi-alltime", Component: r_od_rcb_mi_alltime.Reel, durationInFrames: r_od_rcb_mi_alltime.durationInFrames },
  { id: "od-one-per-team", Component: r_od_one_per_team.Reel, durationInFrames: r_od_one_per_team.durationInFrames },
  { id: "od-ind-zim-squad", Component: r_od_ind_zim_squad.Reel, durationInFrames: r_od_ind_zim_squad.durationInFrames },
  { id: "od-zim-opening", Component: r_od_zim_opening.Reel, durationInFrames: r_od_zim_opening.durationInFrames },
  { id: "od-jaiswal-case", Component: r_od_jaiswal_case.Reel, durationInFrames: r_od_jaiswal_case.durationInFrames },
  { id: "od-xi-no-indian", Component: r_od_xi_no_indian.Reel, durationInFrames: r_od_xi_no_indian.durationInFrames },
  { id: "od-no1-tie", Component: r_od_no1_tie.Reel, durationInFrames: r_od_no1_tie.durationInFrames },
  { id: "od-rcb-spin", Component: r_od_rcb_spin.Reel, durationInFrames: r_od_rcb_spin.durationInFrames },
  { id: "od-abhishek32", Component: r_od_abhishek32.Reel, durationInFrames: r_od_abhishek32.durationInFrames },
  { id: "pp-bd01-parleg", Component: r_pp_bd01_parleg.Reel, durationInFrames: r_pp_bd01_parleg.durationInFrames },
  // <new-reel-entries>
];

export type { Word };
