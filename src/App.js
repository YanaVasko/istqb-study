import { Fragment, useState, useEffect, useRef, useMemo, createContext, useContext } from "react";
import { COURSES } from "./courses";
import { AIProvider, useAI, useChats, topicAbout, questionAbout, aiCanRun, copyText } from "./ai";
import { useInstall } from "./install";
import { canListen, useListening, listenTo, pauseListening, resumeListening, stopListening } from "./listen";
import { THEME, Scene, Shapes } from "./theme";
import { useAccount, hasAccounts, messageFor } from "./account";
import { EMPTY, display, press } from "./calc";
import { stemLines } from "./stem.mjs";
import { Calendar, formatDay } from "./calendar";

const FIGURES = "./figures/";
const CourseContext = createContext(COURSES[0]);
const useCourse = () => useContext(CourseContext);
/* Progress is shown only to people who are signed in. Without an account it is still kept in the browser, and signing in adds it to the account */
const ProgressContext = createContext(false);
const useShowsProgress = () => useContext(ProgressContext);

/* ═════════════ Design system ═════════════ */
const CSS = `
:root{
  --bg:#EAF3FA; --card:#FFFFFF; --card2:#E1E8EF; --ink:#10223A; --ink2:#43546A; --ink3:#586879; --line:#4FB3E8; --lift:0 1px 2px rgba(16,34,58,.05),0 6px 20px rgba(16,34,58,.07); --sep:rgba(16,34,58,.13);
  --band:#4FB3E8; --band-ink:#10223A; --band-soft:rgba(255,255,255,.42); --panel:#10223A; --btn:#10223A; --btn-ink:#FFFFFF;
  --brand:#0A609C; --brand-ink:#FFFFFF; --brand-soft:#D9EEFA; --accent:#FF7A1A;
  --ok:#17794A; --ok-soft:#DDF3E6; --bad:#C62A1E; --bad-soft:#FCE4E1; --warn:#9A5200; --warn-soft:#FFEBD6;
  --c1:#0A609C; --c1s:#D9EEFA; --c2:#0B736A; --c2s:#D5F0EC; --c3:#B5440A; --c3s:#FFE4D3; --c4:#6B46B8; --c4s:#EAE2FA; --c5:#A3285F; --c5s:#FBE0EC; --c6:#5B6410; --c6s:#EDF0CF; --c7:#3D4F9A; --c7s:#E2E7F9; --c8:#7A5200; --c8s:#FFEFC2;
  --tab:#FFFFFF; --font:"Lexend",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; --disp:"Lexend",-apple-system,"Segoe UI",sans-serif;
  color-scheme:light;
}
:root[data-theme=dark]{
  --bg:#0B1726; --card:#132438; --card2:#1F344C; --ink:#F1F6FA; --ink2:#B4C3D2; --ink3:#8DA0B4; --line:#2C6E99; --lift:none; --sep:rgba(180,205,230,.17);
  --band:#12547F; --band-ink:#FFFFFF; --band-soft:rgba(255,255,255,.2); --panel:#1A3857; --btn:#4FB3E8; --btn-ink:#0B1726;
  --brand:#6CC4F2; --brand-ink:#0B1726; --brand-soft:#17405F; --accent:#FF8F3D;
  --ok:#4CCB87; --ok-soft:#143B2A; --bad:#FF8376; --bad-soft:#45211F; --warn:#FFB35C; --warn-soft:#432F19;
  --c1:#6CC4F2; --c1s:#17405F; --c2:#4FCFC0; --c2s:#12403D; --c3:#FF9C66; --c3s:#472A1B; --c4:#B9A2F5; --c4s:#33275A; --c5:#F58FBB; --c5s:#4A2036; --c6:#C5D05A; --c6s:#363B14; --c7:#A3B4F7; --c7s:#26315F; --c8:#FFD768; --c8s:#4A3D1E;
  --tab:#0B1726; color-scheme:dark;
}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html{background:var(--bg)}
@keyframes rise{from{opacity:0;transform:translateY(26px)}}
body{font-family:var(--font);color:var(--ink);font-size:16px;line-height:1.45;-webkit-font-smoothing:antialiased}
button,input,textarea{font-family:inherit;font-size:inherit;color:inherit}
button{cursor:pointer;border:0;background:none}
button:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid var(--brand);outline-offset:2px}
.press{transition:transform .12s ease,opacity .12s ease}.press:active{transform:scale(.98);opacity:.85}
/* --w: one-column width. The shell (tabs) gets wider on a computer, where the tab bar moves to the top. */
:root{--w:520px}
.shell{max-width:var(--w);margin:0 auto;min-height:100vh}
.shell-main{padding-bottom:calc(96px + env(safe-area-inset-bottom))}
.tabbar{position:fixed;bottom:0;left:0;right:0;z-index:30;background:var(--tab);border-top:1px solid var(--sep);padding-bottom:env(safe-area-inset-bottom)}
.tabbar-in{max-width:var(--w);margin:0 auto;display:flex}
.tabbar button{flex:1;min-height:62px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:12px;font-weight:600;color:var(--ink2)}
.tabbar button i{display:flex;padding:3px 15px;border-radius:16px;transition:background .2s}
.tabbar button[aria-current]{color:var(--ink)}.tabbar button[aria-current] i{background:var(--band);color:var(--band-ink)}
.app-name{display:none}
/* The colour band reaches both window edges, whatever the width of its column */
.band{background:var(--band);color:var(--band-ink);box-shadow:0 0 0 100vmax var(--band);clip-path:inset(0 -100vmax);padding:calc(14px + env(safe-area-inset-top)) 16px 14px;margin-bottom:8px;position:relative}
.band>*{position:relative}
.band h1{font:700 26px/1.15 var(--disp);letter-spacing:-.015em}
.band-row{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:2px 14px}
.band .kick{font-size:14px;font-weight:550}
@media (max-width:359px){.band h1{font-size:22px}}
@media (max-width:429px){.tabbar button{min-width:0;font-size:11.5px}.tabbar button i{padding:3px 11px}}
.formula{background:var(--card);border-radius:20px;padding:18px;margin-bottom:12px;scroll-margin-top:calc(var(--head,var(--top,0px)) + 12px)}
.formula h3{font:700 18px/1.25 var(--disp)}
.formula .rule{display:grid;gap:12px;background:var(--brand-soft);border-radius:14px;padding:14px 16px;margin:12px 0;font-size:16px;font-weight:600;line-height:1.35}
.formula .rule>div{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px}
.formula .frac{display:inline-flex;flex-direction:column;text-align:center;min-width:0}.formula .frac span{padding:3px 6px}.formula .frac span+span{border-top:2px solid currentColor}
.formula dl{margin:0 0 12px;display:grid;gap:4px;font-size:15px}.formula dl div{display:flex;gap:8px}.formula dt{font-weight:700;flex:none;max-width:45%}.formula dd{margin:0;color:var(--ink2)}
.formula h4{font-size:14px;font-weight:700;color:var(--brand);margin-bottom:4px}
.formula .example{font-size:15px;line-height:1.5}.formula .example ol{list-style:none;margin:8px 0;padding:0 0 0 12px;border-left:3px solid var(--sep);font-variant-numeric:tabular-nums}.formula .example li{padding:2px 0}
.formula .tip{font-size:14px;line-height:1.45;color:var(--ink2);margin-top:10px}
.home{max-width:var(--w);margin:0 auto;min-height:100vh;padding-bottom:calc(32px + env(safe-area-inset-bottom))}
.home .cards{display:grid;gap:12px;padding:16px}
.home .cards button{animation:rise .6s cubic-bezier(.2,.8,.2,1) backwards;display:flex;text-align:left;background:var(--card);border-radius:22px;overflow:hidden;box-shadow:var(--lift);transition:transform .18s ease,box-shadow .18s ease}
.home .cover{flex:none;width:104px;align-self:stretch;background:var(--band);color:var(--band-ink);position:relative;overflow:hidden}.home .cover svg{position:absolute;inset:0;width:100%;height:100%}
.home .about{flex:1;min-width:0;padding:16px;display:flex;flex-direction:column}
.home header{padding:calc(28px + env(safe-area-inset-top)) 16px 4px}
.home header h1{font:700 32px/1.1 var(--disp);letter-spacing:-.02em}
@media (hover:hover){.home .cards button:hover{transform:translateY(-3px);box-shadow:0 2px 4px rgba(16,34,58,.06),0 14px 32px rgba(16,34,58,.14)}}
.corner{position:absolute;z-index:5;top:calc(14px + env(safe-area-inset-top));right:16px;display:flex;gap:8px}
.corner button{display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:0 16px;border-radius:22px;background:var(--card);color:var(--ink);box-shadow:var(--lift);font-size:14px;font-weight:600}
.to-welcome{display:inline-flex;align-items:center;gap:4px;min-height:44px;margin:-12px 0 4px -4px;color:var(--brand);font-size:15px;font-weight:600}
.welcome{max-width:860px;margin:0 auto;min-height:100vh;display:flex;flex-direction:column;justify-content:center;gap:32px;padding:calc(76px + env(safe-area-inset-top)) 16px calc(28px + env(safe-area-inset-bottom))}
.intro{text-align:center}
.intro h1{font:800 38px/1.08 var(--disp);letter-spacing:-.035em;text-wrap:balance}
.intro h1 span{display:inline-block;animation:rise .7s cubic-bezier(.2,.8,.2,1) both}
.intro p{margin:12px auto 0;max-width:30em;font-size:17px;line-height:1.5;color:var(--ink2);text-wrap:balance;animation:rise .7s .4s cubic-bezier(.2,.8,.2,1) both}
.intro .go{animation:rise .7s .5s cubic-bezier(.2,.8,.2,1) both;display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:22px}.intro .go button{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:auto!important;min-width:200px;padding:0 26px}
.intro .go svg{transition:transform .2s ease}
@media (hover:hover){.intro .go button:hover svg{transform:translateX(5px)}}
.inside{animation:rise .8s .6s cubic-bezier(.2,.8,.2,1) both;display:grid;gap:22px;background:var(--card);border-radius:24px;box-shadow:var(--lift);padding:22px 20px}
.legal{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 22px;margin:20px 0 8px;font-size:14px}.legal a{color:var(--ink2);padding:8px 0;text-underline-offset:3px}
.welcome .legal{position:relative;margin:14px 0 18px}
.inside ul{list-style:none;display:grid;gap:18px;align-content:center}
.inside .tile{flex:none;width:42px;height:42px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:var(--brand-soft);color:var(--brand)}
.inside li{display:flex;gap:14px;align-items:center;font:700 17px/1.25 var(--disp)}
.field{display:block;margin-bottom:14px}.field span{display:block;font-size:14px;font-weight:600;margin-bottom:6px}.field input{width:100%;min-height:50px;padding:0 14px;border-radius:14px;border:1.5px solid var(--ink3);background:var(--card);font-size:16px}.field small{display:block;margin-top:5px;font-size:13px;color:var(--ink2)}
.textlink{display:block;margin:6px auto 0;min-height:44px;padding:0 12px;color:var(--brand);font-weight:600;font-size:15px}
.sheet p a{color:var(--brand)}
@media (max-width:419px){.intro h1{font-size:33px}.intro .go button{width:100%!important}}
.hero{display:grid;gap:14px}.hero>*{min-width:0}
.quick{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.quick button{display:grid;gap:2px;align-content:start;text-align:left;background:var(--card);color:var(--ink);border-radius:16px;padding:10px;font-size:13px;line-height:1.3}
.quick b{font-size:15px;font-weight:600;margin-top:4px}.quick span{color:var(--ink2);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.words{display:flex;flex-wrap:wrap;gap:8px}
.words button{min-height:36px;padding:6px 13px;border-radius:18px;background:var(--brand-soft);color:var(--brand);font-size:14px;font-weight:550;text-align:left}
.words button:hover{text-decoration:underline}
.ask{display:flex;align-items:flex-end;gap:8px;background:var(--card);color:var(--ink);border-radius:22px;padding:7px 7px 7px 18px}
.ask.in{background:var(--card2)}
.ask textarea{flex:1;min-width:0;border:0;background:none;outline:none;resize:none;font-size:16px;line-height:1.45;padding:10px 0;max-height:150px;field-sizing:content}
.ask:focus-within{outline:3px solid var(--brand);outline-offset:2px}
.ask textarea::placeholder,input::placeholder{color:var(--ink3);opacity:1}
.ask button{flex:none;width:44px;height:44px;border-radius:22px;background:var(--btn);color:var(--btn-ink);display:flex;align-items:center;justify-content:center}
.ask button:disabled{opacity:.35;cursor:default}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chips button{min-height:44px;padding:8px 16px;border-radius:22px;background:var(--brand-soft);color:var(--ink);font-size:15px;font-weight:550;text-align:left}
.said{margin:18px 0 12px auto;width:fit-content;max-width:85%;background:var(--brand-soft);border-radius:20px 20px 6px 20px;padding:11px 16px;white-space:pre-wrap;overflow-wrap:anywhere}
.answer{font-size:16px;line-height:1.6;overflow-wrap:anywhere}
.dots{display:flex;gap:6px;padding:10px 0}.dots i{width:9px;height:9px;border-radius:5px;background:var(--band);animation:dot 1.1s infinite}.dots i:nth-child(2){animation-delay:.15s}.dots i:nth-child(3){animation-delay:.3s}
.hello{position:fixed;z-index:30;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:9px;width:max-content;max-width:calc(100% - 32px);padding:13px 20px;border-radius:24px;background:var(--ink);color:var(--card);font-weight:600;animation:rise .35s ease both}
@keyframes dot{50%{opacity:.25}}
.ask-page{--ask-bottom:calc(63px + env(safe-area-inset-bottom))}
/* Reading aloud: a round button for each chapter and topic, and a bar that stays on screen while a chapter is read */
.listen{flex:none;width:44px;height:44px;border-radius:22px;background:var(--brand-soft);color:var(--brand);display:flex;align-items:center;justify-content:center}
.listen[data-on=true]{background:var(--btn);color:var(--btn-ink)}
.player{position:fixed;z-index:29;left:50%;transform:translateX(-50%);bottom:calc(71px + env(safe-area-inset-bottom));width:calc(100% - 24px);max-width:480px;display:flex;align-items:center;gap:6px;padding:8px;border-radius:30px;background:var(--card);border:1px solid var(--sep);box-shadow:0 10px 30px rgba(16,34,58,.24)}
.player .where{flex:1;min-width:0;min-height:44px;padding:0 6px;text-align:left}
.player b,.player small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.player b{font-size:15px;font-weight:650}.player small{font-size:13px;color:var(--ink2)}
.player .end{flex:none;width:44px;height:44px;display:flex;align-items:center;justify-content:center;color:var(--ink2)}
.shell.listening .shell-main{padding-bottom:calc(172px + env(safe-area-inset-bottom))}
.shell.listening .ask-page{--ask-bottom:calc(140px + env(safe-area-inset-bottom))}
/* The calendar for the exam date */
.calendar{background:var(--card);border-radius:20px;box-shadow:var(--lift);padding:4px 10px 8px;--day:clamp(30px,5.6vh,44px)} /* the days get lower on a low screen, so the window fits without scrolling */
@media (max-height:600px){.exam-course{display:none}}
.calendar header{display:flex;align-items:center;justify-content:space-between}
.calendar header b{font:700 18px/1.2 var(--disp)}
.calendar header button{width:44px;height:44px;display:flex;align-items:center;justify-content:center;color:var(--brand)}
.calendar button:disabled{color:var(--ink3);opacity:.5;cursor:default}
.calendar .days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px;justify-items:center;text-align:center}
.calendar abbr{font-size:13px;font-weight:600;color:var(--ink2);text-decoration:none;padding:2px 0 4px}
.calendar .days button{width:100%;max-width:var(--day);min-width:min(100%,34px);height:var(--day);border-radius:22px;font-size:16px;font-weight:550;font-variant-numeric:tabular-nums}
.calendar .days button[aria-current]{box-shadow:inset 0 0 0 2px var(--brand)}
.calendar .days button[aria-pressed=true]{background:var(--btn);color:var(--btn-ink);font-weight:700}
@media (hover:hover){.calendar .days button:not(:disabled):not([aria-pressed=true]):hover{background:var(--brand-soft)}}
/* Tools for exams and section quizzes: a calculator that floats over the question, and a note under the question text */
.tools{display:flex;justify-content:center;gap:8px;margin-top:8px}
.tools button{min-height:40px;padding:0 16px;border-radius:20px;background:var(--card2);color:var(--ink);font-size:14px;font-weight:600;display:flex;align-items:center;gap:7px}
.tools button[aria-pressed=true]{background:var(--brand-soft);color:var(--brand)}
.calc{position:fixed;z-index:40;right:max(12px,calc(50% - var(--w)/2 - 290px));bottom:calc(88px + env(safe-area-inset-bottom));width:268px;max-height:calc(100% - 100px);overflow-y:auto;background:var(--card);border:1px solid var(--sep);border-radius:22px;box-shadow:0 10px 36px rgba(16,34,58,.28);padding:0 12px 12px;outline:none;touch-action:manipulation}
.calc header{display:flex;align-items:center;justify-content:space-between;margin:0 -12px;padding:2px 4px 0 16px;font-size:14px;font-weight:650;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
.calc header button{width:44px;height:44px;display:flex;align-items:center;justify-content:center}
.calc output{display:block;text-align:right;background:var(--card2);border-radius:14px;padding:6px 12px 8px;margin-bottom:8px;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.calc output small{display:block;min-height:19px;font-size:13px;color:var(--ink2)}
.calc output b{display:block;font-size:24px;line-height:1.25;font-weight:600}
.keys{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.keys button{height:44px;border-radius:12px;background:var(--card2);font-size:18px;font-weight:550;user-select:none;-webkit-user-select:none}
@media (max-width:599px){.keys button{height:38px}}
.keys button.op{background:var(--brand-soft);color:var(--brand)}
.keys button.eq{background:var(--btn);color:var(--btn-ink)}
.note{display:block;margin:0 0 16px;background:var(--card);border:1.5px solid var(--sep);border-radius:16px;padding:10px 14px}
.note:focus-within{border-color:var(--brand)}
.note span{display:block;font-size:13px;font-weight:650;color:var(--ink2);margin-bottom:4px}
.note textarea{display:block;width:100%;min-height:72px;max-height:240px;border:0;background:none;outline:none;resize:none;font-size:16px;line-height:1.5;field-sizing:content}
.read{max-width:760px;margin:0 auto}
.grid2>*,.grid3>*{min-width:0}
.sheet{border-radius:24px;overscroll-behavior:contain}
@media (min-width:700px){:root{--w:640px}}
@media (min-width:900px){
  :root{--w:760px}
  .shell{max-width:1240px;--top:60px;padding-top:60px}
  .shell-main{padding-bottom:48px}
  .home{max-width:1240px}
  .intro h1{font-size:54px}.intro p{font-size:18px}
  .home .cards{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;padding:24px 16px}
  .home .cards button{flex-direction:column}
  .home .cover{width:100%;height:150px}.home .cover svg{width:214px;left:calc(50% - 107px)}
  .home .about{padding:18px 20px 20px}
  .home header{padding-top:52px}.home header h1{font-size:42px}
  .tabbar{top:0;bottom:auto;border-top:0;border-bottom:1px solid var(--sep);padding:0}
  .tabbar-in{max-width:1240px;min-height:60px;align-items:center;gap:4px;padding:0 16px}
  .app-name{display:block;margin-right:auto;font:700 20px var(--disp);letter-spacing:-.01em}
  .tabbar button{flex:none;flex-direction:row;gap:7px;min-height:42px;padding:0 16px;border-radius:21px;font-size:15px}
  .tabbar button i,.tabbar button[aria-current] i{padding:0;background:none;color:inherit}
  .tabbar button[aria-current]{background:var(--band);color:var(--band-ink)}
  .band{padding-top:16px;padding-bottom:16px}
  .hero{grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:56px;align-items:center}
  .quick button{padding:13px 16px;font-size:14px}.quick{gap:12px}
  .ask-page{--ask-bottom:0px}
  .player{bottom:20px}.shell.listening .shell-main{padding-bottom:110px}.shell.listening .ask-page{--ask-bottom:90px}
  .grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:24px;align-items:start}
  .grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:24px;align-items:start}
  .practice{grid-template-areas:"a b"}
}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
`;

