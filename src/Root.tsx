import { BD01TestFx, FX_FRAMES } from "./reels/pp-bd01-parleg/TestFx";
import { BD01Hook, BD01Number, BD01End } from "./reels/pp-bd01-parleg/Frames";
import { Chart2027DM } from "./paisaplot/Chart2027";
import { OptQuiz, OptFile, OptFlash, OPT_FRAMES } from "./reels/pp-smartfacts/Options";
import { OptGenZ, GENZ_FRAMES } from "./reels/pp-smartfacts/GenZ";
import { DepthReel } from "./templates/depth/DepthReel";
import { EditorialDemo, EDITORIAL_FRAMES } from "./templates/depth/EditorialDemo";
import { HookDemo, HOOK_FRAMES } from "./templates/depth/HookDemo";
import { BankDemo, BANK_DEMO_FRAMES } from "./templates/bank/BankDemo";
import { JawTest, JAW_FRAMES } from "./templates/bank/JawTest";
import { DemoGlass, DemoCase, DEMO2_FRAMES } from "./templates/p15demo/Demos2";
import { DemoKeynote, DemoDashboard, DemoIso, DEMO_FRAMES } from "./templates/p15demo/Demos";
import { LookNews, LookHud, LookFile, LOOK_FRAMES } from "./templates/bank/HookLooks";
import { PackStyle, PACK_FRAMES, STYLE_COUNT } from "./templates/bank/StylePack";
import { PackStyle2, PACK2_FRAMES, STYLE2_COUNT } from "./templates/bank/StylePack2";
import { CharShowcase, CHAR_FRAMES } from "./templates/char/Presenter";
import { sampleProps, sampleOddsProps, SAMPLE_FRAMES } from "./templates/depth/sample";
import { PackCover, PackDaily, PackWeekly, PackMonthly, PackDate, PackHustle } from "./paisaplot/SavingsPack";
import { CoverOdWobble } from "./reels/od-wobble-seam/Cover";
import { CoverOdXiNoIndian } from "./reels/od-xi-no-indian/Cover";
import { SFForest, SFMidnight, SFPaper } from "./paisaplot/StyleFrames";
import { CoverS1P1 } from "./paisaplot/Cover";
import { NandiMood, NandiNet, NandiWhy, NANDI_MOOD_FRAMES, NANDI_NET_FRAMES, NANDI_WHY_FRAMES } from "./nandi/Nandi";
import { CoverBbl16M3 } from "./reels/bbl16-m3/Cover";
import { CoverIpl27XiRcb } from "./reels/ipl27-xi-rcb/Cover";
import { CoverIpl27XiMi } from "./reels/ipl27-xi-mi/Cover";
import { CoverOdNo1Tie } from "./reels/od-no1-tie/Cover";
import { CoverIpl27XiCsk } from "./reels/ipl27-xi-csk/Cover";
import { CoverIpl27XiGt } from "./reels/ipl27-xi-gt/Cover";
import { CoverIpl27XiDc } from "./reels/ipl27-xi-dc/Reel";
import { CoverIpl27XiKkr } from "./reels/ipl27-xi-kkr/Reel";
import { CoverIpl27XiLsg } from "./reels/ipl27-xi-lsg/Reel";
import { CoverIpl27XiRr } from "./reels/ipl27-xi-rr/Reel";
import { CoverIpl27XiSrh } from "./reels/ipl27-xi-srh/Reel";
import { CoverIpl27XiPbks } from "./reels/ipl27-xi-pbks/Reel";
import { CoverOdBumrahVsBhuvi } from "./reels/od-bumrah-vs-bhuvi/Cover";
import { CoverOdDeathBest } from "./reels/od-death-best/Cover";
import { CoverOdAbhishek32 } from "./reels/od-abhishek32/Cover";
import { CoverVaibhav15 } from "./reels/od-vaibhav15/Cover";
import { CoverIndSlOdi3 } from "./reels/ind-sl-odi3/Cover";
import { CoverMiPolly } from "./reels/mi-polly/Cover";
import { CoverMiPollyWorld } from "./reels/mi-polly/CoverWorld";
import { CoverIpl27Pathirana } from "./reels/ipl27-pathirana/Cover";
import { SquadPost } from "./reels/ipl27-squads/Squad";
import { SquadPostV2 } from "./reels/ipl27-squads/SquadV2";
import { RefBranded } from "./reels/ipl27-squads/RefBranded";
import { Samples52 } from "./reels/pp-52hafte/Samples";
import { StoryEps1, StoryEps2, StoryEps3, StoryEps4, StoryEps5, StoryEpsOne, StoryEpsPlain, StoryEpsEn } from "./paisaplot/StoriesEPS";
import { StoryUpiSms } from "./paisaplot/StorySms";
import { StoryMC, StoryMCCover, StoryMCAsk, StoryDayMarkets, StoryDayBig, StoryDayTrend, StoryDayHeadlines, StoryBig0101, StoryTrend0101, StoryHeadlines0101, StoryBig0201, StoryTrend0201, StoryHeadlines0201 } from "./paisaplot/StoriesMC";
import { StoryMarketWrap, StoryMarket0101 } from "./paisaplot/StoryMarket";
import { StoryBreakingFraud } from "./paisaplot/StoryBreaking";
import { StoryRules1, StoryRules2, StoryRules3, StoryRules4, StoryRules5, StoryRules6, StoryRules7, StoryRules8 } from "./paisaplot/StoriesRules";
import { StoryNews1, StoryNews2, StoryNews3, StoryNews4, StoryNews5, StoryNews6 } from "./paisaplot/StoriesNews";
import { CarouselJan1, CAR_SLIDES } from "./paisaplot/CarouselJan1";
import { CoverCopperLime, CoverBd01Lime, CoverNetworkLime, CoverPhone15kLime, CoverJan1RulesLime, CoverSalaryDayLime, CoverPomisLime, CoverIpoTrapLime, CoverIpoTrapV3, CoverAmeer10, Cover20kCrore, StoryTelegramFollow, StoryThanks1M, StoryThanksShot, YtPostTelegram, StoryTgYtFollow, StoryYoutubeFollow, HighlightLinksCover, HighlightCover, StoryFacebookFollow, StoryTelegramPdfs, Cover3Aadat, Cover3AadatRef, CoverHafte52Rahul, CoverFdLoanLime, Cover2026ReportLime, Cover2027Lime, Cover52HafteLime, Cover12MahineLime, CoverTareekhLime, CoverPmegpLime, CoverHustleLime, CoverFinIpoLime, CoverChaiLime, CoverCroreLime, CoverViewsLime, CoverEmiLime, CoverGoldSilverLime, CoverLockLime, CoverS1P1Lime, CoverS1P2Lime, CoverS1P3Lime, CoverSmartLime, CoverBankLime } from "./paisaplot/PageKit";
import { StoryDay26Big, StoryDay26Trend, StoryDay26Headlines } from "./paisaplot/StoriesMC26";
import React from "react";
import { Composition, Folder } from "remotion";
import { FPS, HEIGHT, WIDTH } from "./layout";
import { PlaceholderSheet } from "./dev/PlaceholderSheet";
import { StylePreview, STYLE_PREVIEW_FRAMES } from "./dev/StylePreview";
import { REELS } from "./reels/registry";
import { LOGO_CONCEPTS } from "./paisaplot/Logos";
import { LOGO_PRO } from "./paisaplot/LogoPro";
import { FrameDeco, FrameKeynote, FrameRef } from "./reels/pp-ameer10/StyleFrames";
import { LOGO_TYPE } from "./paisaplot/LogoType";
import { HIGHLIGHT_KINDS, Highlight, IntroPost, Logo, LogoBadge, LogoDark, LogoMark } from "./paisaplot/PageKit";