const C = {
  screen:{maxWidth:"var(--w)", margin:"0 auto", minHeight:"100vh", position:"relative"},
  pad:{padding:"0 16px"},
  card:{background:"var(--card)", borderRadius:"calc(var(--rk, 1) * 20px)", boxShadow:"var(--lift)"},
  h1:{fontFamily:"var(--disp)", fontSize:34, fontWeight:700, letterSpacing:"-.02em", lineHeight:1.1},
  h2:{fontFamily:"var(--disp)", fontSize:22, fontWeight:700, letterSpacing:"-.01em"},
  label:{fontFamily:"var(--disp)", fontSize:20, fontWeight:700, color:"var(--ink)", letterSpacing:"-.01em", margin:"28px 0 12px"},
  small:{fontSize:13, color:"var(--ink2)"},
};
const CH_COLORS = Object.fromEntries([1,2,3,4,5,6,7,8].map(n=>[n,[`var(--c${n})`,`var(--c${n}s)`]]));

/* ═════════════ Icons (inline SVG) ═════════════ */
const Icon = ({name, size=24, color="currentColor", stroke=2}) => {
  const p = {
    home:"M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
    book:"M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5zM4 21.5A2.5 2.5 0 0 1 6.5 19H20v3H6.5",
    check:"M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",
    abc:"M11 19 7 5 3 19M4.5 14h5M14 5v14h4a3.5 3.5 0 0 0 0-7h-4m0 0h3.5a3 3 0 0 0 0-7H14",
    more:"M12 7v.01M12 12v5M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z",
    chev:"M9 6l6 6-6 6", back:"M15 6l-6 6 6 6", close:"M6 6l12 12M18 6 6 18",
    flag:"M5 21V4m0 0h11l-2 4 2 4H5", flame:"M12 22c4 0 7-3 7-7 0-4-3-6-4-9-1 2-2 3-4 3 0-2-1-4-2-6-2 3-4 6-4 10 0 5 3 9 7 9z",
    clock:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 7v5l3 2",
    bookmark:"M6 3h12v18l-6-4-6 4z", grid:"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
    user:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5", search:"M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3", retry:"M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5",
    target:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
    ask:"M20.5 12a8 8 0 0 1-8 8H4l1.8-3A8 8 0 1 1 20.5 12zM9 12h.01M12.5 12h.01M16 12h.01", send:"M12 19V5M6 11l6-6 6 6", stop:"M8 8h8v8H8z", play:"M8 5v14l11-7z", pause:"M8 5v14M16 5v14", trash:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13",
    calc:"M6 2h12a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM8.5 6h7v3h-7zM8.5 13h.01M12 13h.01M15.5 13h.01M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01", sun:"M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4", moon:"M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z", note:"M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
    tick:"M5 12.5 10 17 19 7", calendar:"M4 6h16v15H4zM4 10h16M8 3v4M16 3v4",
  }[name];
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={p}/></svg>;
};

/* ═════════════ Pictures ═════════════ */
/* Each course shows an idea from its own syllabus. Drawn in the current colour, so they work in light and dark */
const PALE = "rgba(255,255,255,.62)";
const selectText = n => n>1 ? `Select ${["Two","Three","Four"][n-2]||n} answers` : "Select One answer";
const ART = {
  // Boundary value analysis: ordered partitions, with test values on both sides of each boundary
  coral: <>
    {[[10,PALE],[72,"currentColor"],[134,PALE]].map(([x,f],i)=><rect key={x} x={x} y={i===1?38:52} width="56" height={i===1?52:38} rx="10" fill={f} opacity={i===1?.88:1}/>)}
    <path d="M4 108H196" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
    {[69,131].map(x=><path key={x} d={`M${x} 24V122`} stroke="currentColor" strokeWidth="2" strokeDasharray="4 5"/>)}
    {[60,78,122,140].map((x,i)=><circle key={x} cx={x} cy="108" r="6.5" fill={i===1||i===2?"currentColor":"#fff"} stroke="currentColor" strokeWidth="2.5"/>)}
    <path d="M89 64l8 8 15-16" fill="none" stroke="var(--band)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
  </>,
  // Risk matrix: likelihood against impact
  sky: <>
    {[0,1,2,3].flatMap(r=>[0,1,2,3].map(c=>{ const v=c+3-r; return <rect key={`${r}${c}`} x={46+c*28} y={14+r*28} width="24" height="24" rx="6" fill={v>=4?"currentColor":PALE} opacity={v>=5?.9:v===4?.55:v>=2?1:.55}/>; }))}
    <path d="M36 126V14m-5 7 5-7 5 7M36 126h122m-7-5 7 5-7 5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="142" cy="26" r="6" fill="var(--band)"/>
  </>,
  // Tokens that go into a network and come out as an answer
  violet: <>
    {[30,70,110].flatMap(a=>[20,54,88,122].map(b=><path key={`${a}${b}`} d={`M52 ${a}L104 ${b}M104 ${b}L156 ${a}`} stroke="currentColor" strokeWidth="1.5" opacity=".45"/>))}
    {[30,70,110].map(y=><rect key={y} x="26" y={y-10} width="34" height="20" rx="7" fill={PALE}/>)}
    {[20,54,88,122].map((y,i)=><circle key={y} cx="104" cy={y} r="10" fill={i===1?"currentColor":"#fff"} stroke="currentColor" strokeWidth="2.5"/>)}
    {[30,70,110].map((y,i)=><rect key={y} x="146" y={y-10} width="34" height="20" rx="7" fill={i===1?"currentColor":PALE}/>)}
  </>,
  // Confusion matrix: predictions against the actual result, right ones on the diagonal
  teal: <>
    {[[62,24,1],[104,24,0],[62,66,0],[104,66,1]].map(([x,y,hit])=><g key={`${x}${y}`}>
      <rect x={x} y={y} width="38" height="38" rx="9" fill={hit?"currentColor":PALE} opacity={hit?.88:1}/>
      <path d={hit?`M${x+11} ${y+20}l6 6 11-13`:`M${x+13} ${y+13}l12 12m0-12-12 12`} fill="none" stroke={hit?"var(--band)":"currentColor"} strokeWidth={hit?5:3.5} strokeLinecap="round" strokeLinejoin="round"/>
    </g>)}
    {[34,76].map(y=><rect key={y} x="28" y={y} width="24" height="18" rx="6" fill={PALE}/>)}
    <path d="M62 118H142m-7-5 7 5-7 5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </>,
  // Decision table: conditions above the line, actions below
  rose: <>
    {[0,1,2].map(r=><rect key={r} x="22" y={22+r*24+(r===2?10:0)} width="44" height="16" rx="6" fill="currentColor" opacity=".55"/>)}
    <path d="M18 74H182" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <rect x="22" y="106" width="44" height="16" rx="6" fill="currentColor" opacity=".55"/>
    {[0,1,2,3].flatMap(c=>[0,1,2,3].map(r=>{ const x=76+c*28, y=18+r*24+(r>1?14:0), on=["1100","1010","1000","0111"][r][c]==="1"; return <g key={`${c}${r}`}>
      <rect x={x} y={y} width="24" height="20" rx="6" fill={on?"currentColor":PALE} opacity={on?.88:1}/>
      <path d={on?`M${x+7} ${y+10}l4 4 7-8`:`M${x+8} ${y+10}h8`} fill="none" stroke={on?"var(--band)":"currentColor"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </g>; }))}
  </>,
  // Layers of a test automation framework: test scripts, business logic and core libraries
  amber: <>
    {[[58,20,84],[40,58,120],[22,96,156]].map(([x,y,w],i)=><rect key={y} x={x} y={y} width={w} height="28" rx="9" fill={i===1?"currentColor":PALE} opacity={i===1?.88:1}/>)}
    {[[72,34,"currentColor",3],[56,72,"var(--band)",4],[38,110,"currentColor",5]].flatMap(([x,y,c,n])=>Array.from({length:n},(_,i)=><path key={`${y}${i}`} d={`M${x+i*(n===3?22:n===4?25:27)} ${y}h${n===3?12:14}`} stroke={c} strokeWidth="5" strokeLinecap="round"/>))}
    {[49,87].map(y=><path key={y} d={`M100 ${y}v8`} stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>)}
  </>,
  // Return on investment: the savings pass the investment at the turning point
  olive: <>
    {[[50,16],[76,28],[102,44],[128,64],[154,88]].map(([x,h],i)=><rect key={x} x={x} y={118-h} width="18" height={h} rx="5" fill={i>2?"currentColor":PALE} opacity={i>2?.5:1}/>)}
    <path d="M36 18V118H180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M44 76L178 48" stroke="currentColor" strokeWidth="3" strokeDasharray="5 6" strokeLinecap="round"/>
    <path d="M44 108C92 98 130 72 174 18m-10 3 10-3 1 10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="141" cy="56" r="7.5" fill="#fff" stroke="currentColor" strokeWidth="3"/>
  </>,
};
const Art = ({tone, className, align="xMidYMid", fit="slice"}) => <svg className={className} viewBox="0 0 200 140" preserveAspectRatio={`${align} ${fit}`} aria-hidden="true">{ART[tone]}</svg>;
/* ═════════════ Persistence ═════════════ */
const KEY = "istqb_app_v3", OLD_KEY = "atm_app_v2";
const todayStr = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };
const daysBetween = (a,b) => Math.round((new Date(b+"T12:00")-new Date(a+"T12:00"))/864e5);
/* Settings are shared; progress is kept separately for each course */
const SETTINGS = {onboarded:false, theme:"system", courseId:"ctal-tm-v3"};
const PROGRESS = {mistakes:[], read:{}, bookmark:null, scores:{}, streak:{count:0,last:""}, daily:{}, notes:{}, examDate:null, examReminded:""};
function migrateOld(raw){ // the first version of the app had one course and other question ids
  const course = COURSES.find(c=>c.id==="ctal-tm-v3");
  const {onboarded, theme, ...progress} = raw;
  const mistakes = [...new Set((raw.mistakes||[]).map(id=>course.oldIds[id]||id))].filter(id=>course.pool[id]);
  return {...SETTINGS, onboarded:!!onboarded, theme:theme||"system", progress:{[course.id]:{...PROGRESS, ...progress, mistakes}}};
}
function loadState(){
  try { const v3 = JSON.parse(localStorage.getItem(KEY)); if (v3) return {...SETTINGS, progress:{}, ...v3}; } catch(e) {}
  try { const v2 = JSON.parse(localStorage.getItem(OLD_KEY)); if (v2) return migrateOld(v2); } catch(e) {}
  return {...SETTINGS, progress:{}};
}
function useAppState(){
  const [root, setRoot] = useState(loadState);
  useEffect(()=>{ try { localStorage.setItem(KEY, JSON.stringify(root)); } catch(e) {} }, [root]);
  const course = COURSES.find(c=>c.id===root.courseId) || COURSES[0];
  const view = r => ({...PROGRESS, ...r.progress[course.id], onboarded:r.onboarded, theme:r.theme, courseId:course.id});
  const up = fn => setRoot(r => {
    const next = {...r, progress:{...r.progress}}, own = {...PROGRESS, ...r.progress[course.id]};
    for (const [k,v] of Object.entries(fn(view(r)))) { if (k in SETTINGS) next[k] = v; else own[k] = v; }
    next.progress[course.id] = own;
    return next;
  });
  const reminded = (id, key) => setRoot(r => ({...r, progress:{...r.progress, [id]:{...PROGRESS, ...r.progress[id], examReminded:key}}}));
  const open = id => setRoot(r => ({...r, onboarded:true, courseId:id||r.courseId}));
  return [view(root), up, course, root.progress, open, useAccount(root, setRoot), reminded];
}

/* ═════════════ Quiz helpers ═════════════ */
const PASS = 0.65;
const sameAns = (a=[], b=[]) => a.length===b.length && [...a].sort().join()===[...b].sort().join();
const shuffle = a => { const r=[...a]; for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [r[i],r[j]]=[r[j],r[i]];} return r; };
/* Exams have a pass mark in points. Never use the rounded percentage: 57 of 88 rounds to 65% but is a fail. */
const passed = (earned, max, passPoints) => passPoints ? earned>=passPoints : earned/max>=PASS;