export const Root: React.FC = () => (
  <>
    {REELS.map((r) => (
      <React.Fragment key={r.id}>
        <Composition id={r.id} component={r.Component} width={WIDTH} height={HEIGHT} fps={FPS} durationInFrames={r.durationInFrames} defaultProps={{}} />
        {r.variants?.length ? (
          <Folder name={`${r.id}-variants`}>
            {r.variants.map((v) => (
              <Composition
                key={v.suffix}
                id={`${r.id}-${v.suffix}`}
                component={r.Component}
                width={WIDTH}
                height={HEIGHT}
                fps={FPS}
                durationInFrames={r.durationInFrames}
                defaultProps={v.props}
              />
            ))}
          </Folder>
        ) : null}
      </React.Fragment>
    ))}
    <Folder name="PaisaPlot-Page">
      <Composition id="pp-logo" component={Logo} width={1080} height={1080} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="pp-logo-mark" component={LogoMark} width={1080} height={1080} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="pp-profile" component={LogoBadge} width={1080} height={1080} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="pp-logo-dark" component={LogoDark} width={1080} height={1080} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="pp-intro-post" component={IntroPost} width={1080} height={1350} fps={1} durationInFrames={1} defaultProps={{}} />
      {HIGHLIGHT_KINDS.map((k) => (
        <Composition key={k} id={`pp-highlight-${k}`} component={Highlight} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{ kind: k }} />
      ))}
    </Folder>
    <Folder name="PaisaPlot-Logos">
      {LOGO_CONCEPTS.map(([id, C]) => (
        <Composition key={id} id={`ppl-${id}`} component={C} width={1080} height={1080} fps={1} durationInFrames={1} defaultProps={{}} />
      ))}
    </Folder>
    <Folder name="PaisaPlot-LogoV2">
      {LOGO_PRO.map(([id, C]) => (
        <Composition key={id} id={`ppv2-${id}`} component={C} width={1080} height={1080} fps={1} durationInFrames={1} defaultProps={{}} />
      ))}
    </Folder>
    <Folder name="PaisaPlot-LogoV3">
      {LOGO_TYPE.map(([id, C]) => (
        <Composition key={id} id={`ppv3-${id}`} component={C} width={1080} height={1080} fps={1} durationInFrames={1} defaultProps={{}} />
      ))}
    </Folder>
    <Folder name="PaisaPlot-StyleFrames">
      <Composition id="ppsf-a-midnight" component={SFMidnight} width={1080} height={1920} fps={30} durationInFrames={1} />
      <Composition id="ppsf-b-paper" component={SFPaper} width={1080} height={1920} fps={30} durationInFrames={1} />
      <Composition id="ppsf-c-forest" component={SFForest} width={1080} height={1920} fps={30} durationInFrames={1} />
    </Folder>
    <Folder name="Travel">
      <Composition id="nandi-mood" component={NandiMood} width={1080} height={1920} fps={30} durationInFrames={NANDI_MOOD_FRAMES} />
      <Composition id="nandi-why" component={NandiWhy} width={1080} height={1920} fps={30} durationInFrames={NANDI_WHY_FRAMES} />
      <Composition id="nandi-net" component={NandiNet} width={1080} height={1920} fps={30} durationInFrames={NANDI_NET_FRAMES} />
    </Folder>
    <Folder name="OD-Squads27">
      {["dc", "lsg", "pbks", "gt", "srh", "rr", "rcb", "kkr", "csk", "mi"].map((t) => (
        <Composition key={t} id={`sq27-${t}`} component={SquadPost} width={1080} height={1350} fps={1} durationInFrames={1} defaultProps={{ team: t }} />
      ))}
      {["dc", "lsg", "pbks", "gt", "srh", "rr", "rcb", "kkr", "csk", "mi"].map((t) => (
        <Composition key={`r${t}`} id={`sq27ref-${t}`} component={RefBranded} width={1080} height={1350} fps={1} durationInFrames={1} defaultProps={{ team: t }} />
      ))}
      {["dc", "lsg", "pbks", "gt", "srh", "rr", "rcb", "kkr", "csk", "mi"].map((t) => (
        <Composition key={t} id={`sq27v2-${t}`} component={SquadPostV2} width={1080} height={1350} fps={1} durationInFrames={1} defaultProps={{ team: t }} />
      ))}
    </Folder>
    <Folder name="OD-Covers">
      <Composition id="odc-ipl27-pathirana" component={CoverIpl27Pathirana} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-ipl27-xi-rcb" component={CoverIpl27XiRcb} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-od-xi-no-indian" component={CoverOdXiNoIndian} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-od-no1-tie" component={CoverOdNo1Tie} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-ipl27-xi-mi" component={CoverIpl27XiMi} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="bd01-fx" component={BD01TestFx} width={1080} height={1920} fps={30} durationInFrames={FX_FRAMES} defaultProps={{}} />
      <Composition id="bd01-f1" component={BD01Hook} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="bd01-f2" component={BD01Number} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="bd01-f3" component={BD01End} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-ipl27-xi-csk" component={CoverIpl27XiCsk} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-od-vaibhav15" component={CoverVaibhav15} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-ipl27-xi-gt" component={CoverIpl27XiGt} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-ipl27-xi-dc" component={CoverIpl27XiDc} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-ipl27-xi-kkr" component={CoverIpl27XiKkr} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-ipl27-xi-lsg" component={CoverIpl27XiLsg} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-ipl27-xi-rr" component={CoverIpl27XiRr} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-ipl27-xi-srh" component={CoverIpl27XiSrh} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-ipl27-xi-pbks" component={CoverIpl27XiPbks} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-od-abhishek32" component={CoverOdAbhishek32} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-od-bumrah-vs-bhuvi" component={CoverOdBumrahVsBhuvi} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-od-death-best" component={CoverOdDeathBest} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-mi-polly-world" component={CoverMiPollyWorld} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-mi-polly" component={CoverMiPolly} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-ind-sl-odi3" component={CoverIndSlOdi3} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-bbl16-m3" component={CoverBbl16M3} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
    </Folder>
    <Folder name="PaisaPlot-Covers">
      <Composition id="cover-pp-1croremath" component={CoverCroreLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-views" component={CoverViewsLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="samples-pp-52hafte" component={Samples52} width={1080} height={1920} fps={30} durationInFrames={30} defaultProps={{ v: "A" as "A" | "B" | "C" | "D" }} />
      <Composition id="story-eps-en" component={StoryEpsEn} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-upi-sms" component={StoryUpiSms} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-day-1" component={StoryDayMarkets} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-day-2" component={StoryDayBig} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-day-3" component={StoryDayTrend} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-d26-1" component={StoryDay26Big} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-d26-2" component={StoryDay26Trend} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-d26-3" component={StoryDay26Headlines} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-day-4" component={StoryDayHeadlines} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-mc25-00" component={StoryMCCover} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-mc25-99" component={StoryMCAsk} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      {Array.from({ length: 12 }, (_, i) => i).map((i) => <Composition key={i} id={`story-mc25-${String(i + 1).padStart(2, "0")}`} component={StoryMC} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{ i }} />)}
      <Composition id="story-eps-plain" component={StoryEpsPlain} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-eps-one" component={StoryEpsOne} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-eps-1" component={StoryEps1} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-eps-2" component={StoryEps2} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-eps-3" component={StoryEps3} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-eps-4" component={StoryEps4} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-eps-5" component={StoryEps5} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-0101-1" component={StoryMarket0101} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-0101-2" component={StoryBig0101} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-0101-3" component={StoryTrend0101} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-0101-4" component={StoryHeadlines0101} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-0201-1" component={StoryBig0201} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-0201-2" component={StoryTrend0201} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-0201-3" component={StoryHeadlines0201} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-market" component={StoryMarketWrap} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-breaking-fraud" component={StoryBreakingFraud} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-rules-1" component={StoryRules1} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-rules-2" component={StoryRules2} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-rules-3" component={StoryRules3} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-rules-4" component={StoryRules4} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-rules-5" component={StoryRules5} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-rules-6" component={StoryRules6} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-rules-7" component={StoryRules7} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-rules-8" component={StoryRules8} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-news-1" component={StoryNews1} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-news-2" component={StoryNews2} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-news-3" component={StoryNews3} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-news-4" component={StoryNews4} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-news-5" component={StoryNews5} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-news-6" component={StoryNews6} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="char-presenter" component={CharShowcase} width={1080} height={1920} fps={30} durationInFrames={CHAR_FRAMES} defaultProps={{}} />
      {Array.from({ length: STYLE_COUNT }, (_, i) => <Composition key={i} id={`style-${String(i + 1).padStart(2, "0")}`} component={PackStyle} width={1080} height={1920} fps={30} durationInFrames={PACK_FRAMES} defaultProps={{ n: i }} />)}
      {Array.from({ length: STYLE2_COUNT }, (_, i) => <Composition key={"b" + i} id={`style-${i + 16}`} component={PackStyle2} width={1080} height={1920} fps={30} durationInFrames={PACK2_FRAMES} defaultProps={{ n: i }} />)}
      <Composition id="demo15-d-glass" component={DemoGlass} width={1080} height={1920} fps={30} durationInFrames={DEMO2_FRAMES} defaultProps={{}} />
      <Composition id="demo15-e-case" component={DemoCase} width={1080} height={1920} fps={30} durationInFrames={DEMO2_FRAMES} defaultProps={{}} />
      <Composition id="demo15-a-keynote" component={DemoKeynote} width={1080} height={1920} fps={30} durationInFrames={DEMO_FRAMES} defaultProps={{}} />
      <Composition id="demo15-b-dashboard" component={DemoDashboard} width={1080} height={1920} fps={30} durationInFrames={DEMO_FRAMES} defaultProps={{}} />
      <Composition id="demo15-c-iso" component={DemoIso} width={1080} height={1920} fps={30} durationInFrames={DEMO_FRAMES} defaultProps={{}} />
      <Composition id="look-a-news" component={LookNews} width={1080} height={1920} fps={30} durationInFrames={LOOK_FRAMES} defaultProps={{}} />
      <Composition id="look-b-hud" component={LookHud} width={1080} height={1920} fps={30} durationInFrames={LOOK_FRAMES} defaultProps={{}} />
      <Composition id="look-c-file" component={LookFile} width={1080} height={1920} fps={30} durationInFrames={LOOK_FRAMES} defaultProps={{}} />
      <Composition id="jaw-test" component={JawTest} width={1080} height={1920} fps={30} durationInFrames={JAW_FRAMES} defaultProps={{}} />
      <Composition id="tpl-bank-demo-3d" component={BankDemo} width={1080} height={1920} fps={30} durationInFrames={BANK_DEMO_FRAMES} defaultProps={{ real: true }} />
      <Composition id="tpl-bank-demo" component={BankDemo} width={1080} height={1920} fps={30} durationInFrames={BANK_DEMO_FRAMES} defaultProps={{}} />
      <Composition id="tpl-hook-demo" component={HookDemo} width={1080} height={1920} fps={30} durationInFrames={HOOK_FRAMES} defaultProps={{}} />
      <Composition id="tpl-editorial-demo" component={EditorialDemo} width={1080} height={1920} fps={30} durationInFrames={EDITORIAL_FRAMES} defaultProps={{}} />
      <Composition id="tpl-depth-sample" component={DepthReel} width={1080} height={1920} fps={30} durationInFrames={SAMPLE_FRAMES} defaultProps={sampleProps} />
      <Composition id="tpl-depth-odds" component={DepthReel} width={1080} height={1920} fps={30} durationInFrames={SAMPLE_FRAMES} defaultProps={sampleOddsProps} />
      <Composition id="opt-smart-genz" component={OptGenZ} width={1080} height={1920} fps={30} durationInFrames={GENZ_FRAMES} defaultProps={{}} />
      <Composition id="opt-smart-a" component={OptQuiz} width={1080} height={1920} fps={30} durationInFrames={OPT_FRAMES} defaultProps={{}} />
      <Composition id="opt-smart-b" component={OptFile} width={1080} height={1920} fps={30} durationInFrames={OPT_FRAMES} defaultProps={{}} />
      <Composition id="opt-smart-c" component={OptFlash} width={1080} height={1920} fps={30} durationInFrames={OPT_FRAMES} defaultProps={{}} />
      <Composition id="dm-pp-2027-chart" component={Chart2027DM} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="dm-pack-0" component={PackCover} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="dm-pack-1" component={PackDaily} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="dm-pack-2" component={PackWeekly} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="dm-pack-3" component={PackMonthly} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="dm-pack-4" component={PackDate} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="dm-pack-5" component={PackHustle} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-copper" component={CoverCopperLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="odc-od-wobble-seam" component={CoverOdWobble} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-network" component={CoverNetworkLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="car-jan1" component={CarouselJan1} width={1080} height={1350} fps={1} durationInFrames={CAR_SLIDES} defaultProps={{}} />
      <Composition id="cover-pp-52hafte-v2" component={CoverHafte52Rahul} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-fin-ipo-v2" component={CoverIpoTrapLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="sf-deco" component={FrameDeco} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="sf-keynote" component={FrameKeynote} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="sf-ref" component={FrameRef} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-3aadat-ref" component={Cover3AadatRef} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-3aadat" component={Cover3Aadat} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="hl-pp-start" component={HighlightCover} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{ emoji: "waving-hand" }} />
      <Composition id="hl-pp-news" component={HighlightCover} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{ emoji: "newspaper" }} />
      <Composition id="hl-pp-market" component={HighlightCover} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{ emoji: "chart-increasing" }} />
      <Composition id="hl-pp-pdf" component={HighlightCover} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{ emoji: "page-facing-up" }} />
      <Composition id="hl-pp-savings" component={HighlightCover} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{ emoji: "money-bag" }} />
      <Composition id="hl-pp-milestones" component={HighlightCover} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{ emoji: "trophy" }} />
      <Composition id="story-pp-tg-pdfs" component={StoryTelegramPdfs} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="hl-pp-links" component={HighlightLinksCover} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-pp-facebook" component={StoryFacebookFollow} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-pp-youtube" component={StoryYoutubeFollow} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-pp-tg-yt" component={StoryTgYtFollow} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="yt-pp-telegram" component={YtPostTelegram} width={1080} height={1080} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-pp-thanks-1m" component={StoryThanks1M} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-pp-thanks-shot" component={StoryThanksShot} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="story-pp-telegram" component={StoryTelegramFollow} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-20kcrore" component={Cover20kCrore} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-ameer10" component={CoverAmeer10} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-fin-ipo-v3" component={CoverIpoTrapV3} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-pomis" component={CoverPomisLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-salaryday" component={CoverSalaryDayLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-jan1rules" component={CoverJan1RulesLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-phone15k" component={CoverPhone15kLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-fdloan" component={CoverFdLoanLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-2026-report" component={Cover2026ReportLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-pmegp" component={CoverPmegpLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-1000hustle" component={CoverHustleLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-12mahine" component={Cover12MahineLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-tareekh" component={CoverTareekhLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-52hafte" component={Cover52HafteLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-fin-ipo" component={CoverFinIpoLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-2027" component={Cover2027Lime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-chai" component={CoverChaiLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-lock" component={CoverLockLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-bankattack" component={CoverBankLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-smartfacts" component={CoverSmartLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-bd01-parleg" component={CoverBd01Lime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-emi" component={CoverEmiLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-goldsilver" component={CoverGoldSilverLime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-s1p3-lime" component={CoverS1P3Lime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-s1p2-lime" component={CoverS1P2Lime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-s1p1-lime" component={CoverS1P1Lime} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
      <Composition id="cover-pp-s1p1" component={CoverS1P1} width={1080} height={1920} fps={1} durationInFrames={1} defaultProps={{}} />
    </Folder>
    <Folder name="Dev">
      <Composition id="StylePreview" component={StylePreview} width={WIDTH} height={HEIGHT} fps={FPS} durationInFrames={STYLE_PREVIEW_FRAMES} defaultProps={{}} />
      <Composition id="PlaceholderSheet-Illustrated" component={PlaceholderSheet} width={2000} height={1600} fps={1} durationInFrames={1} defaultProps={{ look: "illustrated" as const }} />
      <Composition id="PlaceholderSheet-Pixel" component={PlaceholderSheet} width={2000} height={1600} fps={1} durationInFrames={1} defaultProps={{ look: "pixel" as const }} />
    </Folder>
  </>
);