/* ═════════════ Shared UI ═════════════ */
/* If a figure cannot be loaded, offer it as a link instead of a broken image */
function Figure({file, alt}) {
  const [failed, setFailed] = useState(false), src = FIGURES+file;
  if (failed) return <a href={src} target="_blank" rel="noopener noreferrer" style={{display:"block", margin:"10px 0", padding:"14px 16px", borderRadius:"calc(var(--rk, 1) * 10px)", border:"1px solid var(--sep)", background:"var(--card)", color:"var(--brand)", fontSize:15, fontWeight:600}}>Open the figure</a>;
  return <img src={src} onError={()=>setFailed(true)} alt={alt||"Figure"} style={{display:"block", maxWidth:"100%", margin:"10px 0", borderRadius:"calc(var(--rk, 1) * 10px)", border:"1px solid var(--sep)", background:"#fff"}}/>;
}
/* Rows are lines that start with "|"; the first row is the header. Plain: without bold cells */
function Table({rows, plain}) {
  const cells = rows.map(r=>r.slice(1).split("|"));
  const compact = cells.every(r=>r.slice(1).every(c=>c.length<=12)); // decision tables: many columns with short values
  const cell = {padding:compact?"8px 6px":"8px 10px", textAlign:"left", verticalAlign:"top", borderBottom:"1px solid var(--sep)"};
  return (
    <div tabIndex={0} role="group" aria-label="Table" style={{overflowX:"auto", margin:"6px 0", border:"1px solid var(--sep)", borderRadius:"calc(var(--rk, 1) * 12px)", background:"var(--card)"}}>
      <table style={{borderCollapse:"collapse", fontSize:14, lineHeight:1.4, width:"100%", minWidth:compact?undefined:cells[0].length*(cells[0].length>5?104:86)}}>
        <thead><tr>{cells[0].map((c,i)=><th key={i} scope="col" style={{...cell, fontWeight:plain?400:700, color:"var(--ink)", background:"var(--card2)"}}>{c}</th>)}</tr></thead>
        <tbody>{cells.slice(1).map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j} style={{...cell, color:j?"var(--ink2)":"var(--ink)", fontWeight:j||plain?400:600, borderBottom:i===cells.length-2?"none":cell.borderBottom}}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
function QText({text}) {
  if (!text) return null;
  return <span style={{whiteSpace:"pre-line"}}>{String(text).split(/\[\[img:([^\]]+)\]\]/).map((p,i)=> i%2
    ? <Figure key={i} file={p.split("|")[0]} alt={p.split("|")[1]}/>
    : <span key={i}>{p}</span>)}</span>;
}
/* Section questions are written for this app. In them only the question itself is bold; official questions keep their own look */
const isSectionQ = q => q.id.startsWith("sec-");
function SectionStem({text, size}) {
  const blocks = [];
  stemLines(text).forEach((parts, i) => {
    const l = parts.map(p=>p.t).join("");
    if (!l.startsWith("|")) { blocks.push({parts, l, i}); return; }
    const prev = blocks[blocks.length-1];
    if (prev?.rows) prev.rows.push(l); else blocks.push({rows:[l], i});
  });
  return <div style={{fontSize:size, lineHeight:1.5, color:"var(--ink2)"}}>{blocks.map(({parts,l,i,rows})=> rows ? <Table key={i} rows={rows} plain/> : !l.trim()
    ? <div key={i} style={{height:10}}/>
    : <div key={i}>{parts.map((p,j)=> <span key={j} data-ask={p.ask||undefined} style={p.ask?{fontWeight:700, color:"var(--ink)"}:undefined}><QText text={p.t}/></span>)}</div>)}</div>;
}
/* Stem of an official question: only the actual question (lines with "?") is bold; context, lists and tables stay regular */
function QStem({text, size=17}) {
  const lines = String(text||"").split("\n");
  let qIdx = lines.map((l,i)=>l.includes("?")?i:-1).filter(i=>i>=0);
  if (!qIdx.length) { let i=lines.length-1; while(i>0 && !lines[i].trim()) i--; let j=i; while(j>0 && lines[j-1].trim()) j--; qIdx = Array.from({length:i-j+1},(_,k)=>j+k); }
  const set = new Set(qIdx), blocks = [];
  lines.forEach((l,i) => {
    if (!l.startsWith("|")) { blocks.push({l, i}); return; }
    const prev = blocks[blocks.length-1];
    if (prev?.rows) prev.rows.push(l); else blocks.push({rows:[l], i});
  });
  return <div style={{fontSize:size, lineHeight:1.5}}>{blocks.map(({l,i,rows})=> rows ? <Table key={i} rows={rows}/> : !l.trim()
    ? <div key={i} style={{height:10}}/>
    : <div key={i} style={{fontWeight:set.has(i)?700:400, color:set.has(i)?"var(--ink)":"var(--ink2)", marginTop:set.has(i)&&i>0&&!set.has(i-1)?4:0}}><QText text={l}/></div>)}</div>;
}
/* Official text of an answer: one block per line. Some rationales contain a table or a figure */
function Rationale({text}) {
  const lines = text.split("\n");
  return lines.map((l,i) => {
    if (!l.trim()) return null;
    if (l.startsWith("|")) {
      if (i && lines[i-1].startsWith("|")) return null;
      let end = i; while (lines[end]?.startsWith("|")) end++;
      return <Table key={i} rows={lines.slice(i, end)}/>;
    }
    return <div key={i} style={{marginBottom:6}}><QText text={l}/></div>;
  });
}
function RichText({text}) {
  if (!text) return null;
  const lines = text.split("\n");
  return lines.map((line,i) => {
    if (line.startsWith("|")) { // a table: drawn once, at its first row
      if (i && lines[i-1].startsWith("|")) return null;
      let end = i; while (lines[end]?.startsWith("|")) end++;
      return <Table key={i} rows={lines.slice(i, end)}/>;
    }
    if (line.startsWith("[[img:")) return <QText key={i} text={line}/>;
    if (!line.trim()) return <div key={i} style={{height:8}}/>;
    const parts = line.split(/\*\*(.+?)\*\*/g).map((p,j)=> j%2 ? <strong key={j} style={{color:"var(--ink)", fontWeight:650}}>{p}</strong> : p);
    const bullet = /^\s*(•|-\s|\*\s)/.test(line) || /^\d+\.\s/.test(line);
    const deep = line.startsWith("\t") ? 12 : 0; // text that belongs to the bullet above
    return <div key={i} style={{paddingLeft:(bullet?12:0)+deep, textIndent:bullet?-12:0, marginBottom:bullet||deep?4:0}}>{parts}</div>;
  });
}
function Ring({pct=0, size=64, stroke=7, color="var(--brand)", track="var(--sep)", children}) {
  const r=(size-stroke)/2, c=2*Math.PI*r, v=Math.max(0,Math.min(100,pct));
  return (
    <div style={{position:"relative", width:size, height:size, flex:"none"}}>
      <svg width={size} height={size} style={{transform:"rotate(-90deg)"}} aria-hidden="true">
        <circle cx={size/2} cy={size/2} r={r} stroke={track} strokeWidth={stroke} fill="none"/>
        <circle cx={size/2} cy={size/2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c*(1-v/100)} style={{transition:"stroke-dashoffset .6s ease"}}/>
      </svg>
      <div style={{position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:size/4.2}}>{children}</div>
    </div>
  );
}
const Bar = ({pct, color="var(--brand)", h=6}) => (
  <div style={{height:h, borderRadius:h, background:"var(--sep)", overflow:"hidden"}}><div style={{height:"100%", width:`${Math.max(0,Math.min(100,pct))}%`, background:color, borderRadius:h, transition:"width .5s ease"}}/></div>
);
const Btn = ({children, onClick, kind="primary", style, disabled, ...rest}) => {
  const k = {
    primary:{background:"var(--btn)", color:"var(--btn-ink)"},
    secondary:{background:"var(--brand-soft)", color:"var(--brand)"},
    plain:{background:"var(--card2)", color:"var(--ink)"},
    danger:{background:"var(--bad-soft)", color:"var(--bad)"},
    ok:{background:"var(--ok)", color:"var(--brand-ink)"},
  }[kind];
  return <button className="press" disabled={disabled} onClick={onClick} style={{minHeight:50, padding:"0 18px", borderRadius:"calc(var(--rk, 1) * 26px)", fontSize:16, fontWeight:600, width:"100%", opacity:disabled?.45:1, ...k, ...style}} {...rest}>{children}</button>;
};
function Group({children, style}) { return <div style={{...C.card, overflow:"hidden", ...style}}>{children}</div>; }
function Row({title, sub, left, right, onClick, last, chevron=!!onClick}) {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag onClick={onClick} className={onClick?"press":undefined} style={{display:"flex", alignItems:"center", gap:12, width:"100%", textAlign:"left", padding:"12px 16px", minHeight:56, position:"relative", background:"none"}}>
      {left}
      <div style={{flex:1, minWidth:0}}>
        <div style={{fontSize:16, fontWeight:550}}>{title}</div>
        {sub && <div style={{fontSize:13, color:"var(--ink2)", marginTop:2}}>{sub}</div>}
      </div>
      {right}
      {chevron && <Icon name="chev" size={18} color="var(--ink3)"/>}
      {!last && <div style={{position:"absolute", left:left?60:16, right:0, bottom:0, height:1, background:"var(--sep)"}}/>}
    </Tag>
  );
}
function Segmented({value, onChange, options}) {
  return (
    <div role="tablist" style={{display:"flex", background:"var(--card2)", borderRadius:"calc(var(--rk, 1) * 10px)", padding:3, gap:3}}>
      {options.map(([v,l]) => <button key={v} type="button" role="tab" aria-selected={value===v} onClick={()=>onChange(v)} style={{flex:1, minHeight:36, borderRadius:"calc(var(--rk, 1) * 8px)", fontSize:14, fontWeight:600, background:value===v?"var(--card)":"transparent", color:value===v?"var(--ink)":"var(--ink2)", boxShadow:value===v?"0 1px 3px rgba(0,0,0,.12)":"none", transition:"background .2s"}}>{l}</button>)}
    </div>
  );
}
/* Lets a window be dragged by its top edge, with a mouse or a finger */
function useDrag(open) {
  const [pos, setPos] = useState({x:0, y:0}), drag = useRef(null), box = useRef(null);
  useEffect(() => { if (open) setPos({x:0, y:0}); }, [open]);
  const down = e => {
    if (e.button || e.target.closest("button")) return;
    const r = box.current.getBoundingClientRect();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = {fromX:e.clientX-pos.x, fromY:e.clientY-pos.y, left:r.left-pos.x, top:r.top-pos.y, width:r.width};
  };
  const move = e => {
    const d = drag.current; if (!d) return;
    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v)); // part of the top edge always stays on screen
    setPos({x:clamp(e.clientX-d.fromX, 120-d.left-d.width, window.innerWidth-120-d.left), y:clamp(e.clientY-d.fromY, 8-d.top, window.innerHeight-72-d.top)});
  };
  const up = () => { drag.current = null; };
  return {box, translate:`${pos.x}px ${pos.y}px`, handle:{"data-drag":true, onPointerDown:down, onPointerMove:move, onPointerUp:up, onPointerCancel:up}};
}
/* A window in the middle of the screen, over a dimmed page */
function Sheet({open, onClose, title, children}) {
  const {box, translate, handle} = useDrag(open);
  if (!open) return null;
  return (
    <div onClick={onClose} style={{position:"fixed", inset:0, background:"rgba(0,0,0,.35)", zIndex:50, display:"flex", alignItems:"center", justifyContent:"center", padding:12, animation:"fade .2s"}}>
      <div ref={box} onClick={e=>e.stopPropagation()} role="dialog" aria-label={title} className="sheet" style={{width:"100%", maxWidth:520, background:"var(--bg)", padding:"0 16px 20px", maxHeight:"94%", overflowY:"auto", translate}}>
        <div {...handle} style={{position:"sticky", top:0, zIndex:2, background:"var(--bg)", margin:"0 -16px", padding:"10px 16px 8px", cursor:"grab", touchAction:"none", userSelect:"none", WebkitUserSelect:"none"}}>
          <div style={{width:44, height:5, borderRadius:3, background:"var(--ink3)", opacity:.6, margin:"0 auto 12px"}}/>
          {title && <div style={{...C.h2, textAlign:"center"}}>{title}</div>}
        </div>
        {children}
      </div>
    </div>
  );
}
function Confirm({open, title, text, ok="OK", danger, onOk, onCancel}) {
  if (!open) return null;
  return (
    <div style={{position:"fixed", inset:0, background:"rgba(0,0,0,.4)", zIndex:60, display:"flex", alignItems:"center", justifyContent:"center", padding:30, animation:"fade .15s"}}>
      <div role="alertdialog" style={{background:"var(--card)", borderRadius:"calc(var(--rk, 1) * 18px)", width:"100%", maxWidth:300, overflow:"hidden", textAlign:"center"}}>
        <div style={{padding:"20px 18px 16px"}}><div style={{fontSize:17, fontWeight:700, marginBottom:6}}>{title}</div><div style={{fontSize:14, color:"var(--ink2)"}}>{text}</div></div>
        <div style={{display:"flex", borderTop:"1px solid var(--sep)"}}>
          <button onClick={onCancel} style={{flex:1, minHeight:48, fontSize:17, color:"var(--brand)"}}>Cancel</button>
          <button onClick={onOk} style={{flex:1, minHeight:48, fontSize:17, fontWeight:700, color:danger?"var(--bad)":"var(--brand)", borderLeft:"1px solid var(--sep)"}}>{ok}</button>
        </div>
      </div>
    </div>
  );
}
function LargeTitle({title, kicker, children}) {
  return <header className="band"><div className="band-row"><h1>{title}</h1>{kicker && <div className="kick">{kicker}</div>}</div>{children}</header>;
}
function NavBar({title, onBack, backLabel="Back", right}) {
  return (
    <div style={{position:"sticky", top:"var(--top, 0px)", zIndex:20, background:"var(--tab)", borderBottom:"1px solid var(--sep)", padding:"calc(6px + env(safe-area-inset-top)) 8px 6px", display:"flex", alignItems:"center", minHeight:50}}>
      <button onClick={onBack} style={{display:"flex", alignItems:"center", color:"var(--brand)", fontSize:17, minHeight:44, padding:"0 6px", minWidth:90}}><Icon name="back" size={22}/>{backLabel}</button>
      <div style={{flex:1, textAlign:"center", fontWeight:650, fontSize:16, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>{title}</div>
      <div style={{minWidth:90, display:"flex", justifyContent:"flex-end"}}>{right}</div>
    </div>
  );
}
const Pill = ({children, color="var(--ink2)", bg="var(--card2)", weight=650}) => <span style={{display:"inline-flex", alignItems:"center", gap:4, fontSize:12, fontWeight:weight, padding:"3px 9px", borderRadius:"calc(var(--rk, 1) * 14px)", color, background:bg}}>{children}</span>;

const Badge = ({size, color, bg, children}) => <span style={{width:size, height:size, flex:"none", borderRadius:"50%", background:bg, color, fontSize:13, fontWeight:750, display:"flex", alignItems:"center", justifyContent:"center"}}>{children}</span>;
const shownTheme = theme => theme!=="system" ? theme : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
/* The start pages have no More tab, so they carry their own switch for the same setting */
function ThemeSwitch({theme, setTheme}) {
  const next = shownTheme(theme)==="dark" ? "light" : "dark";
  return <button className="press" aria-label={`Change to the ${next} style`} onClick={()=>setTheme(next)}><Icon name={next==="dark" ? "moon" : "sun"} size={18}/>{next==="dark" ? "Dark" : "Light"}</button>;
}

/* ═════════════ Account ═════════════ */
const PRIVACY = `${process.env.PUBLIC_URL}/privacy.html`, TERMS = `${process.env.PUBLIC_URL}/terms.html`;
/* The page to open first. The Back link on the terms and privacy pages uses "?open=more" to return to the More tab */
const OPEN_MORE = "?open=more";
const opensMore = window.location.search===OPEN_MORE;
const Legal = ({from=""}) => {
  // The browser's own back button returns to the same place
  const keep = () => { if (from) window.history.replaceState(null, "", OPEN_MORE); };
  return <p className="legal"><a href={`${TERMS}${from}`} onClick={keep}>Terms and conditions</a><a href={`${PRIVACY}${from}`} onClick={keep}>Privacy policy</a></p>;
};
function Field({label, hint, ...rest}) {
  return <label className="field"><span>{label}</span><input {...rest}/>{hint && <small>{hint}</small>}</label>;
}
function SignInForm({account, onDone, from}) {
  const [mode, setMode] = useState("in"); // in, up or reset
  const [email, setEmail] = useState(""), [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false), [error, setError] = useState(""), [sent, setSent] = useState(false);
  const change = m => { setMode(m); setError(""); setSent(false); };
  const submit = async e => {
    e.preventDefault(); if (busy) return;
    if (mode==="up" && password.length<8) { setError("Use at least 8 characters for the password."); return; }
    setBusy(true); setError("");
    try {
      if (mode==="reset") { await account.resetPassword(email.trim()); setSent(true); }
      else { await account[mode==="up" ? "signUp" : "signIn"](email.trim(), password); onDone(mode==="up"); }
    } catch (x) { setError(messageFor(x)); }
    setBusy(false);
  };
  return (
    <form onSubmit={submit}>
      {mode!=="reset" && <div style={{margin:"4px 0 18px"}}><Segmented value={mode} onChange={change} options={[["in","Sign in"],["up","Create account"]]}/></div>}
      <p style={{color:"var(--ink2)", marginBottom:16}}>{mode==="reset" ? "Enter your email and we’ll send you a link to choose a new password." : mode==="up" ? "Save your progress and use it on all your devices. What you have done here so far is added to your account." : "Get your progress on this device."}</p>
      <Field label="Email" type="email" name="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/>
      {mode!=="reset" && <Field label="Password" type="password" name="password" autoComplete={mode==="up" ? "new-password" : "current-password"} required hint={mode==="up" ? "At least 8 characters" : undefined} value={password} onChange={e=>setPassword(e.target.value)}/>}
      {error && <p role="alert" style={{color:"var(--bad)", marginBottom:14}}>{error}</p>}
      {sent && <p role="status" style={{color:"var(--ok)", marginBottom:14}}>If there is an account with this email, the link is on its way. Check your spam folder too.</p>}
      <Btn type="submit" disabled={busy}>{busy ? "One moment" : mode==="reset" ? "Send the link" : mode==="up" ? "Create account" : "Sign in"}</Btn>
      {mode==="in" && <button type="button" onClick={()=>change("reset")} className="textlink">Forgot your password?</button>}
      {mode==="reset" && <button type="button" onClick={()=>change("in")} className="textlink">Back to sign in</button>}
      {mode==="up" && <p style={{...C.small, textAlign:"center", marginTop:12}}>By creating an account you accept the <a href={`${TERMS}${from}`} target="_blank" rel="noopener noreferrer">terms</a>. The <a href={`${PRIVACY}${from}`} target="_blank" rel="noopener noreferrer">privacy policy</a> says how we store your email and progress.</p>}
    </form>
  );
}
/* Signing out asks first, and asks again if the latest progress could not be saved */
function useSignOut(account, onDone) {
  const [ask, setAsk] = useState(null), [busy, setBusy] = useState(false), [error, setError] = useState("");
  const leave = async force => {
    setAsk(null); setBusy(true); setError("");
    try { if (await account.signOut(force)) onDone?.(); else setAsk("force"); } catch (x) { setError(messageFor(x)); }
    setBusy(false);
  };
  return {busy, error, start:()=>setAsk("leave"), dialogs:<>
    <Confirm open={ask==="leave"} title="Sign out?" text="Your progress stays in your account and is removed from this device." ok="Sign out" onCancel={()=>setAsk(null)} onOk={()=>leave(false)}/>
    <Confirm open={ask==="force"} title="Your progress isn’t saved" text="We couldn’t reach your account. If you sign out now, you lose the latest changes on this device." ok="Sign out" danger onCancel={()=>setAsk(null)} onOk={()=>leave(true)}/>
  </>};
}
function SignedIn({account, onClose, from}) {
  const out = useSignOut(account, onClose);
  const [deleting, setDeleting] = useState(false), [password, setPassword] = useState(""), [error, setError] = useState(""), [busy, setBusy] = useState(false);
  const remove = async e => {
    e.preventDefault(); setBusy(true); setError("");
    try { await account.deleteAccount(password); onClose(); } catch (x) { setError(messageFor(x)); }
    setBusy(false);
  };
  const state = {saving:"Saving your progress", saved:"Up to date on all your devices", failed:"Not saved yet. We’ll try again when you’re online"}[account.status];
  if (deleting) return (
    <form onSubmit={remove}>
      <p style={{marginBottom:16}}>This deletes your account and the progress saved in it. It can’t be undone. The progress on this device stays here.</p>
      <Field label="Enter your password to confirm" type="password" name="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/>
      {error && <p role="alert" style={{color:"var(--bad)", marginBottom:14}}>{error}</p>}
      <Btn type="submit" kind="danger" disabled={busy} style={{marginBottom:10}}>{busy ? "One moment" : "Delete my account"}</Btn>
      <Btn type="button" kind="plain" onClick={()=>{ setDeleting(false); setError(""); }}>Keep my account</Btn>
    </form>);
  return (<>
    <Group style={{margin:"8px 0 16px"}}><Row title={<span style={{overflowWrap:"anywhere"}}>{account.user.email}</span>} sub={<span role="status">{state}</span>} last/></Group>
    {(error || out.error) && <p role="alert" style={{color:"var(--bad)", marginBottom:14}}>{error || out.error}</p>}
    {account.status==="failed" && <Btn kind="secondary" style={{marginBottom:10}} onClick={account.sync}>Try again</Btn>}
    <Btn kind="secondary" style={{marginBottom:10}} disabled={busy || out.busy} onClick={out.start}>Sign out</Btn>
    <Btn kind="plain" onClick={()=>setDeleting(true)}><span style={{color:"var(--bad)"}}>Delete account</span></Btn>
    <p style={{...C.small, textAlign:"center", marginTop:12}}><a href={`${PRIVACY}${from}`} target="_blank" rel="noopener noreferrer">Privacy</a></p>
    {out.dialogs}
  </>);
}
function AccountSheet({open, account, onClose, onEnter, from}) {
  const [form, setForm] = useState(!account.user); // keep showing the form until signing in is complete
  useEffect(() => { if (!open) setForm(!account.user); }, [open, account.user]);
  if (!hasAccounts) return null;
  return <Sheet open={open} onClose={onClose} title={account.user && !form ? "Your account" : "Sign in"}>
    {account.user && !form ? <SignedIn account={account} onClose={onClose} from={from}/>
      : account.waiting && account.status!=="failed" ? <p role="status" style={{textAlign:"center", padding:"20px 0"}}>Signing you in</p>
      : <SignInForm account={account} onDone={onEnter} from={from}/>}
  </Sheet>;
}

/* ═════════════ App ═════════════ */
export default function App() {
  const [st, up, course, allProgress, openCourse, account, reminded] = useAppState();
  const [accountOpen, setAccountOpen] = useState(false);
  const [hello, setHello] = useState(""); // a short greeting after signing in
  const [welcome, setWelcome] = useState(!opensMore); // the front page, shown each time the app opens
  const [home, setHome] = useState(!opensMore); // the page where the learner chooses a course
  const [tab, setTab] = useState(opensMore ? "more" : "learn");
  const [quiz, setQuiz] = useState(null); // {title, questions, mode, seconds, setId, kind}
  const [sheet, setSheet] = useState(null);
  const [learnNav, setLearnNav] = useState(null);
  const [openSec, setOpenSec] = useState({}); // sections expanded in Practice, kept while a quiz is open
  const [term, setTerm] = useState(null); // a keyword opened in the glossary, and the section it came from
  const [about, setAbout] = useState(null); // what the learner is asking the AI about, in a sheet
  const [chatId, setChatId] = useState(null);
  const [words, setWords] = useState("terms"); // what the Glossary tab shows: terms or formulas
  const [formula, setFormula] = useState(null); // the section whose formulas were asked for, and where the learner came from
  const openFormulas = from => { setTerm(null); setFormula(from ? {sec:from.sec, from} : null); setWords("formulas"); setTab("glossary"); };
  const chat = useChats(course, st);
  const enter = id => { setLearnNav(null); setTerm(null); setFormula(null); setWords("terms"); setAbout(null); setTab("learn"); setWelcome(false); setHome(false); if (id!==course.id) { setChatId(null); setOpenSec({}); openCourse(id); } };

  useEffect(() => { const el=document.createElement("style"); el.textContent=CSS+THEME; document.head.appendChild(el); return ()=>el.remove(); }, []);
  useEffect(() => {
    const apply = () => { document.documentElement.dataset.theme = shownTheme(st.theme); };
    apply(); const mq = window.matchMedia("(prefers-color-scheme: dark)"); mq.addEventListener?.("change", apply); return () => mq.removeEventListener?.("change", apply);
  }, [st.theme]);
  useEffect(() => { document.documentElement.dataset.tone = home ? "home" : course.tone; }, [home, course.tone]);
  useEffect(() => { window.scrollTo(0,0); }, [welcome, home, tab, quiz, learnNav, chatId]);

  useEffect(() => { if (!hello) return; const t = setTimeout(()=>setHello(""), 6000); return () => clearTimeout(t); }, [hello]);
  const afterSignIn = isNew => { setAccountOpen(false); setHome(true); setWelcome(true); setHello(isNew ? "Welcome! Your account is ready" : "Welcome back! You’re signed in"); };

  useEffect(() => { if (opensMore) window.history.replaceState(null, "", window.location.pathname); }, []);

  const listening = useListening();
  useEffect(() => { if (quiz) pauseListening(); }, [quiz]); // no reading aloud during questions
  useEffect(() => { if (home) stopListening(); }, [home]); // the learner left the course

  const start = q => setQuiz(q);
  const chooseMode = set => setSheet(set);
  const setNote = (id, text) => up(p => { const {[id]:_, ...rest} = p.notes; return {notes:text ? {...rest, [id]:text} : rest}; });

  const onQuizDone = (res) => {
    const wrongIds = res.items.filter(i=>!i.ok).map(i=>i.q.id), rightIds = res.items.filter(i=>i.ok).map(i=>i.q.id);
    up(p => {
      const mistakes = [...new Set([...p.mistakes.filter(id=>!rightIds.includes(id)), ...wrongIds])];
      const scores = quiz.setId ? {...p.scores, [quiz.setId]:[{pct:res.pct, earned:res.earned, max:res.max, pass:res.pass, date:todayStr(), mode:quiz.mode}, ...(p.scores[quiz.setId]||[])].slice(0,10)} : p.scores;
      let streak = p.streak, daily = p.daily;
      if (quiz.kind==="daily") {
        const t = todayStr();
        daily = {...p.daily, [t]:res.pct};
        if (p.streak.last!==t) streak = {count: p.streak.last && daysBetween(p.streak.last,t)===1 ? p.streak.count+1 : 1, last:t};
      }
      return {mistakes, scores, streak, daily};
    });
  };

  const accountSheet = <AccountSheet from={welcome ? "" : "?from=more"} open={accountOpen} account={account} onClose={()=>setAccountOpen(false)} onEnter={afterSignIn}/>;
  const showsProgress = !hasAccounts || !!account.user || account.waiting;
  const seen = showsProgress ? st : {...st, read:{}, scores:{}, daily:{}, bookmark:null}; // what the screens may show
  const reminder = showsProgress && !accountOpen && <ExamReminder progress={allProgress} onSeen={reminded} onOpen={enter}/>;
  const shared = body => <CourseContext.Provider value={course}><ProgressContext.Provider value={showsProgress}><AIProvider value={{...chat, open:setAbout}}>{body}<AskSheet about={about} onClose={()=>setAbout(null)}/>{accountSheet}</AIProvider></ProgressContext.Provider></CourseContext.Provider>;
  const corner = <><div className="corner">
    {hasAccounts && welcome && <button className="press" onClick={()=>setAccountOpen(true)}><Icon name="user" size={18}/>{account.user || account.waiting ? "Account" : "Sign in"}</button>}
    <ThemeSwitch theme={st.theme} setTheme={theme=>up(()=>({theme}))}/>
  </div>{accountSheet}<div role="status">{hello && <p className="hello"><Icon name="check" size={18}/>{hello}</p>}</div></>;
  if (welcome) return <div className="app-page welcome-page"><Shapes/>{corner}<Welcome current={isStarted(allProgress[course.id]) ? course : null} onContinue={()=>enter(course.id)} onCourses={()=>setWelcome(false)}/></div>;
  if (home) return <div className="app-page home-page"><Shapes/>{corner}<Home progress={allProgress} showProgress={showsProgress} onPick={enter} onWelcome={()=>setWelcome(true)}/>{reminder}</div>;
  if (quiz) return shared(<QuizFlow key={quiz.key} quiz={quiz} notes={st.notes} setNote={setNote} onDone={onQuizDone} onClose={()=>setQuiz(null)} onRetry={()=>setQuiz({...quiz, key:Date.now(), questions:quiz.reshuffle?shuffle(quiz.questions):quiz.questions})}/>);

  const screens = {
    learn:<Learn st={seen} up={up} nav={learnNav} setNav={setLearnNav} start={start} chooseMode={chooseMode} goPractice={()=>setTab("practice")}
      openTerm={term=>{ setTerm({term, from:learnNav}); setWords("terms"); setTab("glossary"); }} openFormulas={openFormulas}/>,
    practice:<Practice st={seen} start={start} chooseMode={chooseMode} openSec={openSec} setOpenSec={setOpenSec}/>,
    ask:<Ask st={st} chatId={chatId} setChatId={setChatId}/>,
    glossary:words==="formulas" && course.formulas ? <Formulas view={words} setView={setWords} jump={formula} openSection={id=>{ const s=course.sections.find(x=>x.id===id); setLearnNav({ch:s.ch, sec:s.id}); setTab("learn"); }} onBack={()=>{ setLearnNav({...formula.from, sub:undefined}); setTab("learn"); }}/>
      : <Glossary key={term?.term} view={words} setView={setWords} jump={term} onBack={()=>{ setLearnNav({...term.from, sub:undefined, keywords:true}); setTerm(null); setTab("learn"); }}/>,
    more:<More st={st} up={up} account={account} openAccount={()=>setAccountOpen(true)}/>,
  };
  const tabs = [["learn","Learn","book"],["practice","Practice","check"],["ask","Ask AI","ask"],["glossary",course.formulas?"Reference":"Glossary","abc"],["more","More","more"]];
  return shared(
    <div className={`shell${listening.status!=="off" ? " listening" : ""}`}>
      <main className="shell-main">{screens[tab]}</main>
      <Player openTopic={(s, x)=>{ setTerm(null); setFormula(null); setLearnNav({ch:s.ch, sec:s.id, sub:`${s.id}|${x.id}`}); setTab("learn"); }}/>
      <nav className="tabbar">
        <div className="tabbar-in">
          <span className="app-name">ISTQB Study</span>
          <button onClick={()=>setHome(true)}><i><Icon name="grid" size={22}/></i>Courses</button>
          {tabs.map(([id,label,icon]) => (
            <button key={id} onClick={()=>{ if (id==="learn" && tab==="learn") setLearnNav(null); if (id==="ask" && tab==="ask") setChatId(null); setTerm(null); setFormula(null); setTab(id); }} aria-current={tab===id?"page":undefined}>
              <i><Icon name={icon} size={22}/></i>{label}
            </button>
          ))}
        </div>
      </nav>
      <ModeSheet set={sheet} onClose={()=>setSheet(null)} start={q=>{setSheet(null); start(q);}} st={seen}/>
      {!sheet && !about && reminder}
    </div>
  );
}

/* ═════════════ Courses ═════════════ */
/* The start page. Each course has its own notes, exams, glossary and progress */
const isStarted = p => !!p && (!!p.bookmark || [p.read, p.scores, p.daily].some(x=>Object.keys(x||{}).length>0));
/* The cards show progress only to people with an account */
function Home({progress, showProgress, onPick, onWelcome}) {
  return (
    <main className="home">
      <header><button className="to-welcome" onClick={onWelcome}><Icon name="back" size={18}/>Back</button><h1>Choose your ISTQB course</h1><p style={{fontSize:17, lineHeight:1.45, color:"var(--ink2)", margin:"6px 0 0"}}>start your journey to becoming certified</p></header>
      <div className="cards">{COURSES.map((c,n) => {
        const own = {...PROGRESS, ...progress[c.id]}, topics = c.sections.flatMap(s=>s.subsections.map(x=>`${s.id}|${x.id}`));
        const read = topics.filter(k=>own.read[k]).length, best = Math.max(-1, ...c.exams.filter(e=>e.minutes).map(e=>bestPct(own, e.id) ?? -1));
        return (
          <button key={c.id} onClick={()=>onPick(c.id)} style={{animationDelay:`${n*70}ms`}}>
            <span className="cover" data-tone={c.tone}><Art tone={c.tone}/></span>
            <span className="about">
            <span style={{display:"flex", alignItems:"center", gap:14, width:"100%"}}>
              <span style={{flex:1, minWidth:0}}>
                <span style={{display:"block", fontFamily:"var(--disp)", fontSize:20, fontWeight:700, lineHeight:1.2}}>{c.name}</span>
                <span style={{...C.small, display:"block", marginTop:2}}>{c.code}</span>
              </span>
              <Icon name="chev" size={20} color="var(--ink3)"/>
            </span>
            {showProgress && <><span style={{display:"block", width:"100%", margin:"auto 0 8px", paddingTop:14}}><Bar pct={read/topics.length*100}/></span>
            <span style={C.small}>{isStarted(own) ? `${read} of ${topics.length} topics read${best<0 ? "" : ` · Best exam: ${best}%`}` : "Not started yet"}</span></>}
            </span>
          </button>
        );
      })}</div>
    </main>
  );
}
/* ═════════════ Welcome ═════════════ */
const FEATURES = [["book", "Syllabus and formulas"], ["clock", "Official sample exams"], ["check", "Quizzes for each section"], ["target", "Practice on your mistakes"], ["ask", "Extra help from AI"]];
function Welcome({current, onContinue, onCourses}) {
  return (
    <main className="welcome">
      <div className="opening"><div className="intro">
        <h1>{"Prepare for ISTQB, all in one place".split(" ").map((w,i) => <Fragment key={i}><span style={{animationDelay:`${i*60}ms`}}>{w}</span>{" "}</Fragment>)}</h1>
        <p>Make studying easier, at your own pace</p>
        <div className="go">
          {current && <Btn onClick={onContinue}>Continue {current.name}<Icon name="chev" size={18}/></Btn>}
          <Btn kind={current ? "secondary" : "primary"} onClick={onCourses}>Choose a course{!current && <Icon name="chev" size={18}/>}</Btn>
        </div>
      </div><Scene/></div>
      <div className="inside">
        <ul>{FEATURES.map(([icon,title]) => <li key={title}><span className="tile"><Icon name={icon} size={22}/></span>{title}</li>)}</ul>
      </div>
      <Legal/>
    </main>
  );
}

/* ═════════════ Reading aloud ═════════════ */
const PlayButton = ({playing, onClick, what}) => <button className="press listen" data-on={playing} onClick={onClick} aria-label={`${playing ? "Pause" : "Listen to"} ${what}`}><Icon name={playing?"pause":"play"} size={20}/></button>;
/* Play and pause for a chapter, or for one topic of it. Reading goes on with the next topic until the end of the chapter */
function ListenButton({ch, sec, sub}) {
  const course = useCourse(), now = useListening();
  if (!canListen) return null;
  const mine = now.status!=="off" && now.course===course.id && now.ch===ch.ch && (!sub || (now.sec===sec.id && now.sub===sub.id)), playing = mine && now.status==="playing";
  return <PlayButton playing={playing} what={sub ? `${sub.id.replace(" Intro","")} ${sub.title}` : `chapter ${ch.ch}, ${ch.chTitle}`} onClick={() => playing ? pauseListening() : mine ? resumeListening() : listenTo(course, ch, sec?.id, sub?.id)}/>;
}
function Player({openTopic}) {
  const course = useCourse(), now = useListening();
  if (now.status==="off" || now.course!==course.id) return null;
  const sec = course.sections.find(s=>s.id===now.sec), sub = sec.subsections.find(x=>x.id===now.sub), playing = now.status==="playing";
  return (
    <section className="player" aria-label="Reading aloud">
      <PlayButton playing={playing} what="the rest" onClick={playing ? pauseListening : resumeListening}/>
      <button className="where" onClick={()=>openTopic(sec, sub)}><b>{sub.id.replace(" Intro","")} {sub.title}</b><small role="status">{now.status==="failed" ? "No sound from this browser. Tap play to try again" : `Chapter ${now.ch}${playing ? "" : " · Paused"}`}</small></button>
      <button className="end" onClick={stopListening} aria-label="Stop listening"><Icon name="close" size={20}/></button>
    </section>
  );
}

/* ═════════════ Progress helpers ═════════════ */
const lastPct = (st,id) => st.scores[id]?.[0]?.pct;
const bestPct = (st,id) => { const h=st.scores[id]; return h&&h.length ? Math.max(...h.map(x=>x.pct)) : undefined; };

/* ═════════════ Learn ═════════════ */
function KeywordBlock({ch, openTerm, focus}) {
  const course = useCourse(), box = useRef(null);
  const [open, setOpen] = useState(!!focus);
  useEffect(() => { if (focus) setTimeout(()=>box.current?.scrollIntoView({block:"start"}), 60); }, [focus]);
  const termOf = useMemo(() => { const m = {}; course.glossary.forEach(g => [g.term, ...(g.aka||[])].forEach(n => { m[n.toLowerCase()] = g.term; })); return w => m[w.toLowerCase()]; }, [course]);
  const split = t => (t||"").split(/,\s*/).filter(Boolean), words = split(ch.keywords), special = split(ch.domainKeywords);
  const list = ws => <div className="words">{ws.map(w => termOf(w) ? <button key={w} onClick={()=>openTerm(termOf(w))}>{w}</button> : <span key={w} style={{fontSize:14, padding:"8px 13px"}}>{w}</span>)}</div>;
  const total = words.length+special.length, full = open || total<=8;
  return (<div ref={box} style={{scrollMarginTop:"calc(var(--top, 0px) + 60px)"}}>
    <h2 style={C.label}>Section {ch.ch} keywords</h2>
    <div style={{...C.card, padding:14}}>
      <p style={{...C.small, marginBottom:10}}>Tap a word to see its meaning in the glossary.</p>
      {full ? words.length>0 && list(words) : list([...words, ...special].slice(0,8))}
      {full && special.length>0 && <><h3 style={{fontSize:14, fontWeight:600, margin:words.length?"16px 0 8px":"0 0 8px"}}>{course.specialKeywords||"Domain-specific keywords"}</h3>{list(special)}</>}
      {total>8 && <button onClick={()=>setOpen(!open)} style={{marginTop:10, color:"var(--brand)", fontSize:15, fontWeight:600, minHeight:44}}>{open?"Show fewer":`Show all ${total} keywords`}</button>}
    </div>
  </div>);
}
function SectionPager({sec, setNav}) {
  const all = useCourse().sections, i = all.findIndex(x=>x.id===sec.id), prev = all[i-1], next = all[i+1];
  const card = (x, dir) => x ? (
    <button className="press" onClick={()=>setNav({ch:x.ch, sec:x.id})} style={{...C.card, flex:1, textAlign:dir==="next"?"right":"left", padding:"12px 14px", minHeight:64}}>
      <div style={{fontSize:12, color:"var(--ink3)", fontWeight:650}}>{dir==="next"?"Next →":"← Previous"}</div>
      <div style={{fontSize:15, fontWeight:650, marginTop:2}}>{x.id} {x.title}</div>
    </button>) : <div style={{flex:1}}/>;
  return <div style={{display:"flex", gap:10, marginTop:24}}>{card(prev,"prev")}{card(next,"next")}</div>;
}
/* Quizzes with the calculator and notes */
const hasTools = quiz => quiz.mode==="exam" || quiz.kind==="section";
const sectionQuiz = (course, sec) => ({title:`${sec.id} ${sec.title}`, questions:course.sectionQuiz[sec.id], mode:"practice", seconds:null, setId:`sec-${sec.id}`, kind:"section", key:Date.now()});
/* The three things a learner most often comes back for */
function LearnHero({st, setNav, start, goPractice}) {
  const shows = useShowsProgress();
  const course = useCourse();
  const topics = course.sections.flatMap(s => s.subsections.map(x => ({key:`${s.id}|${x.id}`, ch:s.ch, sec:s.id, title:x.title})));
  const read = topics.filter(t=>st.read[t.key]).length, mark = st.bookmark, next = topics.find(t=>!st.read[t.key]) || topics[0];
  const go = mark ? {ch:mark.ch, sec:mark.sec, sub:mark.sub} : {ch:next.ch, sec:next.sec, sub:next.key};
  const best = Math.max(-1, ...course.exams.filter(e=>e.minutes).map(e=>bestPct(st,e.id) ?? -1)), today = st.daily[todayStr()];
  const actions = [
    ["book", mark || read ? "Continue" : "Start reading", mark ? mark.label : `${next.sec} ${next.title}`, ()=>setNav(go)],
    ["target", "Daily quiz", today===undefined ? "12 questions" : `Done today, ${today}%`, ()=>start(dailyQuiz(course, st))],
    ["check", "Exams", best>=0 ? `Best: ${best}%` : shows ? "Not taken yet" : `${course.exams.filter(e=>e.minutes).length} sample ${course.exams.filter(e=>e.minutes).length===1?"exam":"exams"}`, goPractice],
  ];
  return (
    <header className="band split"><div className="hero">
      <div>
        <h1>{course.name}</h1>
        <div className="kick" style={{margin:shows?"2px 0 10px":"2px 0 0"}}>{course.code}{shows && ` · ${read} of ${topics.length} topics read`}</div>
        {shows && <div style={{height:8, borderRadius:4, background:"var(--band-soft)", overflow:"hidden"}}><div style={{height:"100%", width:`${read/topics.length*100}%`, borderRadius:4, background:"var(--band-ink)"}}/></div>}
      </div>
      <div className="quick">{actions.map(([icon,title,sub,onClick]) => <button key={title} className="press" onClick={onClick}><Icon name={icon} size={20}/><b>{title}</b><span>{sub}</span></button>)}</div>
    </div></header>
  );
}
const inDays = n => n===0 ? "today" : n===1 ? "tomorrow" : `in ${n} days`;
/* Two reminders before the exam: from 7 days before, and again from 3 days before. 0 means that none is due */
const reminderStage = date => { const left = date ? daysBetween(todayStr(), date) : 0; return left<1 || left>7 ? 0 : left<=3 ? 3 : 7; };
const reminderKey = date => reminderStage(date) ? `${date}|${reminderStage(date)}` : "";
/* The window with a reminder. Each one opens once, for the course with the nearest exam first */
function ExamReminder({progress, onSeen, onOpen}) {
  const due = COURSES.map(c=>({c, own:progress[c.id]})).filter(({own}) => reminderKey(own?.examDate) && own.examReminded!==reminderKey(own.examDate))
    .sort((a,b)=>a.own.examDate.localeCompare(b.own.examDate))[0];
  if (!due) return null;
  const {c, own:{examDate:date}} = due, seen = () => onSeen(c.id, reminderKey(date));
  return (
    <Sheet open onClose={seen} title={`Your exam is ${inDays(daysBetween(todayStr(), date))}`}>
      <p style={{textAlign:"center", color:"var(--ink2)", fontSize:15, margin:"0 0 14px"}}>{c.name}<br/>{formatDay(date)}</p>
      <p style={{fontSize:16, lineHeight:1.5, margin:"0 0 18px", textAlign:"center"}}>{reminderStage(date)===7 ? "It’s time to test yourself. Take a sample exam and do the tests for each subsection." : "Time for a last check. Take a sample exam and finish the tests for each subsection."}</p>
      <div style={{display:"grid", gap:8}}>
        <Btn onClick={()=>{ seen(); onOpen(c.id); }}>Show what to do</Btn>
        <Btn kind="plain" onClick={seen}>Later</Btn>
      </div>
    </Sheet>
  );
}
/* What to do in the last week: first what hasn't been done yet, then the weakest results */
function ExamTasks({st, start, chooseMode}) {
  const course = useCourse(), exams = course.exams.filter(e=>e.minutes);
  const weakest = (list, id) => [...list].sort((a,b)=>(bestPct(st,id(a)) ?? -1)-(bestPct(st,id(b)) ?? -1))[0];
  const secId = s => `sec-${s.id}`, isDone = id => bestPct(st,id)!==undefined;
  const exam = weakest(exams, e=>e.id), sec = weakest(course.sections, secId);
  const examsDone = exams.filter(e=>isDone(e.id)).length, secsDone = course.sections.filter(s=>isDone(secId(s))).length;
  const sub = (done, all, next) => done===all ? `All done · practise your lowest again: ${next}` : `${done} of ${all} done · next: ${next}`;
  const icon = (name, done) => <SquareIcon name={done ? "tick" : name} tone={done ? "ok" : "brand"}/>;
  return <>
    <div style={C.label}>Get ready for your exam</div>
    <Group>
      <Row onClick={()=>chooseMode({...exam, kind:"exam"})} left={icon("clock", examsDone===exams.length)} title={exams.length===1 ? "Take the sample exam" : "Take the sample exams"} sub={sub(examsDone, exams.length, exam.name)}/>
      <Row last onClick={()=>start(sectionQuiz(course, sec))} left={icon("check", secsDone===course.sections.length)} title="Do the tests for each subsection" sub={sub(secsDone, course.sections.length, `${sec.id} ${sec.title}`)}/>
    </Group>
  </>;
}
/* The day the learner has booked the exam, with the days left. Only for people who are signed in */
function ExamDate({date, onChange, last}) {
  const course = useCourse(), today = todayStr();
  const [open, setOpen] = useState(false), [picked, setPicked] = useState(null);
  const left = date ? daysBetween(today, date) : 0;
  const title = !date ? "Add your exam date" : left<0 ? "Your exam date has passed" : left===0 ? "Your exam is today. Good luck!" : `Your exam is ${inDays(left)}`;
  const small = {flex:"1 1 0", minWidth:0, minHeight:46, padding:"0 8px"};
  const save = day => { onChange(day); setOpen(false); };
  return <>
    <Row last={last} onClick={()=>{ setPicked(date>=today ? date : null); setOpen(true); }} left={<SquareIcon name="calendar" tone="brand"/>} title={title} sub={date ? formatDay(date) : "See how many days you have left to study"}/>
    <Sheet open={open} onClose={()=>setOpen(false)} title="When is your exam?">
      <p className="exam-course" style={{textAlign:"center", color:"var(--ink2)", fontSize:15, margin:"-6px 0 8px"}}>{course.name}</p>
      <Calendar value={picked} today={today} onChange={setPicked}/>
      <p role="status" style={{textAlign:"center", fontSize:15, fontWeight:600, margin:"10px 0 2px"}}>{picked ? `${formatDay(picked, {weekday:"short", day:"numeric", month:"short", year:"numeric"})} · ${inDays(daysBetween(today, picked))}` : "Choose a day"}</p>
      <p style={{...C.small, textAlign:"center", margin:"0 0 10px"}}>The app reminds you 1 week and 3 days before</p>
      <div style={{display:"flex", gap:8}}>
        <Btn kind="plain" style={small} onClick={()=>setOpen(false)}>Cancel</Btn>
        {date && <Btn kind="danger" style={small} aria-label="Remove date" onClick={()=>save(null)}>Remove</Btn>}
        <Btn style={{...small, flex:"1.4 1 0"}} aria-label="Save date" disabled={!picked} onClick={()=>save(picked)}>{date ? "Save" : "Save date"}</Btn>
      </div>
    </Sheet>
  </>;
}
function Learn({st, up, nav, setNav, start, chooseMode, goPractice, openTerm, openFormulas}) {
  const course = useCourse(), shows = useShowsProgress();
  const ai = useAI();
  const [view, setView] = useState("full");
  const [open, setOpen] = useState({});
  const subRefs = useRef({});
  useEffect(() => { if (nav?.sub) { setView(nav.sub.startsWith("lo|")?"lo":"full"); setOpen(o=>({...o,[nav.sub]:true})); setTimeout(()=>subRefs.current[nav.sub]?.scrollIntoView({behavior:"smooth", block:"start"}), 120); } }, [nav]);

  if (nav) {
    const ch = course.syllabus.find(c=>c.ch===nav.ch), sec = ch.sections.find(s=>s.id===nav.sec);
    const [c, cs] = CH_COLORS[ch.ch];
    const items = view==="full" ? sec.subsections.map(s=>({key:`${sec.id}|${s.id}`, title:`${s.id.replace(" Intro","")} ${s.title}`, body:s.content, readable:true, sub:s}))
                                : sec.loAnswers.map(l=>({key:`lo|${l.id}`, title:l.q, tag:l.id, body:l.a}));
    const readN = sec.subsections.filter(s=>st.read[`${sec.id}|${s.id}`]).length;
    const mini = course.sectionQuiz[sec.id], formulas = (course.formulas||[]).flatMap(g=>g.items).filter(f=>f.sec===sec.id).length;
    return (
      <div className="read">
        <NavBar title={`${sec.id} ${sec.title}`} onBack={()=>setNav(null)} backLabel="Learn"/>
        <div style={{...C.pad, paddingTop:18}}>
          <Pill color={c} bg={cs}>Section {sec.id}</Pill>
          <h1 style={{...C.h1, fontSize:28, margin:"10px 0 4px"}}>{sec.title}</h1>
          {shows && <><div style={C.small}>{readN} of {sec.subsections.length} topics read</div>
          <div style={{marginTop:10}}><Bar pct={readN/sec.subsections.length*100} color={c}/></div></>}

          <div style={C.label}>Learning objectives</div>
          <Group style={{padding:"6px 16px"}}>
            {sec.los.map((lo,i) => { const m=lo.match(/^([A-Za-z]+-\S+)\s+\((K\d)\)\s+(.*)$/); return (
              <div key={i} style={{display:"flex", gap:12, alignItems:"flex-start", padding:"12px 0", borderTop:i?"1px solid var(--sep)":"none"}}>
                <span style={{flex:"none", width:34, height:24, borderRadius:"calc(var(--rk, 1) * 12px)", background:cs, color:c, fontSize:12, fontWeight:750, display:"flex", alignItems:"center", justifyContent:"center", marginTop:1}}>{m?m[2]:""}</span>
                <div style={{fontSize:15, lineHeight:1.45}}><div style={{fontSize:12, color:"var(--ink3)", fontWeight:650, marginBottom:1}}>{m?m[1]:""}</div>{m?m[3]:lo}</div>
              </div>);})}
          </Group>
          {mini.length>0 && <Btn kind="secondary" style={{marginTop:12}} onClick={()=>start(sectionQuiz(course, sec))}>Section questions · {mini.length}</Btn>}
          {formulas>0 && <Btn kind="secondary" style={{marginTop:10}} onClick={()=>openFormulas(nav)}>Formulas for this section · {formulas}</Btn>}

          <div style={{margin:"22px 0 12px"}}><Segmented value={view} onChange={setView} options={[["full","Topics"],["lo","Summary"]]}/></div>
          {items.map(it => {
            const isOpen = open[it.key], isRead = st.read[it.key];
            return (
              <div key={it.key} ref={el=>subRefs.current[it.key]=el} style={{...C.card, marginBottom:10, overflow:"hidden", scrollMarginTop:"calc(var(--top, 0px) + 70px)"}}>
                <div style={{display:"flex", alignItems:"center", paddingRight:it.sub&&canListen?12:0}}>
                <button onClick={()=>setOpen(o=>({...o,[it.key]:!o[it.key]}))} aria-expanded={!!isOpen} style={{display:"flex", flex:1, minWidth:0, textAlign:"left", alignItems:"center", gap:12, padding:"14px 16px", minHeight:56}}>
                  {shows && it.readable && <span style={{width:24, height:24, borderRadius:"calc(var(--rk, 1) * 12px)", flex:"none", display:"flex", alignItems:"center", justifyContent:"center", background:isRead?"var(--ok)":"transparent", border:isRead?"none":"2px solid var(--sep)"}}>{isRead && <Icon name="tick" size={15} color="#fff" stroke={3}/>}</span>}
                  <div style={{flex:1}}>
                    {it.tag && <div style={{fontSize:12, fontWeight:700, color:c, marginBottom:2}}>{it.tag}</div>}
                    <div style={{fontSize:16, fontWeight:600}}>{it.title}</div>
                  </div>
                  <span style={{transform:isOpen?"rotate(90deg)":"none", transition:"transform .2s", display:"flex"}}><Icon name="chev" size={18} color="var(--ink3)"/></span>
                </button>
                {it.sub && <ListenButton ch={ch} sec={sec} sub={it.sub}/>}
                </div>
                {isOpen && (
                  <div style={{padding:"0 16px 16px", fontSize:16, lineHeight:1.6, color:"var(--ink2)", animation:"fade .2s"}}>
                    <RichText text={it.body}/>
                    <Btn kind="secondary" style={{marginTop:16, minHeight:46}} onClick={()=>ai.open(topicAbout(sec, it))}><AskLabel>Ask AI about this topic</AskLabel></Btn>
                    {shows && <div style={{display:"flex", gap:10, marginTop:10}}>
                      {it.readable && <Btn kind={isRead?"plain":"ok"} style={{minHeight:44, fontSize:15}} onClick={()=>up(p=>{const r={...p.read}; if(isRead) delete r[it.key]; else r[it.key]=true; return {read:r};})}>{isRead?"Mark as unread":"Mark as read"}</Btn>}
                      <Btn kind="plain" style={{minHeight:44, fontSize:15, width:it.readable?"auto":"100%", flex:"none", padding:"0 14px"}} aria-label="Bookmark" onClick={()=>up(()=>({bookmark:{ch:ch.ch, sec:sec.id, sub:it.key, label:it.title}}))}>
                        <Icon name="bookmark" size={20} color={st.bookmark?.sub===it.key?"var(--warn)":"var(--ink2)"}/>
                      </Btn>
                    </div>}
                  </div>
                )}
              </div>
            );
          })}

          <KeywordBlock ch={ch} openTerm={openTerm} focus={nav.keywords}/>
          <SectionPager sec={sec} setNav={setNav}/>
        </div>
      </div>
    );
  }

  return (
    <div>
      <LearnHero st={st} setNav={setNav} start={start} goPractice={goPractice}/>
      <div style={C.pad}>
        {(shows || course.formulas) && <Group style={{marginTop:14}}>
          {shows && <ExamDate date={st.examDate} onChange={examDate=>up(()=>({examDate, examReminded:reminderKey(examDate)}))} last={!course.formulas}/>}
          {course.formulas && <Row last onClick={()=>openFormulas()} left={<SquareIcon name="calc" tone="brand"/>} title="Formulas with examples" sub={`${course.formulas.flatMap(g=>g.items).length} formulas for the calculation questions`}/>}
        </Group>}
        {shows && !!reminderStage(st.examDate) && <ExamTasks st={st} start={start} chooseMode={chooseMode}/>}
        <div className="grid3">
        {course.syllabus.map(ch => {
          const [c, cs] = CH_COLORS[ch.ch];
          const subs = ch.sections.flatMap(s=>s.subsections.map(x=>`${s.id}|${x.id}`)), rn = subs.filter(k=>st.read[k]).length;
          return (
            <div key={ch.ch}>
              <div style={{display:"flex", alignItems:"center", gap:12, margin:"20px 4px 10px"}}>
                {shows ? <Ring pct={rn/subs.length*100} size={44} stroke={5} color={c}><span style={{fontSize:13}}>{ch.ch}</span></Ring> : <Badge size={44} color={c} bg={cs}>{ch.ch}</Badge>}
                <div style={{flex:1}}>
                  <div style={{fontFamily:"var(--disp)", fontSize:21, fontWeight:700, lineHeight:1.2}}>{ch.chTitle}</div>
                  <div style={C.small}>{ch.time} · {shows ? `${rn}/${subs.length} topics read` : `${subs.length} topics`}</div>
                </div>
                <ListenButton ch={ch}/>
              </div>
              <Group>
                {ch.sections.map((s,i) => {
                  const r = s.subsections.filter(x=>st.read[`${s.id}|${x.id}`]).length, done = r===s.subsections.length;
                  return <Row key={s.id} onClick={()=>setNav({ch:ch.ch, sec:s.id})} last={i===ch.sections.length-1}
                    left={<div style={{width:36, height:36, borderRadius:"calc(var(--rk, 1) * 10px)", background:done?c:cs, color:done?"#fff":c, fontSize:13, fontWeight:800, display:"flex", alignItems:"center", justifyContent:"center"}}>{done?<Icon name="tick" size={18} stroke={3}/>:s.id}</div>}
                    title={s.title} sub={`${s.los.length} learning objective${s.los.length===1?"":"s"} · ${shows ? `${r}/${s.subsections.length} read` : `${s.subsections.length} topic${s.subsections.length===1?"":"s"}`}`}/>;
                })}
              </Group>
            </div>
          );
        })}
        </div>
      </div>
    </div>
  );
}

/* ═════════════ Practice ═════════════ */
const SquareIcon = ({name, tone}) => <div style={{width:40, height:40, flex:"none", borderRadius:"calc(var(--rk, 1) * 12px)", background:`var(--${tone}-soft)`, display:"flex", alignItems:"center", justifyContent:"center"}}><Icon name={name} size={22} color={`var(--${tone})`}/></div>;
function dailyQuiz(course, st) {
  const own = Object.values(course.sectionQuiz).flat(), miss = shuffle(st.mistakes.map(id=>course.pool[id]).filter(Boolean)).slice(0,5);
  const rest = shuffle(own.filter(q=>!miss.includes(q))).slice(0,12-miss.length);
  return {title:"Daily quiz", questions:shuffle([...miss,...rest]), mode:"practice", seconds:null, kind:"daily", key:Date.now()};
}
function Practice({st, start, chooseMode, openSec, setOpenSec}) {
  const course = useCourse(), shows = useShowsProgress();
  const full = course.exams.filter(e=>e.minutes), short = course.exams.filter(e=>!e.minutes);
  const own = Object.values(course.sectionQuiz).flat(), missed = st.mistakes.map(id=>course.pool[id]).filter(Boolean);
  return (
    <div>
      <LargeTitle title="Practice" kicker={`${course.code} · ${course.name}`}/>
      <div style={C.pad} className="grid2 practice">
        <div style={{gridArea:"a"}}>
        <div style={C.label}>Official ISTQB sample exams</div>
        {full.map(e => { const last = st.scores[e.id]?.[0]; return (
          <button key={e.id} className="press" onClick={()=>chooseMode({...e, kind:"exam"})} style={{display:"flex", alignItems:"center", gap:14, width:"100%", textAlign:"left", padding:full.length>2?"12px 18px":18, marginBottom:10, borderRadius:"calc(var(--rk, 1) * 20px)", background:"var(--panel)", color:"#fff"}}>
            <div style={{flex:1}}>
              <div style={{fontFamily:"var(--disp)", fontSize:full.length>2?20:26, fontWeight:600, marginBottom:4}}>{e.name}</div>
              <div style={{fontSize:14, opacity:.85}}>{e.questions.length} questions · {e.points} points · {e.minutes} min</div>
              <div style={{fontSize:14, opacity:.85}}>Answers shown when you finish</div>
            </div>
            {!shows ? <Icon name="chev" size={20}/> : <Ring pct={last?.pct||0} size={full.length>2?52:62} stroke={6} color="var(--accent)" track="rgba(127,127,127,.35)"><span style={{fontSize:last?15:11, textAlign:"center", lineHeight:1.1, opacity:last?1:.75}}>{last?`${last.pct}%`:<>Not<br/>taken</>}</span></Ring>}
          </button>); })}
        {short.length>0 && <Group>{short.map((e,i) => { const last = st.scores[e.id]?.[0]; return <Row key={e.id} onClick={()=>chooseMode({...e, kind:"exam"})} last={i===short.length-1} left={<SquareIcon name="check" tone="brand"/>} title={e.name} sub={`${e.questions.length} questions${last?` · last ${last.pct}%`:""} · answers when you finish`}/>; })}</Group>}

        <div style={C.label}>Quick sessions</div>
        <Group>
          <Row onClick={()=>start(dailyQuiz(course, st))} left={<SquareIcon name="target" tone="ok"/>}
            title="Daily quiz" sub={st.daily[todayStr()]!==undefined?`Done today · ${st.daily[todayStr()]}% · tap for another round`:"12 mixed questions · explanations after each"}/>
          <Row onClick={()=>start({title:"Quick quiz", questions:shuffle(own).slice(0,20), mode:"exam", seconds:30*60, kind:"quick", reshuffle:true, key:Date.now()})}
            left={<SquareIcon name="clock" tone="warn"/>} title="Quick quiz" sub="20 section questions · 30 min · answers at the end"/>
          <Row last onClick={missed.length?()=>start({title:"Review mistakes", questions:shuffle(missed), mode:"practice", seconds:null, kind:"mistakes", key:Date.now()}):undefined}
            left={<SquareIcon name="retry" tone="bad"/>} title="My mistakes" sub={missed.length?`${missed.length} question${missed.length===1?"":"s"} to review`:"No mistakes saved yet"} chevron={!!missed.length}/>
        </Group>
        </div>

        <div style={{gridArea:"b"}}>
        <div style={C.label}>Questions by section</div>
        {course.syllabus.map(ch => {
          const [c,cs] = CH_COLORS[ch.ch], on = !!openSec[ch.ch], subs = course.sections.filter(s=>s.ch===ch.ch);
          const n = subs.reduce((a,s)=>a+course.sectionQuiz[s.id].length, 0), done = subs.filter(s=>lastPct(st,`sec-${s.id}`)!==undefined).length;
          return (
            <Group key={ch.ch} style={{marginBottom:10}}>
              <h3><button aria-expanded={on} onClick={()=>setOpenSec(o=>({...o,[ch.ch]:!o[ch.ch]}))} style={{display:"flex", alignItems:"center", gap:12, width:"100%", minHeight:64, padding:"12px 16px", textAlign:"left"}}>
                <span style={{width:40, height:40, flex:"none", borderRadius:"calc(var(--rk, 1) * 12px)", background:cs, color:c, fontFamily:"var(--disp)", fontSize:20, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center"}}>{ch.ch}</span>
                <span style={{flex:1, minWidth:0}}>
                  <span style={{display:"block", fontSize:16, fontWeight:600}}>{ch.chTitle}</span>
                  <span style={{display:"block", fontSize:13, fontWeight:400, color:"var(--ink2)", marginTop:2}}>{n} questions{shows && ` · ${done} of ${subs.length} subsections practised`}</span>
                </span>
                <span style={{transform:on?"rotate(90deg)":"none", transition:"transform .2s", display:"flex"}}><Icon name="chev" size={18} color="var(--ink3)"/></span>
              </button></h3>
              {on && <div style={{borderTop:"1px solid var(--sep)"}}>{subs.map((s,i) => {
                const p = lastPct(st,`sec-${s.id}`), b = bestPct(st,`sec-${s.id}`);
                return <Row key={s.id} onClick={()=>start(sectionQuiz(course, s))} last={i===subs.length-1}
                  left={shows ? <Ring pct={p||0} size={40} stroke={4} color={c} track={cs}><span style={{fontSize:12, color:c}}>{s.id}</span></Ring> : <Badge size={40} color={c} bg={cs}>{s.id}</Badge>}
                  title={s.title} sub={`${course.sectionQuiz[s.id].length} questions${b!==undefined?` · best ${b}% · last ${p}%`:""}`}/>;
              })}</div>}
            </Group>);
        })}
        <p style={{...C.small, margin:"10px 4px 0"}}>Written for this app from the syllabus, not by ISTQB. You see the explanation after each question.</p>
        </div>
      </div>
    </div>
  );
}
const ModeButton = ({icon, tone, title, sub, onClick}) => (
  <button className="press" onClick={onClick} style={{...C.card, display:"flex", gap:14, alignItems:"center", width:"100%", textAlign:"left", padding:16, marginBottom:10}}>
    <SquareIcon name={icon} tone={tone}/>
    <div style={{flex:1}}><div style={{fontSize:17, fontWeight:650}}>{title}</div><div style={C.small}>{sub}</div></div>
    <Icon name="chev" size={18} color="var(--ink3)"/>
  </button>
);
/* Official exams never show answers during the exam */
function ModeSheet({set, onClose, start, st}) {
  if (!set) return null;
  const mins = set.minutes, pts = set.questions.reduce((a,q)=>a+q.pts,0);
  const hist = st.scores[set.id]||[];
  const go = (mode, timed) => start({title:set.name, questions:set.questions, mode, seconds:timed?mins*60:null, setId:set.id, kind:set.kind, passPoints:set.passPoints, source:set.source, key:Date.now()});
  return (
    <Sheet open onClose={onClose} title={set.name}>
      <div style={{textAlign:"center", ...C.small, marginBottom:16}}>{set.questions.length} questions · {pts} points{set.passPoints?` · pass with ${set.passPoints}`:""}</div>
      {hist.length>0 && <div style={{...C.card, padding:14, marginBottom:14}}>
        <div style={{fontSize:13, fontWeight:600, color:"var(--ink2)", marginBottom:8}}>Recent scores</div>
        <div style={{display:"flex", gap:6, alignItems:"flex-end", height:60}}>
          {hist.slice(0,10).reverse().map((h,i)=><div key={i} title={`${h.pct}% · ${h.date}`} style={{flex:1, height:`${Math.max(6,h.pct)}%`, borderRadius:4, background:passed(h.earned,h.max,set.passPoints)?"var(--ok)":"var(--bad)", opacity:.85}}/>)}
        </div>
      </div>}
      {set.minutes && <ModeButton icon="clock" tone="brand" title="Timed exam" sub={`${mins} min, like the real exam · answers when you finish`} onClick={()=>go("exam", true)}/>}
      <ModeButton icon="target" tone="ok" title={set.minutes?"Without time limit":"Start"} sub="No timer · answers when you finish" onClick={()=>go("exam", false)}/>
      <p style={{fontSize:12, color:"var(--ink2)", margin:"4px 4px 0", lineHeight:1.5}}>{set.source}</p>
      <Btn kind="plain" style={{marginTop:14}} onClick={onClose}>Cancel</Btn>
    </Sheet>
  );
}

/* ═════════════ Quiz flow (runner → results → review) ═════════════ */
function QuizFlow({quiz, notes, setNote, onDone, onClose, onRetry}) {
  const [phase, setPhase] = useState("run");
  const [result, setResult] = useState(null);
  const [reviewFilter, setReviewFilter] = useState("wrong");
  const [edited, setEdited] = useState({}); // notes changed in the review stay visible, even when emptied
  useEffect(() => { window.scrollTo(0,0); }, [phase]);
  const finish = (answers) => {
    const items = quiz.questions.map(q=>({q, a:answers[q.id]||[], ok:sameAns(answers[q.id], q.ans)}));
    const max = items.reduce((s,i)=>s+i.q.pts,0), earned = items.reduce((s,i)=>s+(i.ok?i.q.pts:0),0);
    const res = {items, max, earned, pct:Math.round(earned/max*100), pass:passed(earned, max, quiz.passPoints), correct:items.filter(i=>i.ok).length};
    setResult(res); onDone(res); setPhase("results");
  };
  if (phase==="run") return <Runner quiz={quiz} notes={notes} setNote={setNote} onFinish={finish} onExit={onClose}/>;
  if (phase==="results") return <Results quiz={quiz} r={result} onReview={f=>{setReviewFilter(f); setPhase("review");}} onClose={onClose} onRetry={onRetry}/>;
  const list = result.items.filter(i=>reviewFilter==="all"||!i.ok), tools = hasTools(quiz);
  return (
    <div style={C.screen}>
      <NavBar title="Review" onBack={()=>setPhase("results")} backLabel="Results"/>
      <div style={{...C.pad, paddingTop:14, paddingBottom:40}}>
        <Segmented value={reviewFilter} onChange={setReviewFilter} options={[["wrong",`Wrong (${result.items.filter(i=>!i.ok).length})`],["all",`All (${result.items.length})`]]}/>
        {list.length===0 && <div style={{textAlign:"center", padding:"50px 0", color:"var(--ink2)"}}>Nothing to review. Every answer was correct.</div>}
        {list.map(it => (
          <div key={it.q.id} style={{...C.card, padding:16, marginTop:12}}>
            <div style={{display:"flex", gap:8, alignItems:"center", marginBottom:10, flexWrap:"wrap"}}>
              <Pill color={it.ok?"var(--ok)":"var(--bad)"} bg={it.ok?"var(--ok-soft)":"var(--bad-soft)"}>{it.ok?"Correct":"Wrong"}</Pill>
              <span style={{fontSize:12, color:"var(--ink3)"}}>Q{result.items.indexOf(it)+1} · {[it.q.section, it.q.lo, `${it.q.pts} pt${it.q.pts>1?"s":""}`].filter(Boolean).join(" · ")}</span>
            </div>
            {it.q.scenario && <div style={{fontSize:14, color:"var(--ink2)", marginBottom:8}}><QText text={it.q.scenario}/></div>}
            <div style={{marginBottom:12}}>{isSectionQ(it.q) ? <SectionStem text={it.q.q} size={16}/> : <QStem text={it.q.q} size={16}/>}</div>
            {tools && (notes[it.q.id] || edited[it.q.id]) && <Note text={notes[it.q.id]||""} onChange={t=>{ setEdited(p=>({...p, [it.q.id]:true})); setNote(it.q.id, t); }}/>}
            <SelectHint need={it.q.ans.length} plain={isSectionQ(it.q)}/>
            {it.q.opts.map((o,i)=> <Option key={i} i={i} text={o} plain={isSectionQ(it.q)} multi={it.q.ans.length>1} state={it.q.ans.includes(i)?"right":it.a.includes(i)?"wrong":"idle"} disabled/>)}
            <Explain q={it.q}/>
          </div>
        ))}
        {quiz.source && <p style={{fontSize:12, color:"var(--ink2)", margin:"16px 4px 0", lineHeight:1.5}}>{quiz.source}</p>}
      </div>
    </div>
  );
}
function Option({i, text, state, onClick, disabled, multi, plain}) {
  const s = {
    idle:{bg:"var(--card)", bd:"var(--sep)", fg:"var(--ink)", dotBg:"var(--card2)", dotFg:"var(--ink2)"},
    sel:{bg:"var(--brand-soft)", bd:"var(--brand)", fg:"var(--ink)", dotBg:"var(--brand)", dotFg:"#fff"},
    right:{bg:"var(--ok-soft)", bd:"var(--ok)", fg:"var(--ink)", dotBg:"var(--ok)", dotFg:"#fff"},
    wrong:{bg:"var(--bad-soft)", bd:"var(--bad)", fg:"var(--ink)", dotBg:"var(--bad)", dotFg:"#fff"},
  }[state];
  return (
    <button className={disabled?undefined:"press"} onClick={onClick} disabled={disabled} aria-pressed={state==="sel"}
      style={{display:"flex", gap:12, alignItems:"flex-start", width:"100%", textAlign:"left", padding:"13px 14px", marginBottom:10, borderRadius:"calc(var(--rk, 1) * 14px)", border:`1.5px solid ${s.bd}`, background:s.bg, color:s.fg, fontSize:16, lineHeight:1.45, cursor:disabled?"default":"pointer", transition:"background .15s,border-color .15s"}}>
      <span style={{width:28, height:28, flex:"none", borderRadius:multi?8:14, background:s.dotBg, color:s.dotFg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:plain?400:750}}>
        {state==="right"?<Icon name="tick" size={16} stroke={3}/>:state==="wrong"?<Icon name="close" size={15} stroke={3}/>:"ABCDE"[i]}
      </span>
      <span style={{flex:1, paddingTop:2}}><QText text={text}/></span>
    </button>
  );
}
/* How many answers a question needs. With picked, it also counts the answers chosen so far. */
function SelectHint({need, picked, plain}) {
  return (
    <div style={{display:"flex", flexWrap:"wrap", alignItems:"center", gap:"4px 10px", margin:"14px 0 12px", fontSize:16, fontWeight:plain?400:700, color:"var(--brand)"}}>
      {selectText(need)}
      {need>1 && picked!==undefined && <span aria-live="polite" style={{fontSize:14, fontWeight:plain?400:600, color:"var(--ink2)"}}>{picked} of {need} selected</span>}
    </div>
  );
}
/* Official questions carry ISTQB's own rationale. The study note is always shown as a separate block. */
function Explain({q}) {
  const ai = useAI();
  if (!q.exp && !q.official) return null;
  const box = {borderRadius:"calc(var(--rk, 1) * 14px)", padding:14, marginTop:8, fontSize:15, lineHeight:1.55, color:"var(--ink2)", background:"var(--card2)"};
  const head = (t, sub) => <div style={{fontSize:13, fontWeight:700, color:"var(--ink)", marginBottom:6}}>{t}{sub && <span style={{fontWeight:500, color:"var(--ink2)"}}> · {sub}</span>}</div>;
  return (<>
    {q.exp && <div style={box}>{head(q.official?"Study note":"Explanation", q.official?"written for this app, not by ISTQB":"")}<QText text={q.exp}/></div>}
    {q.official && <div style={box}>{head("Official ISTQB rationale")}<Rationale text={q.official}/></div>}
    <Btn kind="secondary" style={{marginTop:10, minHeight:46}} onClick={()=>ai.open(questionAbout(q))}><AskLabel>Ask AI about this question</AskLabel></Btn>
  </>);
}

/* The learner's own note on a question. It is saved with the course progress, under the question's id. */
function Note({text, onChange, inputRef}) {
  return <label className="note"><span>My note</span><textarea ref={inputRef} rows={3} maxLength={4000} value={text} onChange={e=>onChange(e.target.value)} placeholder="Write a note for this question"/></label>;
}

const KEYS = ["C","(",")","⌫", "√","²","%","÷", "7","8","9","×", "4","5","6","−", "1","2","3","+", "0",".","="];
const KEY_NAMES = {C:"Clear", "⌫":"Delete last", "√":"Square root", "²":"Squared", "%":"Percent", "÷":"Divide", "×":"Multiply", "−":"Minus", "+":"Plus", "=":"Equals", ".":"Decimal point", "(":"Open bracket", ")":"Close bracket"};
const TYPED = {"*":"×", x:"×", "/":"÷", "-":"−", ",":".", Enter:"=", Backspace:"⌫", Delete:"C", c:"C"};
/* No dimmed page behind it, so the question can still be read, scrolled and answered. */
function Calculator({state, setState, onClose}) {
  const {box, translate, handle} = useDrag(true);
  useEffect(() => { box.current.focus({preventScroll:true}); }, [box]);
  const onKeyDown = e => {
    if (e.key==="Escape") { onClose(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest("header")) return;
    const k = TYPED[e.key] || e.key;
    if (KEYS.includes(k)) { e.preventDefault(); setState(s=>press(s, k)); }
  };
  return (
    <div ref={box} className="calc" role="dialog" aria-label="Calculator" tabIndex={-1} onKeyDown={onKeyDown} style={{translate}}>
      <header {...handle}>Calculator<button onClick={onClose} aria-label="Close calculator"><Icon name="close" size={18} color="var(--ink2)"/></button></header>
      <output><small style={state.error?{color:"var(--bad)"}:undefined}>{state.error || state.past}</small><b>{display(state)}</b></output>
      <div className="keys">{KEYS.map(k => <button key={k} className={k==="=" ? "press eq" : /[\d.]/.test(k) ? "press" : "press op"} aria-label={KEY_NAMES[k]} onClick={()=>setState(s=>press(s, k))} style={k==="0"?{gridColumn:"span 2"}:undefined}>{k==="²"?"x²":k}</button>)}</div>
    </div>
  );
}

function Runner({quiz, notes, setNote, onFinish, onExit}) {
  const qs = quiz.questions, practice = quiz.mode==="practice", tools = hasTools(quiz);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});
  const [flags, setFlags] = useState({});
  const [left, setLeft] = useState(quiz.seconds);
  const [grid, setGrid] = useState(false);
  const [confirm, setConfirm] = useState(null);
  const [calcOpen, setCalcOpen] = useState(false);
  const [calc, setCalc] = useState(EMPTY); // kept while the calculator is closed
  const [noteOpen, setNoteOpen] = useState({}); // by question: opened or closed with the button. Otherwise a note shows when it has text
  const noteRef = useRef(null);
  const ansRef = useRef(answers); ansRef.current = answers;
  const doneRef = useRef(false);
  const finish = () => { if (doneRef.current) return; doneRef.current = true; onFinish(ansRef.current); };
  useEffect(() => { if (!quiz.seconds) return; const t=setInterval(()=>setLeft(s=>{ if(s<=1){clearInterval(t); setTimeout(finish,0); return 0;} return s-1; }),1000); return ()=>clearInterval(t); }, []); // eslint-disable-line
  const area = useRef(null);
  useEffect(() => { area.current.scrollTop = 0; area.current.focus({preventScroll:true}); }, [idx]);
  const toggleNote = () => { setNoteOpen(o=>({...o, [q.id]:!noteShown})); if (!noteShown) setTimeout(()=>{ noteRef.current?.focus({preventScroll:true}); noteRef.current?.scrollIntoView({block:"center"}); }, 0); };
  const wheel = e => { area.current.scrollTop += e.deltaY; }; // the bars above and below scroll the question too

  const q = qs[idx], ua = answers[q.id]||[], isChecked = practice && checked[q.id];
  const plain = isSectionQ(q), weight = plain ? 400 : undefined; // undefined: the usual weight of a pill
  const hasNote = !!notes[q.id], noteShown = noteOpen[q.id] ?? hasNote;
  const need = q.ans.length, answered = Object.keys(answers).filter(k=>answers[k]?.length).length;
  const pick = i => {
    if (isChecked) return;
    let a = [...ua];
    if (need>1) { a = a.includes(i) ? a.filter(x=>x!==i) : [...a, i]; if (a.length>need) a.shift(); } else a = [i];
    setAnswers(p=>({...p, [q.id]:a}));
  };
  const optState = i => {
    if (isChecked) { if (q.ans.includes(i)) return "right"; if (ua.includes(i)) return "wrong"; return "idle"; }
    return ua.includes(i) ? "sel" : "idle";
  };
  const isLast = idx===qs.length-1;
  const next = () => { if (isLast) { if (practice) finish(); else setConfirm("finish"); } else setIdx(idx+1); };
  const fmt = s => `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
  const ok = isChecked && sameAns(ua, q.ans);

  let primary;
  if (practice && !isChecked) primary = <Btn disabled={ua.length<need} onClick={()=>setChecked(p=>({...p,[q.id]:true}))}>{ua.length<need ? selectText(need) : "Check answer"}</Btn>;
  else primary = <Btn onClick={next} kind={isLast?"ok":"primary"}>{isLast ? (practice?"See results":"Finish exam") : "Next question"}</Btn>;

  return (
    <div style={{position:"fixed", inset:0, display:"flex", flexDirection:"column", background:"var(--bg)"}}>
      <div onWheel={wheel} style={{flex:"none", background:"var(--tab)", padding:"calc(8px + env(safe-area-inset-top)) 12px 10px", borderBottom:"1px solid var(--sep)"}}>
        <div style={{display:"flex", alignItems:"center", gap:8}}>
          <button onClick={()=>setConfirm("exit")} aria-label="Exit" style={{width:44, height:44, display:"flex", alignItems:"center", justifyContent:"center", borderRadius:"calc(var(--rk, 1) * 22px)"}}><Icon name="close" size={22} color="var(--ink2)"/></button>
          <div style={{flex:1, textAlign:"center"}}>
            <div style={{fontSize:14, fontWeight:650, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>{quiz.title}</div>
            <div style={{fontSize:12, color:"var(--ink2)"}}>Question {idx+1} of {qs.length}</div>
          </div>
          {quiz.seconds ? <Pill color={left<300?"var(--bad)":"var(--ink)"} bg={left<300?"var(--bad-soft)":"var(--card2)"}><Icon name="clock" size={14}/>{fmt(left)}</Pill> : <div style={{width:44}}/>}
          <button onClick={()=>setGrid(true)} aria-label="All questions" style={{width:44, height:44, display:"flex", alignItems:"center", justifyContent:"center"}}><Icon name="grid" size={20} color="var(--ink2)"/></button>
        </div>
        <div style={{marginTop:8}}><Bar pct={(idx+1)/qs.length*100} h={6} color="var(--bar, var(--band))"/></div>
        {tools && <div className="tools">
          <button className="press" aria-pressed={calcOpen} onClick={()=>setCalcOpen(o=>!o)}><Icon name="calc" size={18}/>Calculator</button>
          <button className="press" aria-pressed={noteShown} onClick={toggleNote}><Icon name="note" size={18}/>{hasNote ? "My note" : "Add note"}</button>
        </div>}
      </div>

      <div ref={area} data-scroll tabIndex={-1} style={{flex:1, minHeight:0, overflowY:"auto", overscrollBehavior:"contain", WebkitOverflowScrolling:"touch", outline:"none"}}>
      <div key={q.id} style={{maxWidth:"var(--w)", margin:"0 auto", padding:"18px 16px 32px", animation:"fade .2s"}}>
        <div style={{display:"flex", gap:6, flexWrap:"wrap", alignItems:"center", marginBottom:12}}>
          {q.section && <Pill weight={weight}>{q.section}</Pill>}
          {q.lo && <Pill weight={weight}>{q.lo}{q.k?` · ${q.k}`:""}</Pill>}
          <Pill weight={weight} color="var(--brand)" bg="var(--brand-soft)">{q.pts} pt{q.pts>1?"s":""}</Pill>
          <button onClick={()=>setFlags(f=>({...f,[q.id]:!f[q.id]}))} aria-pressed={!!flags[q.id]} aria-label="Flag question" style={{marginLeft:"auto", minHeight:36, padding:"0 8px", display:"flex", alignItems:"center", gap:4, color:flags[q.id]?"var(--accent)":"var(--ink3)", fontSize:13, fontWeight:plain?400:600}}><Icon name="flag" size={18}/>{flags[q.id]?"Flagged":"Flag"}</button>
        </div>
        {q.scenario && <div style={{...C.card, padding:14, fontSize:15, color:"var(--ink2)", marginBottom:14, borderLeft:"4px solid var(--brand)"}}><strong style={{color:"var(--ink)"}}>Scenario. </strong><QText text={q.scenario}/></div>}
        <div style={{marginBottom:8}}>{plain ? <SectionStem text={q.q} size={18}/> : <QStem text={q.q} size={18}/>}</div>
        {tools && noteShown && <Note inputRef={noteRef} text={notes[q.id]||""} onChange={t=>{ setNoteOpen(o=>({...o, [q.id]:true})); setNote(q.id, t); }}/>}
        <SelectHint plain={plain} need={need} picked={isChecked ? undefined : ua.length}/>
        {q.opts.map((o,i)=> <Option key={i} i={i} text={o} plain={plain} multi={need>1} state={optState(i)} onClick={()=>pick(i)} disabled={isChecked}/>)}
        {isChecked && (<>
          <div style={{display:"flex", alignItems:"center", gap:10, margin:"6px 0 10px", fontSize:17, fontWeight:700, color:ok?"var(--ok)":"var(--bad)"}}>
            <span style={{width:30, height:30, borderRadius:15, background:ok?"var(--ok)":"var(--bad)", display:"flex", alignItems:"center", justifyContent:"center"}}><Icon name={ok?"tick":"close"} size={17} color="#fff" stroke={3}/></span>
            {ok ? "Correct!" : `Not quite. The answer is ${q.ans.map(a=>"ABCDE"[a]).join(" and ")}`}
          </div>
          <Explain q={q}/>
        </>)}
      </div>

      </div>

      <div onWheel={wheel} style={{flex:"none", background:"var(--tab)", borderTop:"1px solid var(--sep)", padding:"12px 16px calc(12px + env(safe-area-inset-bottom))"}}>
        <div style={{maxWidth:"calc(var(--w) - 32px)", margin:"0 auto", display:"flex", gap:10}}>
          <Btn kind="plain" style={{width:56, flex:"none", padding:0}} disabled={idx===0} onClick={()=>setIdx(idx-1)} aria-label="Previous question"><Icon name="back" size={22}/></Btn>
          {primary}
        </div>
      </div>

      {calcOpen && <Calculator state={calc} setState={setCalc} onClose={()=>setCalcOpen(false)}/>}

      <Sheet open={grid} onClose={()=>setGrid(false)} title="All questions">
        <div style={{...C.small, textAlign:"center", marginBottom:14}}>{answered} of {qs.length} answered · {Object.values(flags).filter(Boolean).length} flagged{tools && ` · ${qs.filter(x=>notes[x.id]).length} with a note`}</div>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(48px,1fr))", gap:8}}>
          {qs.map((qq,i) => { const a=answers[qq.id]?.length, ch=practice&&checked[qq.id], good=ch&&sameAns(answers[qq.id],qq.ans);
            return <button key={qq.id} onClick={()=>{setIdx(i); setGrid(false);}} style={{height:48, borderRadius:"calc(var(--rk, 1) * 12px)", fontWeight:700, fontSize:15, position:"relative",
              background:i===idx?"var(--brand)":ch?(good?"var(--ok-soft)":"var(--bad-soft)"):a?"var(--brand-soft)":"var(--card)", color:i===idx?"var(--brand-ink)":ch?(good?"var(--ok)":"var(--bad)"):a?"var(--brand)":"var(--ink2)", border:"1px solid var(--sep)"}}>
              {i+1}{flags[qq.id] && <span style={{position:"absolute", top:4, right:5, width:7, height:7, borderRadius:4, background:"var(--accent)"}}/>}{tools && notes[qq.id] && <span role="img" aria-label="has a note" style={{position:"absolute", bottom:3, right:4, display:"flex"}}><Icon name="note" size={12}/></span>}
            </button>; })}
        </div>
        {!practice && <Btn kind="ok" style={{marginTop:18}} onClick={()=>{setGrid(false); setConfirm("finish");}}>Finish exam</Btn>}
      </Sheet>
      <Confirm open={confirm==="exit"} title="Leave this session?" text={`Your answers in this session will not be saved.${tools?" Your notes stay saved.":""}`} ok="Leave" danger onOk={onExit} onCancel={()=>setConfirm(null)}/>
      <Confirm open={confirm==="finish"} title="Finish the exam?" text={answered<qs.length?`You have ${qs.length-answered} unanswered question${qs.length-answered===1?"":"s"}.`:"You've answered every question."} ok="Finish" onOk={()=>{setConfirm(null); finish();}} onCancel={()=>setConfirm(null)}/>
    </div>
  );
}

function Results({quiz, r, onReview, onClose, onRetry}) {
  const pass = r.pass;
  const bySec = {};
  r.items.forEach(i => { const s=i.q.section||"Other"; bySec[s] = bySec[s]||{pts:0,earned:0}; bySec[s].pts+=i.q.pts; if(i.ok) bySec[s].earned+=i.q.pts; });
  const showPass = quiz.kind==="quick" || !!quiz.passPoints;
  const mark = quiz.passPoints ? `pass mark ${quiz.passPoints} points` : "pass mark 65%";
  return (
    <div style={{...C.screen, padding:"calc(20px + env(safe-area-inset-top)) 16px calc(30px + env(safe-area-inset-bottom))"}}>
      <div style={{display:"flex", justifyContent:"flex-end"}}><button onClick={onClose} style={{color:"var(--brand)", fontSize:17, fontWeight:600, minHeight:44, padding:"0 6px"}}>Done</button></div>
      <div style={{textAlign:"center", animation:"up .35s ease"}}>
        <div style={{fontSize:15, fontWeight:600, color:"var(--ink2)", marginBottom:14}}>{quiz.title}</div>
        <div style={{display:"flex", justifyContent:"center"}}>
          <Ring pct={r.pct} size={168} stroke={14} color={showPass?(pass?"var(--ok)":"var(--bad)"):"var(--brand)"}><div><div style={{fontSize:44, fontWeight:800, letterSpacing:-1}}>{r.pct}%</div><div style={{fontSize:13, color:"var(--ink2)", fontWeight:600}}>{r.earned} of {r.max} pts</div></div></Ring>
        </div>
        <h1 style={{...C.h1, fontSize:28, marginTop:18}}>{showPass ? (pass?"You passed!":"Not yet, keep going") : r.pct>=80?"Great work!":r.pct>=50?"Good progress":"Keep practising"}</h1>
        <p style={{...C.small, fontSize:15, marginTop:6}}>{r.correct} of {r.items.length} questions correct{showPass?` · ${mark}`:""}</p>
      </div>
      {Object.keys(bySec).length>1 && (<>
        <div style={C.label}>By topic</div>
        <div style={{...C.card, padding:"6px 16px"}}>
          {Object.entries(bySec).map(([s,d],i) => { const p=Math.round(d.earned/d.pts*100), ok=d.earned/d.pts>=PASS; return (
            <div key={s} style={{padding:"12px 0", borderTop:i?"1px solid var(--sep)":"none"}}>
              <div style={{display:"flex", justifyContent:"space-between", fontSize:15, marginBottom:6, gap:8}}><span>{s}</span><span style={{fontWeight:700, color:ok?"var(--ok)":"var(--bad)"}}>{p}%</span></div>
              <Bar pct={p} color={ok?"var(--ok)":"var(--bad)"}/>
            </div>); })}
        </div>
      </>)}
      <div style={{display:"grid", gap:10, marginTop:22}}>
        {r.correct<r.items.length && <Btn onClick={()=>onReview("wrong")}>Review {r.items.length-r.correct} wrong answer{r.items.length-r.correct===1?"":"s"}</Btn>}
        <Btn kind="secondary" onClick={()=>onReview("all")}>Review all answers</Btn>
        <Btn kind="plain" onClick={onRetry}>Try again</Btn>
      </div>
    </div>
  );
}

/* ═════════════ Formulas ═════════════ */
const ReferenceSwitch = ({view, setView}) => useCourse().formulas ? <div style={{padding:"12px 0 4px"}}><Segmented value={view} onChange={setView} options={[["terms","Glossary"],["formulas","Formulas"]]}/></div> : null;
function Formulas({view, setView, jump, onBack, openSection}) {
  const course = useCourse(), target = useRef(null);
  const first = jump && course.formulas.flatMap(g=>g.items).find(f=>f.sec===jump.sec)?.id;
  useEffect(() => { if (first) setTimeout(()=>target.current?.scrollIntoView({block:"start"}), 60); }, [first]);
  const seen = id => { const e = course.exams.find(e=>e.questions.some(q=>q.id===id)); return `${e.name}, question ${e.questions.findIndex(q=>q.id===id)+1}`; };
  return (
    <div className="read">
      <LargeTitle title="Formulas"/>
      <div style={C.pad}>
        <ReferenceSwitch view={view} setView={setView}/>
        {jump && <button onClick={onBack} style={{display:"flex", alignItems:"center", minHeight:44, color:"var(--brand)", fontSize:16, fontWeight:600}}><Icon name="back" size={20}/>Back to section {jump.sec}</button>}
        <p style={{...C.small, margin:"10px 4px 0"}}>The examples are written for this app, not by ISTQB.</p>
        {course.formulas.map(g => <section key={g.group}>
          <h2 style={C.label}>{g.group}</h2>
          {g.note && <p style={{...C.small, margin:"-2px 4px 10px"}}>{g.note}</p>}
          {g.items.map(x => (
            <article key={x.id} className="formula" ref={x.id===first?target:undefined}>
              <h3>{x.name}</h3>
              <div className="rule">{x.f.map(f => <div key={f.name}><span>{f.name} =</span>{f.line ? <span>{f.line}</span> : <span className="frac"><span>{f.top}</span><span>{f.bottom}</span></span>}{f.after && <span>{f.after}</span>}</div>)}</div>
              {x.vars && <dl>{x.vars.map(([a,b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>}
              <div className="example"><h4>Example</h4><p>{x.given}</p><ol>{x.steps.map(t => <li key={t}>{t}</li>)}</ol><p><b>{x.result}</b></p></div>
              {x.tip && <p className="tip"><b>Good to know:</b> {x.tip}</p>}
              {x.q && <p className="tip"><b>Used in the official exams:</b> {x.q.map(seen).join("; ")}</p>}
              <button onClick={()=>openSection(x.sec)} style={{color:"var(--brand)", fontSize:15, fontWeight:600, minHeight:44, marginBottom:-10}}>Read section {x.sec}</button>
            </article>))}
        </section>)}
      </div>
    </div>
  );
}

/* ═════════════ Glossary ═════════════ */
function Glossary({view, setView, jump, onBack}) {
  const terms = useCourse().glossary;
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(()=>jump ? {[jump.term[0].toUpperCase()]:true} : {});
  const target = useRef(null);
  useEffect(() => { if (jump) setTimeout(()=>target.current?.scrollIntoView({block:"center"}), 60); }, [jump]);
  const list = useMemo(() => { const s=q.trim().toLowerCase(); return terms.filter(g=>!s||g.term.toLowerCase().includes(s)).sort((a,b)=>a.term.localeCompare(b.term)); }, [q, terms]);
  const groups = list.reduce((a,g)=>{ const l=g.term[0].toUpperCase(); (a[l]=a[l]||[]).push(g); return a; },{});
  const searching = !!q.trim();
  return (
    <div className="read">
      <LargeTitle title="Glossary"/>
      <div style={C.pad}><ReferenceSwitch view={view} setView={setView}/></div>
      <div style={{...C.pad, position:"sticky", top:"var(--head, var(--top, 0px))", zIndex:10, background:"var(--bg)", paddingTop:8, paddingBottom:8}}>
        {jump && <button onClick={onBack} style={{display:"flex", alignItems:"center", minHeight:44, color:"var(--brand)", fontSize:16, fontWeight:600}}><Icon name="back" size={20}/>Back to {jump.from.sec} keywords</button>}
        <label style={{display:"flex", alignItems:"center", gap:8, background:"var(--card2)", borderRadius:"calc(var(--rk, 1) * 12px)", padding:"0 12px", minHeight:44}}>
          <Icon name="search" size={18} color="var(--ink3)"/>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search terms" aria-label="Search glossary" style={{flex:1, border:0, background:"none", fontSize:16, outline:"none", minHeight:44}}/>
          {q && <button onClick={()=>setQ("")} aria-label="Clear search" style={{color:"var(--ink3)"}}><Icon name="close" size={16}/></button>}
        </label>
      </div>
      <div style={C.pad}>
        {list.length===0 && <div style={{textAlign:"center", color:"var(--ink2)", padding:"40px 0"}}>No terms match “{q}”.</div>}
        {Object.entries(groups).map(([l, items]) => { const on = searching || !!open[l]; return (
          <Group key={l} style={{marginTop:10}}>
            <h2><button disabled={searching} aria-expanded={on} onClick={()=>setOpen(o=>({...o,[l]:!o[l]}))} style={{display:"flex", alignItems:"center", gap:14, width:"100%", minHeight:56, padding:"8px 16px", textAlign:"left"}}>
              <span style={{width:36, height:36, flex:"none", borderRadius:"calc(var(--rk, 1) * 10px)", background:"var(--brand-soft)", color:"var(--brand)", fontSize:18, fontWeight:750, display:"flex", alignItems:"center", justifyContent:"center"}}>{l}</span>
              <span style={{flex:1}}/>
              {!searching && <span style={{transform:on?"rotate(90deg)":"none", transition:"transform .2s", display:"flex"}}><Icon name="chev" size={18} color="var(--ink3)"/></span>}
            </button></h2>
            {on && items.map(g => (
              <div key={g.term} ref={g.term===jump?.term?target:undefined} data-term aria-current={g.term===jump?.term||undefined} style={{padding:"13px 16px", borderTop:"1px solid var(--sep)", background:g.term===jump?.term?"var(--brand-soft)":"none"}}>
                <div style={{fontSize:16, fontWeight:600}}>{g.term}</div>
                <div style={{fontSize:15, color:"var(--ink2)", marginTop:4, lineHeight:1.5}}>{g.def}</div>
              </div>))}
          </Group>); })}
      </div>
    </div>
  );
}

/* ═════════════ Ask AI ═════════════ */
const AskLabel = ({children}) => <span style={{display:"inline-flex", alignItems:"center", gap:8}}><Icon name="ask" size={20}/>{children}</span>;
function AskBox({onSend, busy, onStop, placeholder, inset, autoFocus}) {
  const [text, setText] = useState("");
  const send = () => { const t = text.trim(); if (!t || busy) return; setText(""); onSend(t); };
  return (
    <form className={inset?"ask in":"ask"} onSubmit={e=>{e.preventDefault(); send();}}>
      <textarea id="ask-text" rows={1} value={text} autoFocus={autoFocus} maxLength={2000} placeholder={placeholder} aria-label="Your question" onChange={e=>setText(e.target.value)}
        onKeyDown={e=>{ if (e.key==="Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } }}/>
      {busy ? <button key="stop" type="button" onClick={onStop} aria-label="Stop"><Icon name="stop" size={20}/></button>
            : <button key="send" type="submit" disabled={!text.trim()} aria-label="Send"><Icon name="send" size={20} stroke={2.4}/></button>}
    </form>
  );
}
const FOLLOW_UPS = ["Explain it more simply", "Give me a real example", "Ask me a question to test me"];
const startersFor = about => about.id?.startsWith("q-") ? ["Why is this the right answer?", "Why are the other options wrong?", "What should I study for this?"] : FOLLOW_UPS;
/* The website's way to ask: copy the question with its study notes, then paste it into any AI chat */
function CopiedQuestion({about, text, onBack}) {
  const ai = useAI(), prompt = useMemo(() => ai.promptFor(about, text), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [copied, setCopied] = useState(null);
  const copy = () => copyText(prompt).then(setCopied);
  useEffect(() => { copy(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (<>
    <div className="said">{text}</div>
    <div aria-live="polite" style={{margin:"18px 0"}}>
      {copied===false ? <>
        <p style={{marginBottom:10}}>Your browser didn’t allow copying. Select all the text below and copy it yourself.</p>
        <textarea readOnly value={prompt} aria-label="Question to copy" onFocus={e=>e.target.select()} style={{width:"100%", height:140, padding:12, borderRadius:"calc(var(--rk, 1) * 14px)", border:"1px solid var(--sep)", background:"var(--card)", fontSize:14}}/>
      </> : <p style={{fontWeight:650}}>{copied ? "Your question is copied" : "Copying your question"}</p>}
      <p style={{marginTop:6, color:"var(--ink2)"}}>Open your AI chat, paste the text and send it. It includes the study notes and your scores in this course, so the answer fits what you are learning.</p>
    </div>
    <a href="https://claude.ai/new" target="_blank" rel="noopener noreferrer" className="press" style={{display:"flex", alignItems:"center", justifyContent:"center", minHeight:50, borderRadius:"calc(var(--rk, 1) * 26px)", background:"var(--btn)", color:"var(--btn-ink)", fontSize:16, fontWeight:600, textDecoration:"none"}}>Open Claude</a>
    <p style={{...C.small, textAlign:"center", margin:"10px 0"}}>You need your own account. Any other AI chat works too.</p>
    <Btn kind="secondary" style={{marginBottom:10}} onClick={copy}>Copy again</Btn>
    <Btn kind="plain" style={{marginBottom:10}} onClick={onBack}>Ask something else</Btn>
  </>);
}
function CopyChat({about}) {
  const [text, setText] = useState(null);
  if (text) return <CopiedQuestion about={about} text={text} onBack={()=>setText(null)}/>;
  return (<>
    <div className="chips" style={{margin:"0 0 18px"}}>{startersFor(about).map(t => <button key={t} className="press" onClick={()=>setText(t)}>{t}</button>)}</div>
    <AskBox inset onSend={setText} placeholder="Ask your question"/>
    <p style={{...C.small, textAlign:"center", margin:"8px 0 12px"}}>We copy your question for your own AI chat. AI can be wrong. Check key points in the syllabus.</p>
  </>);
}
function Chat({about}) {
  const ai = useAI(), chat = ai.chats[about.id], mine = ai.busy?.id===about.id, end = useRef(null);
  const messages = chat?.messages || [], n = messages.length;
  useEffect(() => { if (n) end.current?.scrollIntoView({block:"end"}); }, [n, mine]);
  const send = t => ai.ask(chat || about, t);
  const starters = startersFor(about);
  return (<>
    <div aria-live="polite" aria-busy={mine}>
      {messages.map((m,i) => m.role==="user" ? <div key={i} className="said">{m.text}</div> : (
        <div key={i} className="answer" style={{color:m.error?"var(--bad)":"var(--ink)"}}>
          {m.text ? <RichText text={m.text}/> : mine && <div className="dots" role="status" aria-label="Claude is thinking"><i/><i/><i/></div>}
          {m.cut && <p style={{...C.small, marginTop:6}}>This answer stopped early. Ask “continue” for the rest.</p>}
        </div>))}
    </div>
    {!mine && <div className="chips" style={{margin:"18px 0"}}>{(n?FOLLOW_UPS:starters).map(t => <button key={t} className="press" disabled={!!ai.busy} onClick={()=>send(t)}>{t}</button>)}</div>}
    <div ref={end} style={{position:"sticky", bottom:"var(--ask-bottom, 0px)", background:"var(--bg)", padding:"10px 0 12px", scrollMarginBottom:"var(--ask-bottom, 0px)"}}>
      <AskBox inset busy={!!ai.busy} onStop={ai.stop} onSend={send} placeholder={n?"Ask a follow-up":"Ask your question"}/>
      <p style={{...C.small, textAlign:"center", marginTop:8}}>AI can be wrong. Check key points in the syllabus.</p>
    </div>
  </>);
}
function AskSheet({about, onClose}) {
  return <Sheet open={!!about} onClose={onClose} title="Ask AI">
    {about && <>
      <p style={{marginTop:6, background:"var(--card)", borderRadius:"calc(var(--rk, 1) * 16px)", padding:"12px 16px", fontSize:15, color:"var(--ink2)"}}>{about.title}</p>
      <div style={{height:16}}/>
      {aiCanRun() ? <Chat about={about}/> : <CopyChat about={about}/>}
      <Btn kind="plain" onClick={onClose}>Close</Btn>
    </>}
  </Sheet>;
}
function Ask({st, chatId, setChatId}) {
  const course = useCourse(), ai = useAI();
  const [clear, setClear] = useState(false);
  const [copying, setCopying] = useState(null), inClaude = aiCanRun();
  const chat = ai.chats[chatId];
  if (chat && inClaude) return (
    <div className="read ask-page">
      <NavBar title={chat.title} onBack={()=>setChatId(null)} backLabel="Ask AI" right={<button aria-label="Delete this chat" onClick={()=>{ setChatId(null); ai.remove([chat.id]); }} style={{width:44, height:44, display:"flex", alignItems:"center", justifyContent:"center"}}><Icon name="trash" size={20} color="var(--ink2)"/></button>}/>
      <div style={{...C.pad, paddingTop:8}}><Chat about={chat}/></div>
    </div>
  );
  const start = t => { if (!inClaude) { setCopying(t); return; } const id = `c-${Date.now()}`; ai.ask({id}, t); setChatId(id); };
  const recent = Object.values(ai.chats).filter(c=>c.courseId===course.id).sort((a,b)=>b.at-a.at);
  const weak = course.sections.map(s=>({s, p:lastPct(st,`sec-${s.id}`)})).filter(x=>x.p!==undefined && x.p<80).sort((a,b)=>a.p-b.p)[0]?.s;
  const ideas = ["What should I study next?", weak && `Help me with ${weak.id} ${weak.title}`, ...(course.askIdeas||[])].filter(Boolean);
  return (
    <div className="read">
      <LargeTitle title="Ask AI" kicker={`${course.code} · ${course.name}`}>
        <div style={{marginTop:12}}><AskBox busy={!!ai.busy} onStop={ai.stop} onSend={start} placeholder="Ask about any topic"/></div>
      </LargeTitle>
      <div style={C.pad}>
        <div style={C.label}>Try asking</div>
        <div className="chips">{ideas.map(t => <button key={t} className="press" disabled={!!ai.busy} onClick={()=>start(t)}>{t}</button>)}</div>
        {inClaude && recent.length>0 && <>
          <div style={{display:"flex", alignItems:"baseline", justifyContent:"space-between", gap:12}}>
            <h2 style={C.label}>Your questions</h2>
            <button onClick={()=>setClear(true)} style={{color:"var(--bad)", fontSize:15, fontWeight:600, minHeight:44, padding:"0 4px"}}>Delete all</button>
          </div>
          <Group>{recent.map((c,i) => (
            <div key={c.id} style={{display:"flex", alignItems:"center", borderTop:i?"1px solid var(--sep)":"none"}}>
              <div style={{flex:1, minWidth:0}}><Row title={c.title} sub={c.sec?`Section ${c.sec}`:undefined} last onClick={()=>setChatId(c.id)}/></div>
              <button aria-label={`Delete “${c.title}”`} onClick={()=>ai.remove([c.id])} style={{width:48, height:48, flex:"none", display:"flex", alignItems:"center", justifyContent:"center"}}><Icon name="trash" size={19} color="var(--ink3)"/></button>
            </div>))}</Group>
          <Confirm open={clear} title="Delete all your questions?" text="This deletes every question and answer saved for this course. It can't be undone." ok="Delete" danger onCancel={()=>setClear(false)} onOk={()=>{ ai.remove(recent.map(c=>c.id)); setClear(false); }}/>
        </>}
        <p style={{...C.small, marginTop:20}}>{inClaude
          ? "Claude answers from this app’s study notes and can see your scores here. Answers use your own Claude plan, and AI can be wrong, so check key points in the syllabus."
          : "Type a question and the app copies it together with the right study notes. Paste it into your own AI chat, such as Claude, to get the answer. AI can be wrong, so check key points in the syllabus."}</p>
        <Sheet open={!!copying} onClose={()=>setCopying(null)} title="Ask AI">
          {copying && <CopiedQuestion about={{}} text={copying} onBack={()=>setCopying(null)}/>}
        </Sheet>
      </div>
    </div>
  );
}

/* ═════════════ More ═════════════ */
function More({st, up, account, openAccount}) {
  const course = useCourse();
  const [reset, setReset] = useState(false), [showSteps, setShowSteps] = useState(false);
  const install = useInstall(), out = useSignOut(account);
  const facts = course.facts, longest = Math.max(...Object.values(course.studyMinutes));
  return (
    <div>
      <LargeTitle title="More"/>
      <div style={C.pad}>
        <div className="grid2">
        <div>
        <div style={C.label}>Settings</div>
        <Group>
          {hasAccounts && <Row title={account.user ? "Your account" : "Sign in or create an account"} sub={account.user ? account.user.email : "Save your progress and use it on all your devices"} onClick={openAccount}/>}
          <div style={{padding:"12px 16px"}}>
            <div style={{fontSize:16, marginBottom:10}}>Appearance</div>
            <Segmented value={shownTheme(st.theme)} onChange={v=>up(()=>({theme:v}))} options={[["light","Light"],["dark","Dark"]]}/>
          </div>
          {install && <div style={{borderTop:"1px solid var(--sep)"}}><Row title="Install the app" sub="Open it from your home screen or desktop and study offline" onClick={install.ask || (()=>setShowSteps(true))} last/></div>}
        </Group>

        <div style={C.label}>About the exam</div>
        <Group>{facts.map(([l,v],i)=> <Row key={l} title={l} right={<span style={{fontSize:15, color:"var(--ink2)", textAlign:"right", maxWidth:"58%"}}>{v}</span>} last={i===facts.length-1}/>)}</Group>

        <div style={C.label}>Study time per section</div>
        <div style={{...C.card, padding:"8px 16px"}}>
          {course.syllabus.map(({ch:n, chTitle:t},i) => { const m = course.studyMinutes[n]; return (
            <div key={n} style={{padding:"12px 0", borderTop:i?"1px solid var(--sep)":"none"}}>
              <div style={{display:"flex", justifyContent:"space-between", gap:12, fontSize:15, marginBottom:6}}><span>{n}. {t}</span><span style={{fontWeight:700, whiteSpace:"nowrap"}}>{m} min</span></div>
              <Bar h={8} pct={m/longest*100} color={CH_COLORS[n][0]}/>
            </div>
          ); })}
        </div>

        </div>
        <div>
        <div style={C.label}>Cognitive levels</div>
        <Group>{course.levels.map(([k,n,d],i)=>
          <Row key={k} left={<Pill color="var(--brand)" bg="var(--brand-soft)">{k}</Pill>} title={n} sub={d} last={i===course.levels.length-1}/>)}</Group>

        <div style={C.label}>Sources</div>
        <Group>{course.sources.map(([t,v,d],i)=> <Row key={t} title={t} sub={<>{v}<br/>{d}</>} last={i===course.sources.length-1}/>)}</Group>
        <p style={{...C.small, margin:"10px 4px 0"}}>{course.credit}</p>

        <div style={C.label}>Data</div>
        <Group>
          <Row title={<span style={{color:"var(--bad)"}}>Reset progress</span>} sub={`Scores, mistakes, notes and reading progress for ${course.name}`} onClick={()=>setReset(true)} last={!account.user} chevron={false}/>
          {account.user && <Row title={out.busy ? "Signing out" : "Sign out"} sub={out.error ? <span role="alert" style={{color:"var(--bad)"}}>{out.error}</span> : account.user.email} onClick={out.busy ? undefined : out.start} last chevron={false}/>}
        </Group>
        <Legal from="?from=more"/>
        </div>
        </div>
      </div>
      <Sheet open={showSteps && !!install?.steps} onClose={()=>setShowSteps(false)} title="Install the app">
        <ol style={{margin:"8px 0 20px", paddingLeft:24, fontSize:16, lineHeight:1.9}}>{install?.steps?.map(t => <li key={t}>{t}</li>)}</ol>
        <Btn onClick={()=>setShowSteps(false)}>Done</Btn>
      </Sheet>
      {out.dialogs}
      <Confirm open={reset} title={`Reset ${course.name}?`} text={`This deletes your scores, mistakes, notes and reading progress in this course only${account.user ? ", on all your devices" : ""}. It can't be undone.`} ok="Reset" danger onCancel={()=>setReset(false)}
        onOk={()=>{ up(p=>({...PROGRESS, examDate:p.examDate, examReminded:p.examReminded})); setReset(false); }}/>
    </div>
  );
}
