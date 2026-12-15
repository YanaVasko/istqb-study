import { useState, useEffect, useRef, useMemo } from "react";
import { GLOSSARY, ALL_QUESTIONS, SECTION_QUESTIONS } from "./data";
import { SYLLABUS_SECTIONS } from "./syllabus";
import { CM_SECTIONS, CM_IMG_BASE } from "./data_classmarker";

/* ═════════════ Design system ═════════════ */
const CSS = `
:root{
  --bg:#F2F2F7; --card:#FFFFFF; --card2:#F7F7FA; --ink:#111114; --ink2:#5C5F6A; --ink3:#9A9DA8; --sep:rgba(60,60,67,.16);
  --brand:#1E4FD8; --brand-ink:#FFFFFF; --brand-soft:#E6EDFF; --accent:#FF7A1A;
  --ok:#1F8F4E; --ok-soft:#E3F5EA; --bad:#D92D20; --bad-soft:#FDE7E5; --warn:#B25E00; --warn-soft:#FFF1DC;
  --c1:#1E4FD8; --c1s:#E6EDFF; --c2:#0E8F83; --c2s:#DDF4F1; --c3:#D9480F; --c3s:#FFE8DC;
  --tab:rgba(249,249,251,.86); --shadow:0 1px 2px rgba(0,0,0,.04),0 6px 20px rgba(17,17,20,.06);
  --font:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Segoe UI",Roboto,sans-serif;
  color-scheme:light;
}
:root[data-theme=dark]{
  --bg:#000000; --card:#1C1C1E; --card2:#2C2C2E; --ink:#F5F5F7; --ink2:#AEAEB2; --ink3:#7C7C82; --sep:rgba(84,84,88,.55);
  --brand:#5B8CFF; --brand-ink:#FFFFFF; --brand-soft:#1A2547; --accent:#FF9A4D;
  --ok:#3DD17A; --ok-soft:#12301F; --bad:#FF6B5E; --bad-soft:#3A1715; --warn:#FFB54D; --warn-soft:#3A2A12;
  --c1:#6E9BFF; --c1s:#18264A; --c2:#3CCFBF; --c2s:#0F302C; --c3:#FF8A4D; --c3s:#3A2114;
  --tab:rgba(22,22,24,.86); --shadow:none; color-scheme:dark;
}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{background:var(--bg)}
body{font-family:var(--font);color:var(--ink);font-size:16px;line-height:1.45;-webkit-font-smoothing:antialiased}
button,input{font-family:inherit;font-size:inherit;color:inherit}
button{cursor:pointer;border:0;background:none}
button:focus-visible,input:focus-visible{outline:3px solid var(--brand);outline-offset:2px}
.press{transition:transform .12s ease,opacity .12s ease}.press:active{transform:scale(.98);opacity:.85}
@keyframes up{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}
@keyframes fade{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
`;

const C = {
  screen:{maxWidth:520, margin:"0 auto", minHeight:"100vh", background:"var(--bg)", position:"relative"},
  pad:{padding:"0 16px"},
  card:{background:"var(--card)", borderRadius:16, boxShadow:"var(--shadow)"},
  h1:{fontSize:34, fontWeight:800, letterSpacing:-.6, lineHeight:1.1},
  h2:{fontSize:20, fontWeight:700, letterSpacing:-.3},
  label:{fontSize:13, fontWeight:600, color:"var(--ink3)", textTransform:"none", margin:"22px 4px 8px"},
  small:{fontSize:13, color:"var(--ink2)"},
};
const CH_COLORS = {1:["var(--c1)","var(--c1s)"], 2:["var(--c2)","var(--c2s)"], 3:["var(--c3)","var(--c3s)"]};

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
    search:"M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3", retry:"M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5",
    target:"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
    tick:"M5 12.5 10 17 19 7", calendar:"M4 6h16v15H4zM4 10h16M8 3v4M16 3v4",
  }[name];
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={p}/></svg>;
};

/* ═════════════ Persistence ═════════════ */
const KEY = "atm_app_v2";
const todayStr = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };
const daysBetween = (a,b) => Math.round((new Date(b+"T12:00")-new Date(a+"T12:00"))/864e5);
const DEFAULT = {onboarded:false, theme:"system", examDate:"", mistakes:[], read:{}, bookmark:null, scores:{}, streak:{count:0,last:""}, daily:{}};
function loadState(){
  let s = {...DEFAULT};
  try { const raw = JSON.parse(localStorage.getItem(KEY)); if (raw) s = {...s, ...raw}; } catch(e) {}
  try { // migrate earlier ClassMarker scores
    const old = JSON.parse(localStorage.getItem("cm_scores_v1")||"null");
    if (old) for (const [k,v] of Object.entries(old)) if (!s.scores[k]) s.scores[k] = v.map(h=>({pct:h.pct, earned:h.earned, max:h.maxPts, date:h.date}));
  } catch(e) {}
  return s;
}
function useAppState(){
  const [st, setSt] = useState(loadState);
  useEffect(()=>{ try { localStorage.setItem(KEY, JSON.stringify(st)); } catch(e) {} }, [st]);
  const up = fn => setSt(p => ({...p, ...fn(p)}));
  return [st, up];
}

/* ═════════════ Question data ═════════════ */
const sameAns = (a=[], b=[]) => a.length===b.length && [...a].sort().join()===[...b].sort().join();
const SEC_NAMES = {}; SYLLABUS_SECTIONS.forEach(ch=>ch.sections.forEach(s=>SEC_NAMES[s.id]=s.title));
const MINI = {};
for (const [sec, qs] of Object.entries(SECTION_QUESTIONS)) MINI[sec] = qs.map((q,i)=>({id:`mini-${sec}-${i}`, section:SEC_NAMES[sec]||sec, lo:"", k:"", pts:1, q:q.q, opts:q.opts, ans:Array.isArray(q.ans)?q.ans:[q.ans], multi:Array.isArray(q.ans)&&q.ans.length>1, exp:q.exp}));
const stripSelect = t => String(t||"").replace(/\n*\s*(Please\s+)?Select (ONE|TWO|THREE) options?\.?\s*$/i, "").trim();
const TOPIC_BY_NAME = {"Risk-based testing (1.3)":"1.3", "Chapter 1.1–1.4":"1.1", "Chapter 1.5–1.6":"1.5", "Chapter 2":"2.1", "Chapter 3":"3.1"};
const NAME_TO_SEC = {}; Object.entries(SEC_NAMES).forEach(([id,t])=>{ NAME_TO_SEC[t.toLowerCase()]=id; NAME_TO_SEC[t.replace(/^The /,"").toLowerCase()]=id; });
const topicOf = (q, secId) => {
  if (String(q.section||"").startsWith("Additional")) return "Additional (old syllabus v2.0)";
  const id = secId || (q.lo && q.lo.slice(3,6)) || NAME_TO_SEC[String(q.section||"").toLowerCase()] || TOPIC_BY_NAME[q.section];
  return id && SEC_NAMES[id] ? `${id} ${SEC_NAMES[id]}` : (q.section || "Other");
};
const norm = (q, secId) => ({...q, q:stripSelect(q.q), section:topicOf(q, secId)});
for (const k of Object.keys(MINI)) MINI[k] = MINI[k].map(q=>norm(q, k));
const MOCK_QS = ALL_QUESTIONS.map(q=>norm(q));
const CM_SETS = CM_SECTIONS.map(s=>({...s, questions:s.questions.map(q=>norm(q))}));
const POOL = {}; [...MOCK_QS, ...CM_SETS.flatMap(s=>s.questions), ...Object.values(MINI).flat()].forEach(q=>POOL[q.id]=q);
const MOCK = {id:"mock-a", name:"Mock exam", sub:"Official ISTQB sample exam · Set A", questions:MOCK_QS, seconds:120*60};
const shuffle = a => { const r=[...a]; for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [r[i],r[j]]=[r[j],r[i]];} return r; };

/* ═════════════ Shared UI ═════════════ */
function QText({text}) {
  if (!text) return null;
  return <span style={{whiteSpace:"pre-line"}}>{String(text).split(/\[\[img:([^\]]+)\]\]/).map((p,i)=> i%2
    ? <img key={i} src={CM_IMG_BASE+p} alt="Figure for this question" style={{display:"block", maxWidth:"100%", margin:"10px 0", borderRadius:10, border:"1px solid var(--sep)", background:"#fff"}}/>
    : <span key={i}>{p}</span>)}</span>;
}
/* Question stem: only the actual question (lines with "?") is bold; context, lists and tables stay regular */
function QStem({text, size=17}) {
  const lines = String(text||"").split("\n");
  let qIdx = lines.map((l,i)=>l.includes("?")?i:-1).filter(i=>i>=0);
  if (!qIdx.length) { let i=lines.length-1; while(i>0 && !lines[i].trim()) i--; let j=i; while(j>0 && lines[j-1].trim()) j--; qIdx = Array.from({length:i-j+1},(_,k)=>j+k); }
  const set = new Set(qIdx);
  return <div style={{fontSize:size, lineHeight:1.5}}>{lines.map((l,i)=> !l.trim()
    ? <div key={i} style={{height:10}}/>
    : <div key={i} style={{fontWeight:set.has(i)?700:400, color:set.has(i)?"var(--ink)":"var(--ink2)", marginTop:set.has(i)&&i>0&&!set.has(i-1)?4:0}}><QText text={l}/></div>)}</div>;
}
function RichText({text}) {
  if (!text) return null;
  return text.split("\n").map((line,i) => {
    if (!line.trim()) return <div key={i} style={{height:8}}/>;
    const parts = line.split(/\*\*(.+?)\*\*/g).map((p,j)=> j%2 ? <strong key={j} style={{color:"var(--ink)", fontWeight:650}}>{p}</strong> : p);
    const bullet = /^(•|-\s|\*\s)/.test(line) || /^\d+\.\s/.test(line);
    return <div key={i} style={{paddingLeft:bullet?12:0, textIndent:bullet?-12:0, marginBottom:bullet?4:0}}>{parts}</div>;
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
    primary:{background:"var(--brand)", color:"var(--brand-ink)"},
    secondary:{background:"var(--brand-soft)", color:"var(--brand)"},
    plain:{background:"var(--card2)", color:"var(--ink)"},
    danger:{background:"var(--bad-soft)", color:"var(--bad)"},
    ok:{background:"var(--ok)", color:"#fff"},
  }[kind];
  return <button className="press" disabled={disabled} onClick={onClick} style={{minHeight:50, padding:"0 18px", borderRadius:14, fontSize:17, fontWeight:650, width:"100%", opacity:disabled?.45:1, ...k, ...style}} {...rest}>{children}</button>;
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
    <div role="tablist" style={{display:"flex", background:"var(--card2)", borderRadius:10, padding:3, gap:3}}>
      {options.map(([v,l]) => <button key={v} role="tab" aria-selected={value===v} onClick={()=>onChange(v)} style={{flex:1, minHeight:36, borderRadius:8, fontSize:14, fontWeight:600, background:value===v?"var(--card)":"transparent", color:value===v?"var(--ink)":"var(--ink2)", boxShadow:value===v?"0 1px 3px rgba(0,0,0,.12)":"none", transition:"background .2s"}}>{l}</button>)}
    </div>
  );
}
function Sheet({open, onClose, title, children}) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{position:"fixed", inset:0, background:"rgba(0,0,0,.35)", zIndex:50, display:"flex", alignItems:"flex-end", justifyContent:"center", animation:"fade .2s"}}>
      <div onClick={e=>e.stopPropagation()} role="dialog" aria-label={title} style={{width:"100%", maxWidth:520, background:"var(--bg)", borderRadius:"20px 20px 0 0", padding:"8px 16px calc(20px + env(safe-area-inset-bottom))", animation:"up .25s ease", maxHeight:"85vh", overflowY:"auto"}}>
        <div style={{width:36, height:5, borderRadius:3, background:"var(--sep)", margin:"0 auto 12px"}}/>
        {title && <div style={{...C.h2, marginBottom:14, textAlign:"center"}}>{title}</div>}
        {children}
      </div>
    </div>
  );
}
function Confirm({open, title, text, ok="OK", danger, onOk, onCancel}) {
  if (!open) return null;
  return (
    <div style={{position:"fixed", inset:0, background:"rgba(0,0,0,.4)", zIndex:60, display:"flex", alignItems:"center", justifyContent:"center", padding:30, animation:"fade .15s"}}>
      <div role="alertdialog" style={{background:"var(--card)", borderRadius:18, width:"100%", maxWidth:300, overflow:"hidden", textAlign:"center"}}>
        <div style={{padding:"20px 18px 16px"}}><div style={{fontSize:17, fontWeight:700, marginBottom:6}}>{title}</div><div style={{fontSize:14, color:"var(--ink2)"}}>{text}</div></div>
        <div style={{display:"flex", borderTop:"1px solid var(--sep)"}}>
          <button onClick={onCancel} style={{flex:1, minHeight:48, fontSize:17, color:"var(--brand)"}}>Cancel</button>
          <button onClick={onOk} style={{flex:1, minHeight:48, fontSize:17, fontWeight:700, color:danger?"var(--bad)":"var(--brand)", borderLeft:"1px solid var(--sep)"}}>{ok}</button>
        </div>
      </div>
    </div>
  );
}
function LargeTitle({title, kicker, right}) {
  return (
    <div style={{padding:"calc(18px + env(safe-area-inset-top)) 20px 10px", display:"flex", alignItems:"flex-end", justifyContent:"space-between", gap:12}}>
      <div>{kicker && <div style={{fontSize:13, fontWeight:600, color:"var(--ink2)", marginBottom:2}}>{kicker}</div>}<h1 style={C.h1}>{title}</h1></div>
      {right}
    </div>
  );
}
function NavBar({title, onBack, backLabel="Back", right}) {
  return (
    <div style={{position:"sticky", top:0, zIndex:20, background:"var(--tab)", backdropFilter:"saturate(180%) blur(20px)", WebkitBackdropFilter:"saturate(180%) blur(20px)", borderBottom:"1px solid var(--sep)", padding:"calc(6px + env(safe-area-inset-top)) 8px 6px", display:"flex", alignItems:"center", minHeight:50}}>
      <button onClick={onBack} style={{display:"flex", alignItems:"center", color:"var(--brand)", fontSize:17, minHeight:44, padding:"0 6px", minWidth:90}}><Icon name="back" size={22}/>{backLabel}</button>
      <div style={{flex:1, textAlign:"center", fontWeight:650, fontSize:16, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>{title}</div>
      <div style={{minWidth:90, display:"flex", justifyContent:"flex-end"}}>{right}</div>
    </div>
  );
}
const Pill = ({children, color="var(--ink2)", bg="var(--card2)"}) => <span style={{display:"inline-flex", alignItems:"center", gap:4, fontSize:12, fontWeight:650, padding:"3px 9px", borderRadius:20, color, background:bg, whiteSpace:"nowrap"}}>{children}</span>;

/* ═════════════ App ═════════════ */
export default function App() {
  const [st, up] = useAppState();
  const [tab, setTab] = useState("learn");
  const [quiz, setQuiz] = useState(null); // {title, questions, mode, seconds, setId, kind}
  const [sheet, setSheet] = useState(null);
  const [learnNav, setLearnNav] = useState(null);

  useEffect(() => { const el=document.createElement("style"); el.textContent=CSS; document.head.appendChild(el); return ()=>el.remove(); }, []);
  useEffect(() => {
    const apply = () => { const dark = st.theme==="dark" || (st.theme==="system" && window.matchMedia("(prefers-color-scheme: dark)").matches); document.documentElement.dataset.theme = dark?"dark":"light"; };
    apply(); const mq = window.matchMedia("(prefers-color-scheme: dark)"); mq.addEventListener?.("change", apply); return () => mq.removeEventListener?.("change", apply);
  }, [st.theme]);
  useEffect(() => { window.scrollTo(0,0); }, [tab, quiz, learnNav]);

  const start = q => setQuiz(q);
  const chooseMode = set => setSheet(set);

  const onQuizDone = (res) => {
    const wrongIds = res.items.filter(i=>!i.ok).map(i=>i.q.id), rightIds = res.items.filter(i=>i.ok).map(i=>i.q.id);
    up(p => {
      const mistakes = [...new Set([...p.mistakes.filter(id=>!rightIds.includes(id)), ...wrongIds])];
      const scores = quiz.setId ? {...p.scores, [quiz.setId]:[{pct:res.pct, earned:res.earned, max:res.max, date:todayStr(), mode:quiz.mode}, ...(p.scores[quiz.setId]||[])].slice(0,10)} : p.scores;
      let streak = p.streak, daily = p.daily;
      if (quiz.kind==="daily") {
        const t = todayStr();
        daily = {...p.daily, [t]:res.pct};
        if (p.streak.last!==t) streak = {count: p.streak.last && daysBetween(p.streak.last,t)===1 ? p.streak.count+1 : 1, last:t};
      }
      return {mistakes, scores, streak, daily};
    });
  };

  if (!st.onboarded) return <Onboarding onDone={()=>up(()=>({onboarded:true}))}/>;
  if (quiz) return <QuizFlow key={quiz.key} quiz={quiz} onDone={onQuizDone} onClose={()=>setQuiz(null)} onRetry={()=>setQuiz({...quiz, key:Date.now(), questions:quiz.reshuffle?shuffle(quiz.questions):quiz.questions})}/>;

  const screens = {
    learn:<Learn st={st} up={up} nav={learnNav} setNav={setLearnNav} start={start}/>,
    practice:<Practice st={st} start={start} chooseMode={chooseMode}/>,
    glossary:<Glossary/>,
    more:<More st={st} up={up}/>,
  };
  const tabs = [["learn","Learn","book"],["practice","Practice","check"],["glossary","Glossary","abc"],["more","More","more"]];
  return (
    <div style={C.screen}>
      <main style={{paddingBottom:"calc(96px + env(safe-area-inset-bottom))"}}>{screens[tab]}</main>
      <nav style={{position:"fixed", bottom:0, left:0, right:0, zIndex:30, background:"var(--tab)", backdropFilter:"saturate(180%) blur(20px)", WebkitBackdropFilter:"saturate(180%) blur(20px)", borderTop:"1px solid var(--sep)", paddingBottom:"env(safe-area-inset-bottom)"}}>
        <div style={{maxWidth:520, margin:"0 auto", display:"flex"}}>
          {tabs.map(([id,label,icon]) => (
            <button key={id} onClick={()=>{ if (id==="learn" && tab==="learn") setLearnNav(null); setTab(id); }} aria-current={tab===id?"page":undefined}
              style={{flex:1, minHeight:56, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:2, color:tab===id?"var(--brand)":"var(--ink3)", fontSize:11, fontWeight:600}}>
              <Icon name={icon} size={24} stroke={tab===id?2.3:1.8}/>{label}
            </button>
          ))}
        </div>
      </nav>
      <ModeSheet set={sheet} onClose={()=>setSheet(null)} start={q=>{setSheet(null); start(q);}} st={st}/>
    </div>
  );
}

/* ═════════════ Onboarding ═════════════ */
function Onboarding({onDone}) {
  const [i, setI] = useState(0);
  const slides = [
    {icon:"book", title:"Learn the v3.0 syllabus", text:"All 3 chapters and 11 sections in short, readable summaries, with every learning objective and K-level."},
    {icon:"check", title:"Practise like the real exam", text:"A full mock exam, chapter question sets, instant explanations and a review of every answer."},
    {icon:"target", title:"Fix your weak spots", text:"Every wrong answer is saved, so you can practise exactly the questions you missed."},
  ];
  const last = i===slides.length-1;
  return (
    <div style={{...C.screen, display:"flex", flexDirection:"column", padding:"calc(24px + env(safe-area-inset-top)) 24px calc(24px + env(safe-area-inset-bottom))"}}>
      <div style={{display:"flex", justifyContent:"flex-end", minHeight:44}}>{!last && <button onClick={()=>onDone()} style={{color:"var(--brand)", fontSize:17, padding:"0 6px"}}>Skip</button>}</div>
      <div key={i} style={{flex:1, display:"flex", flexDirection:"column", justifyContent:"center", animation:"up .35s ease"}}>
        <div style={{width:120, height:120, borderRadius:32, background:"var(--brand)", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:32, boxShadow:"0 18px 40px rgba(30,79,216,.35)"}}><Icon name={slides[i].icon} size={60} color="#fff" stroke={1.8}/></div>
        <div style={{fontSize:13, fontWeight:700, color:"var(--brand)", marginBottom:8}}>Test Manager Exam Prep · CTAL-TM v3.0</div>
        <h1 style={{...C.h1, marginBottom:14}}>{slides[i].title}</h1>
        <p style={{fontSize:18, color:"var(--ink2)", lineHeight:1.5}}>{slides[i].text}</p>
      </div>
      <div style={{display:"flex", justifyContent:"center", gap:8, marginBottom:20}}>
        {slides.map((_,j)=><span key={j} style={{width:j===i?22:8, height:8, borderRadius:4, background:j===i?"var(--brand)":"var(--sep)", transition:"width .25s"}}/>)}
      </div>
      <Btn onClick={()=>last?onDone():setI(i+1)}>{last?"Start studying":"Continue"}</Btn>
    </div>
  );
}

/* ═════════════ Progress helpers ═════════════ */
const lastPct = (st,id) => st.scores[id]?.[0]?.pct;
const bestPct = (st,id) => { const h=st.scores[id]; return h&&h.length ? Math.max(...h.map(x=>x.pct)) : undefined; };

/* ═════════════ Learn ═════════════ */
const ALL_SECS = SYLLABUS_SECTIONS.flatMap(ch=>ch.sections.map(s=>({ch:ch.ch, id:s.id, title:s.title})));
function KeywordBlock({ch, c, cs}) {
  const [open, setOpen] = useState(false);
  const words = ch.keywords.split(/,\s*/).filter(Boolean), dom = (ch.domainKeywords||"").split(/,\s*/).filter(Boolean);
  const shown = open ? words : words.slice(0,8);
  return (<>
    <div style={C.label}>Chapter {ch.ch} keywords</div>
    <div style={{...C.card, padding:14}}>
      <div style={{display:"flex", flexWrap:"wrap", gap:6}}>
        {shown.map(w=><span key={w} style={{fontSize:13, padding:"5px 10px", borderRadius:20, background:"var(--card2)", color:"var(--ink)"}}>{w}</span>)}
        {open && dom.map(w=><span key={w} style={{fontSize:13, padding:"5px 10px", borderRadius:20, background:cs, color:c, fontWeight:600}}>{w}</span>)}
      </div>
      {(words.length>8 || dom.length>0) && <button onClick={()=>setOpen(!open)} style={{marginTop:10, color:"var(--brand)", fontSize:15, fontWeight:600, minHeight:36}}>{open?"Show fewer":`Show all ${words.length+dom.length} keywords`}</button>}
    </div>
  </>);
}
function SectionPager({sec, setNav}) {
  const i = ALL_SECS.findIndex(x=>x.id===sec.id), prev = ALL_SECS[i-1], next = ALL_SECS[i+1];
  const card = (x, dir) => x ? (
    <button className="press" onClick={()=>setNav({ch:x.ch, sec:x.id})} style={{...C.card, flex:1, textAlign:dir==="next"?"right":"left", padding:"12px 14px", minHeight:64}}>
      <div style={{fontSize:12, color:"var(--ink3)", fontWeight:650}}>{dir==="next"?"Next →":"← Previous"}</div>
      <div style={{fontSize:15, fontWeight:650, marginTop:2}}>{x.id} {x.title}</div>
    </button>) : <div style={{flex:1}}/>;
  return <div style={{display:"flex", gap:10, marginTop:24}}>{card(prev,"prev")}{card(next,"next")}</div>;
}
function Learn({st, up, nav, setNav, start}) {
  const [view, setView] = useState("full");
  const [open, setOpen] = useState({});
  const subRefs = useRef({});
  useEffect(() => { if (nav?.sub) { setView(nav.sub.startsWith("lo|")?"lo":"full"); setOpen(o=>({...o,[nav.sub]:true})); setTimeout(()=>subRefs.current[nav.sub]?.scrollIntoView({behavior:"smooth", block:"start"}), 120); } }, [nav]);

  if (nav) {
    const ch = SYLLABUS_SECTIONS.find(c=>c.ch===nav.ch), sec = ch.sections.find(s=>s.id===nav.sec);
    const [c, cs] = CH_COLORS[ch.ch];
    const items = view==="full" ? sec.subsections.map(s=>({key:`${sec.id}|${s.id}`, title:`${s.id.replace(" Intro","")} ${s.title}`, body:s.content, readable:true}))
                                : sec.loAnswers.map(l=>({key:`lo|${l.id}`, title:l.q, tag:l.id, body:l.a}));
    const readN = sec.subsections.filter(s=>st.read[`${sec.id}|${s.id}`]).length;
    const mini = MINI[sec.id];
    return (
      <div>
        <NavBar title={`${sec.id} ${sec.title}`} onBack={()=>setNav(null)} backLabel="Learn"/>
        <div style={{...C.pad, paddingTop:18}}>
          <Pill color={c} bg={cs}>Chapter {ch.ch} · Section {sec.id}</Pill>
          <h1 style={{...C.h1, fontSize:28, margin:"10px 0 4px"}}>{sec.title}</h1>
          <div style={C.small}>{readN} of {sec.subsections.length} topics read</div>
          <div style={{marginTop:10}}><Bar pct={readN/sec.subsections.length*100} color={c}/></div>

          <div style={C.label}>Learning objectives</div>
          <Group style={{padding:"6px 16px"}}>
            {sec.los.map((lo,i) => { const m=lo.match(/^(TM-\S+)\s+\((K\d)\)\s+(.*)$/); return (
              <div key={i} style={{display:"flex", gap:12, alignItems:"flex-start", padding:"12px 0", borderTop:i?"1px solid var(--sep)":"none"}}>
                <span style={{flex:"none", width:34, height:24, borderRadius:12, background:cs, color:c, fontSize:12, fontWeight:750, display:"flex", alignItems:"center", justifyContent:"center", marginTop:1}}>{m?m[2]:""}</span>
                <div style={{fontSize:15, lineHeight:1.45}}><div style={{fontSize:12, color:"var(--ink3)", fontWeight:650, marginBottom:1}}>{m?m[1]:""}</div>{m?m[3]:lo}</div>
              </div>);})}
          </Group>
          {mini && <Btn kind="secondary" style={{marginTop:12}} onClick={()=>start({title:`Quick check · ${sec.id}`, questions:mini, mode:"practice", seconds:null, kind:"mini", key:Date.now()})}>Quick check · {mini.length} questions</Btn>}

          <div style={{margin:"22px 0 12px"}}><Segmented value={view} onChange={setView} options={[["full","Summary"],["lo","LO answers"]]}/></div>
          {items.map(it => {
            const isOpen = open[it.key], isRead = st.read[it.key];
            return (
              <div key={it.key} ref={el=>subRefs.current[it.key]=el} style={{...C.card, marginBottom:10, overflow:"hidden", scrollMarginTop:70}}>
                <button onClick={()=>setOpen(o=>({...o,[it.key]:!o[it.key]}))} aria-expanded={!!isOpen} style={{display:"flex", width:"100%", textAlign:"left", alignItems:"center", gap:12, padding:"14px 16px", minHeight:56}}>
                  {it.readable && <span style={{width:24, height:24, borderRadius:12, flex:"none", display:"flex", alignItems:"center", justifyContent:"center", background:isRead?"var(--ok)":"transparent", border:isRead?"none":"2px solid var(--sep)"}}>{isRead && <Icon name="tick" size={15} color="#fff" stroke={3}/>}</span>}
                  <div style={{flex:1}}>
                    {it.tag && <div style={{fontSize:12, fontWeight:700, color:c, marginBottom:2}}>{it.tag}</div>}
                    <div style={{fontSize:16, fontWeight:600}}>{it.title}</div>
                  </div>
                  <span style={{transform:isOpen?"rotate(90deg)":"none", transition:"transform .2s", display:"flex"}}><Icon name="chev" size={18} color="var(--ink3)"/></span>
                </button>
                {isOpen && (
                  <div style={{padding:"0 16px 16px", fontSize:16, lineHeight:1.6, color:"var(--ink2)", animation:"fade .2s"}}>
                    <RichText text={it.body}/>
                    <div style={{display:"flex", gap:10, marginTop:16}}>
                      {it.readable && <Btn kind={isRead?"plain":"ok"} style={{minHeight:44, fontSize:15}} onClick={()=>up(p=>{const r={...p.read}; if(isRead) delete r[it.key]; else r[it.key]=true; return {read:r};})}>{isRead?"Mark as unread":"Mark as read"}</Btn>}
                      <Btn kind="plain" style={{minHeight:44, fontSize:15, width:it.readable?"auto":"100%", flex:"none", padding:"0 14px"}} aria-label="Bookmark" onClick={()=>up(()=>({bookmark:{ch:ch.ch, sec:sec.id, sub:it.key, label:it.title}}))}>
                        <Icon name="bookmark" size={20} color={st.bookmark?.sub===it.key?"var(--warn)":"var(--ink2)"}/>
                      </Btn>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <KeywordBlock ch={ch} c={c} cs={cs}/>
          <SectionPager sec={sec} setNav={setNav}/>
        </div>
      </div>
    );
  }

  return (
    <div>
      <LargeTitle title="Learn" kicker="CTAL-TM syllabus v3.0"/>
      <div style={C.pad}>
        {st.bookmark && <Group style={{marginTop:6}}><Row left={<div style={{width:32, height:32, borderRadius:9, background:"var(--warn-soft)", display:"flex", alignItems:"center", justifyContent:"center"}}><Icon name="bookmark" size={18} color="var(--warn)"/></div>} title="Continue reading" sub={st.bookmark.label} onClick={()=>setNav({ch:st.bookmark.ch, sec:st.bookmark.sec, sub:st.bookmark.sub})} last/></Group>}
        {SYLLABUS_SECTIONS.map(ch => {
          const [c, cs] = CH_COLORS[ch.ch];
          const subs = ch.sections.flatMap(s=>s.subsections.map(x=>`${s.id}|${x.id}`)), rn = subs.filter(k=>st.read[k]).length;
          return (
            <div key={ch.ch}>
              <div style={{display:"flex", alignItems:"center", gap:12, margin:"20px 4px 10px"}}>
                <Ring pct={rn/subs.length*100} size={44} stroke={5} color={c}><span style={{fontSize:13}}>{ch.ch}</span></Ring>
                <div style={{flex:1}}>
                  <div style={{fontSize:20, fontWeight:750}}>{ch.chTitle}</div>
                  <div style={C.small}>{ch.time} · {rn}/{subs.length} topics read</div>
                </div>
              </div>
              <Group>
                {ch.sections.map((s,i) => {
                  const r = s.subsections.filter(x=>st.read[`${s.id}|${x.id}`]).length, done = r===s.subsections.length;
                  return <Row key={s.id} onClick={()=>setNav({ch:ch.ch, sec:s.id})} last={i===ch.sections.length-1}
                    left={<div style={{width:36, height:36, borderRadius:10, background:done?c:cs, color:done?"#fff":c, fontSize:13, fontWeight:800, display:"flex", alignItems:"center", justifyContent:"center"}}>{done?<Icon name="tick" size={18} stroke={3}/>:s.id}</div>}
                    title={s.title} sub={`${s.los.length} learning objectives · ${r}/${s.subsections.length} read`}/>;
                })}
              </Group>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ═════════════ Practice ═════════════ */
function Practice({st, start, chooseMode}) {
  const mockLast = lastPct(st, MOCK.id);
  return (
    <div>
      <LargeTitle title="Practice" kicker="Exam questions"/>
      <div style={C.pad}>
        <div style={{...C.card, padding:20, background:"var(--ink)", color:"var(--bg)", boxShadow:"none"}}>
          <div style={{display:"flex", alignItems:"center", gap:14}}>
            <div style={{flex:1}}>
              <div style={{fontSize:13, fontWeight:600, opacity:.7}}>Exam conditions</div>
              <div style={{fontSize:24, fontWeight:800, margin:"2px 0 4px"}}>Full mock exam</div>
              <div style={{fontSize:14, opacity:.75}}>50 questions · 88 points · 120 min</div>
            </div>
            <Ring pct={mockLast||0} size={70} stroke={7} color="var(--accent)" track="rgba(127,127,127,.35)"><span style={{fontSize:mockLast===undefined?11:16, textAlign:"center", lineHeight:1.1, opacity:mockLast===undefined?.7:1}}>{mockLast===undefined?<>Not<br/>taken</>:`${mockLast}%`}</span></Ring>
          </div>
          <div style={{display:"flex", gap:10, marginTop:16}}>
            <Btn kind="plain" style={{background:"rgba(127,127,127,.25)", color:"inherit"}} onClick={()=>start({title:"Mock exam", questions:MOCK.questions, mode:"practice", seconds:null, setId:MOCK.id, kind:"set", key:Date.now()})}>Practice</Btn>
            <Btn style={{background:"var(--accent)"}} onClick={()=>start({title:"Mock exam", questions:MOCK.questions, mode:"exam", seconds:MOCK.seconds, setId:MOCK.id, kind:"set", key:Date.now()})}>Start timed</Btn>
          </div>
        </div>

        <div style={C.label}>By chapter</div>
        <Group>
          {CM_SETS.map((s,i) => {
            const [c,cs] = CH_COLORS[i+1]; const p = lastPct(st,s.id), b = bestPct(st,s.id);
            return <Row key={s.id} onClick={()=>chooseMode({...s, color:c, soft:cs})} last={i===2}
              left={<Ring pct={p||0} size={40} stroke={4} color={c}><span style={{fontSize:12, color:c}}>{i+1}</span></Ring>}
              title={<><span style={{display:"block", fontSize:12, fontWeight:700, color:c, marginBottom:1}}>{s.name}</span>{s.title}</>} sub={`${s.questions.length} questions${b!==undefined?` · best ${b}% · last ${p}%`:""}`}/>;
          })}
        </Group>

        <div style={C.label}>Quick sessions</div>
        <Group>
          <Row onClick={()=>{ const miss = shuffle(st.mistakes.map(id=>POOL[id]).filter(Boolean)).slice(0,5); const rest = shuffle(Object.values(POOL).filter(q=>!miss.includes(q) && !q.q.includes("[[img:"))).slice(0,12-miss.length); start({title:"Daily quiz", questions:shuffle([...miss,...rest]), mode:"practice", seconds:null, kind:"daily", key:Date.now()}); }}
            left={<div style={{width:40, height:40, borderRadius:12, background:"var(--ok-soft)", display:"flex", alignItems:"center", justifyContent:"center"}}><Icon name="target" size={22} color="var(--ok)"/></div>}
            title="Daily quiz" sub={st.daily[todayStr()]!==undefined?`Done today · ${st.daily[todayStr()]}% · tap for another round`:"12 mixed questions · explanations after each"}/>
          <Row onClick={()=>start({title:"Quick quiz", questions:shuffle(MOCK_QS).slice(0,20), mode:"exam", seconds:30*60, kind:"quick", reshuffle:true, key:Date.now()})}
            left={<div style={{width:40, height:40, borderRadius:12, background:"var(--warn-soft)", display:"flex", alignItems:"center", justifyContent:"center"}}><Icon name="clock" size={22} color="var(--warn)"/></div>}
            title="Quick quiz" sub="20 random questions · 30 min"/>
          <Row last onClick={st.mistakes.length?()=>start({title:"Review mistakes", questions:shuffle(st.mistakes.map(id=>POOL[id]).filter(Boolean)), mode:"practice", seconds:null, kind:"mistakes", key:Date.now()}):undefined}
            left={<div style={{width:40, height:40, borderRadius:12, background:"var(--bad-soft)", display:"flex", alignItems:"center", justifyContent:"center"}}><Icon name="retry" size={22} color="var(--bad)"/></div>}
            title="My mistakes" sub={st.mistakes.length?`${st.mistakes.length} questions to review`:"No mistakes saved yet"} chevron={!!st.mistakes.length}/>
        </Group>
        <p style={{...C.small, margin:"14px 4px 0", fontSize:12, color:"var(--ink3)"}}>Practice shows the answer and explanation after each question. Timed mode works like the real exam: results at the end, pass mark 65%.</p>
      </div>
    </div>
  );
}
function ModeSheet({set, onClose, start, st}) {
  if (!set) return null;
  const mins = Math.max(10, Math.ceil(set.questions.length*1.8)), pts = set.questions.reduce((a,q)=>a+q.pts,0);
  const hist = st.scores[set.id]||[];
  const go = (mode) => start({title:`${set.name} · ${set.title}`, questions:set.questions, mode, seconds:mode==="exam"?mins*60:null, setId:set.id, kind:"set", key:Date.now()});
  return (
    <Sheet open onClose={onClose} title={`${set.name} · ${set.title}`}>
      <div style={{textAlign:"center", ...C.small, marginTop:-8, marginBottom:16}}>{set.questions.length} questions · {pts} points</div>
      {hist.length>0 && <div style={{...C.card, padding:14, marginBottom:14}}>
        <div style={{fontSize:13, fontWeight:600, color:"var(--ink2)", marginBottom:8}}>Recent scores</div>
        <div style={{display:"flex", gap:6, alignItems:"flex-end", height:60}}>
          {hist.slice(0,10).reverse().map((h,i)=><div key={i} title={`${h.pct}% · ${h.date}`} style={{flex:1, height:`${Math.max(6,h.pct)}%`, borderRadius:4, background:h.pct>=65?"var(--ok)":"var(--bad)", opacity:.85}}/>)}
        </div>
      </div>}
      <button className="press" onClick={()=>go("practice")} style={{...C.card, display:"flex", gap:14, alignItems:"center", width:"100%", textAlign:"left", padding:16, marginBottom:10}}>
        <div style={{width:44, height:44, borderRadius:12, background:"var(--ok-soft)", display:"flex", alignItems:"center", justifyContent:"center"}}><Icon name="target" color="var(--ok)"/></div>
        <div style={{flex:1}}><div style={{fontSize:17, fontWeight:650}}>Practice</div><div style={C.small}>No timer · answer and explanation after each question</div></div>
        <Icon name="chev" size={18} color="var(--ink3)"/>
      </button>
      <button className="press" onClick={()=>go("exam")} style={{...C.card, display:"flex", gap:14, alignItems:"center", width:"100%", textAlign:"left", padding:16}}>
        <div style={{width:44, height:44, borderRadius:12, background:"var(--brand-soft)", display:"flex", alignItems:"center", justifyContent:"center"}}><Icon name="clock" color="var(--brand)"/></div>
        <div style={{flex:1}}><div style={{fontSize:17, fontWeight:650}}>Timed</div><div style={C.small}>{mins} min · results at the end · pass 65%</div></div>
        <Icon name="chev" size={18} color="var(--ink3)"/>
      </button>
      <Btn kind="plain" style={{marginTop:14}} onClick={onClose}>Cancel</Btn>
    </Sheet>
  );
}

/* ═════════════ Quiz flow (runner → results → review) ═════════════ */
function QuizFlow({quiz, onDone, onClose, onRetry}) {
  const [phase, setPhase] = useState("run");
  const [result, setResult] = useState(null);
  const [reviewFilter, setReviewFilter] = useState("wrong");
  const finish = (answers) => {
    const items = quiz.questions.map(q=>({q, a:answers[q.id]||[], ok:sameAns(answers[q.id], q.ans)}));
    const max = items.reduce((s,i)=>s+i.q.pts,0), earned = items.reduce((s,i)=>s+(i.ok?i.q.pts:0),0);
    const res = {items, max, earned, pct:Math.round(earned/max*100), correct:items.filter(i=>i.ok).length};
    setResult(res); onDone(res); setPhase("results");
  };
  if (phase==="run") return <Runner quiz={quiz} onFinish={finish} onExit={onClose}/>;
  if (phase==="results") return <Results quiz={quiz} r={result} onReview={f=>{setReviewFilter(f); setPhase("review");}} onClose={onClose} onRetry={onRetry}/>;
  const list = result.items.filter(i=>reviewFilter==="all"||!i.ok);
  return (
    <div style={C.screen}>
      <NavBar title="Review" onBack={()=>setPhase("results")} backLabel="Results"/>
      <div style={{...C.pad, paddingTop:14, paddingBottom:40}}>
        <Segmented value={reviewFilter} onChange={setReviewFilter} options={[["wrong",`Wrong (${result.items.filter(i=>!i.ok).length})`],["all",`All (${result.items.length})`]]}/>
        {list.length===0 && <div style={{textAlign:"center", padding:"50px 0", color:"var(--ink2)"}}>Nothing to review — every answer was correct.</div>}
        {list.map(it => (
          <div key={it.q.id} style={{...C.card, padding:16, marginTop:12}}>
            <div style={{display:"flex", gap:8, alignItems:"center", marginBottom:10, flexWrap:"wrap"}}>
              <Pill color={it.ok?"var(--ok)":"var(--bad)"} bg={it.ok?"var(--ok-soft)":"var(--bad-soft)"}>{it.ok?"Correct":"Wrong"}</Pill>
              <span style={{fontSize:12, color:"var(--ink3)"}}>Q{result.items.indexOf(it)+1} · {[it.q.section, it.q.lo, `${it.q.pts} pt${it.q.pts>1?"s":""}`].filter(Boolean).join(" · ")}</span>
            </div>
            {it.q.scenario && <div style={{fontSize:14, color:"var(--ink2)", marginBottom:8}}><QText text={it.q.scenario}/></div>}
            <div style={{marginBottom:12}}><QStem text={it.q.q} size={16}/></div>
            {it.q.opts.map((o,i)=> <Option key={i} i={i} text={o} state={it.q.ans.includes(i)?"right":it.a.includes(i)?"wrong":"idle"} disabled/>)}
            <Explain text={it.q.exp}/>
          </div>
        ))}
      </div>
    </div>
  );
}
function Option({i, text, state, onClick, disabled, multi}) {
  const s = {
    idle:{bg:"var(--card)", bd:"var(--sep)", fg:"var(--ink)", dotBg:"var(--card2)", dotFg:"var(--ink2)"},
    sel:{bg:"var(--brand-soft)", bd:"var(--brand)", fg:"var(--ink)", dotBg:"var(--brand)", dotFg:"#fff"},
    right:{bg:"var(--ok-soft)", bd:"var(--ok)", fg:"var(--ink)", dotBg:"var(--ok)", dotFg:"#fff"},
    wrong:{bg:"var(--bad-soft)", bd:"var(--bad)", fg:"var(--ink)", dotBg:"var(--bad)", dotFg:"#fff"},
  }[state];
  return (
    <button className={disabled?undefined:"press"} onClick={onClick} disabled={disabled} aria-pressed={state==="sel"}
      style={{display:"flex", gap:12, alignItems:"flex-start", width:"100%", textAlign:"left", padding:"13px 14px", marginBottom:10, borderRadius:14, border:`1.5px solid ${s.bd}`, background:s.bg, color:s.fg, fontSize:16, lineHeight:1.45, cursor:disabled?"default":"pointer", transition:"background .15s,border-color .15s"}}>
      <span style={{width:28, height:28, flex:"none", borderRadius:multi?8:14, background:s.dotBg, color:s.dotFg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:750}}>
        {state==="right"?<Icon name="tick" size={16} stroke={3}/>:state==="wrong"?<Icon name="close" size={15} stroke={3}/>:"ABCDE"[i]}
      </span>
      <span style={{flex:1, paddingTop:2}}><QText text={text}/></span>
    </button>
  );
}
const Explain = ({text}) => text ? (
  <div style={{background:"var(--card2)", borderRadius:14, padding:14, marginTop:4, fontSize:15, lineHeight:1.55, color:"var(--ink2)"}}>
    <div style={{fontSize:13, fontWeight:700, color:"var(--ink)", marginBottom:6}}>Explanation</div><QText text={text}/>
  </div>) : null;

function Runner({quiz, onFinish, onExit}) {
  const qs = quiz.questions, practice = quiz.mode==="practice";
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});
  const [flags, setFlags] = useState({});
  const [left, setLeft] = useState(quiz.seconds);
  const [grid, setGrid] = useState(false);
  const [confirm, setConfirm] = useState(null);
  const ansRef = useRef(answers); ansRef.current = answers;
  const doneRef = useRef(false);
  const finish = () => { if (doneRef.current) return; doneRef.current = true; onFinish(ansRef.current); };
  useEffect(() => { if (!quiz.seconds) return; const t=setInterval(()=>setLeft(s=>{ if(s<=1){clearInterval(t); setTimeout(finish,0); return 0;} return s-1; }),1000); return ()=>clearInterval(t); }, []); // eslint-disable-line
  useEffect(() => { window.scrollTo(0,0); }, [idx]);

  const q = qs[idx], ua = answers[q.id]||[], isChecked = practice && checked[q.id];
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
  if (practice && !isChecked) primary = <Btn disabled={ua.length<need} onClick={()=>setChecked(p=>({...p,[q.id]:true}))}>{ua.length<need ? (need>1?`Select ${need} answers`:"Select an answer") : "Check answer"}</Btn>;
  else primary = <Btn onClick={next} kind={isLast?"ok":"primary"}>{isLast ? (practice?"See results":"Finish exam") : "Next question"}</Btn>;

  return (
    <div style={{...C.screen, paddingBottom:"calc(150px + env(safe-area-inset-bottom))"}}>
      <div style={{position:"sticky", top:0, zIndex:20, background:"var(--tab)", backdropFilter:"saturate(180%) blur(20px)", WebkitBackdropFilter:"saturate(180%) blur(20px)", padding:"calc(8px + env(safe-area-inset-top)) 12px 10px", borderBottom:"1px solid var(--sep)"}}>
        <div style={{display:"flex", alignItems:"center", gap:8}}>
          <button onClick={()=>setConfirm("exit")} aria-label="Exit" style={{width:44, height:44, display:"flex", alignItems:"center", justifyContent:"center", borderRadius:22}}><Icon name="close" size={22} color="var(--ink2)"/></button>
          <div style={{flex:1, textAlign:"center"}}>
            <div style={{fontSize:14, fontWeight:650, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>{quiz.title}</div>
            <div style={{fontSize:12, color:"var(--ink2)"}}>Question {idx+1} of {qs.length}</div>
          </div>
          {quiz.seconds ? <Pill color={left<300?"var(--bad)":"var(--ink)"} bg={left<300?"var(--bad-soft)":"var(--card2)"}><Icon name="clock" size={14}/>{fmt(left)}</Pill> : <div style={{width:44}}/>}
          <button onClick={()=>setGrid(true)} aria-label="All questions" style={{width:44, height:44, display:"flex", alignItems:"center", justifyContent:"center"}}><Icon name="grid" size={20} color="var(--ink2)"/></button>
        </div>
        <div style={{marginTop:8}}><Bar pct={(idx+1)/qs.length*100} h={4}/></div>
      </div>

      <div key={q.id} style={{...C.pad, paddingTop:18, animation:"fade .2s"}}>
        <div style={{display:"flex", gap:6, flexWrap:"wrap", alignItems:"center", marginBottom:12}}>
          {q.section && <Pill>{q.section}</Pill>}
          {q.lo && <Pill>{q.lo}{q.k?` · ${q.k}`:""}</Pill>}
          <Pill color="var(--brand)" bg="var(--brand-soft)">{q.pts} pt{q.pts>1?"s":""}</Pill>
          <button onClick={()=>setFlags(f=>({...f,[q.id]:!f[q.id]}))} aria-pressed={!!flags[q.id]} aria-label="Flag question" style={{marginLeft:"auto", minHeight:36, padding:"0 8px", display:"flex", alignItems:"center", gap:4, color:flags[q.id]?"var(--accent)":"var(--ink3)", fontSize:13, fontWeight:600}}><Icon name="flag" size={18}/>{flags[q.id]?"Flagged":"Flag"}</button>
        </div>
        {q.scenario && <div style={{...C.card, padding:14, fontSize:15, color:"var(--ink2)", marginBottom:14, borderLeft:"4px solid var(--brand)"}}><strong style={{color:"var(--ink)"}}>Scenario. </strong><QText text={q.scenario}/></div>}
        <div style={{marginBottom:8}}><QStem text={q.q} size={18}/></div>
        <div style={{fontSize:13, color:"var(--ink3)", marginBottom:16}}>{need>1?`Select ${need} answers`:"Select one answer"}</div>
        {q.opts.map((o,i)=> <Option key={i} i={i} text={o} multi={need>1} state={optState(i)} onClick={()=>pick(i)} disabled={isChecked}/>)}
        {isChecked && (<>
          <div style={{display:"flex", alignItems:"center", gap:10, margin:"6px 0 10px", fontSize:17, fontWeight:700, color:ok?"var(--ok)":"var(--bad)"}}>
            <span style={{width:30, height:30, borderRadius:15, background:ok?"var(--ok)":"var(--bad)", display:"flex", alignItems:"center", justifyContent:"center"}}><Icon name={ok?"tick":"close"} size={17} color="#fff" stroke={3}/></span>
            {ok ? "Correct!" : `Not quite — the answer is ${q.ans.map(a=>"ABCDE"[a]).join(" and ")}`}
          </div>
          <Explain text={q.exp}/>
        </>)}
      </div>

      <div style={{position:"fixed", left:0, right:0, bottom:0, zIndex:20, background:"var(--tab)", backdropFilter:"saturate(180%) blur(20px)", WebkitBackdropFilter:"saturate(180%) blur(20px)", borderTop:"1px solid var(--sep)", padding:"12px 16px calc(12px + env(safe-area-inset-bottom))"}}>
        <div style={{maxWidth:488, margin:"0 auto", display:"flex", gap:10}}>
          <Btn kind="plain" style={{width:56, flex:"none", padding:0}} disabled={idx===0} onClick={()=>setIdx(idx-1)} aria-label="Previous question"><Icon name="back" size={22}/></Btn>
          {primary}
        </div>
      </div>

      <Sheet open={grid} onClose={()=>setGrid(false)} title="All questions">
        <div style={{...C.small, textAlign:"center", marginTop:-8, marginBottom:14}}>{answered} of {qs.length} answered · {Object.values(flags).filter(Boolean).length} flagged</div>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(48px,1fr))", gap:8}}>
          {qs.map((qq,i) => { const a=answers[qq.id]?.length, ch=practice&&checked[qq.id], good=ch&&sameAns(answers[qq.id],qq.ans);
            return <button key={qq.id} onClick={()=>{setIdx(i); setGrid(false);}} style={{height:48, borderRadius:12, fontWeight:700, fontSize:15, position:"relative",
              background:i===idx?"var(--brand)":ch?(good?"var(--ok-soft)":"var(--bad-soft)"):a?"var(--brand-soft)":"var(--card)", color:i===idx?"#fff":ch?(good?"var(--ok)":"var(--bad)"):a?"var(--brand)":"var(--ink2)", border:"1px solid var(--sep)"}}>
              {i+1}{flags[qq.id] && <span style={{position:"absolute", top:4, right:5, width:7, height:7, borderRadius:4, background:"var(--accent)"}}/>}
            </button>; })}
        </div>
        {!practice && <Btn kind="ok" style={{marginTop:18}} onClick={()=>{setGrid(false); setConfirm("finish");}}>Finish exam</Btn>}
      </Sheet>
      <Confirm open={confirm==="exit"} title="Leave this session?" text="Your answers in this session will not be saved." ok="Leave" danger onOk={onExit} onCancel={()=>setConfirm(null)}/>
      <Confirm open={confirm==="finish"} title="Finish the exam?" text={answered<qs.length?`You have ${qs.length-answered} unanswered question${qs.length-answered===1?"":"s"}.`:"You've answered every question."} ok="Finish" onOk={()=>{setConfirm(null); finish();}} onCancel={()=>setConfirm(null)}/>
    </div>
  );
}

function Results({quiz, r, onReview, onClose, onRetry}) {
  const pass = r.pct>=65;
  const bySec = {};
  r.items.forEach(i => { const s=i.q.section||"Other"; bySec[s] = bySec[s]||{pts:0,earned:0}; bySec[s].pts+=i.q.pts; if(i.ok) bySec[s].earned+=i.q.pts; });
  const showPass = quiz.kind==="set" || quiz.kind==="quick";
  return (
    <div style={{...C.screen, padding:"calc(20px + env(safe-area-inset-top)) 16px calc(30px + env(safe-area-inset-bottom))"}}>
      <div style={{display:"flex", justifyContent:"flex-end"}}><button onClick={onClose} style={{color:"var(--brand)", fontSize:17, fontWeight:600, minHeight:44, padding:"0 6px"}}>Done</button></div>
      <div style={{textAlign:"center", animation:"up .35s ease"}}>
        <div style={{fontSize:15, fontWeight:600, color:"var(--ink2)", marginBottom:14}}>{quiz.title}</div>
        <div style={{display:"flex", justifyContent:"center"}}>
          <Ring pct={r.pct} size={168} stroke={14} color={showPass?(pass?"var(--ok)":"var(--bad)"):"var(--brand)"}><div><div style={{fontSize:44, fontWeight:800, letterSpacing:-1}}>{r.pct}%</div><div style={{fontSize:13, color:"var(--ink2)", fontWeight:600}}>{r.earned} of {r.max} pts</div></div></Ring>
        </div>
        <h1 style={{...C.h1, fontSize:28, marginTop:18}}>{showPass ? (pass?"You passed!":"Not yet — keep going") : r.pct>=80?"Great work!":r.pct>=50?"Good progress":"Keep practising"}</h1>
        <p style={{...C.small, fontSize:15, marginTop:6}}>{r.correct} of {r.items.length} questions correct{showPass?" · pass mark 65%":""}</p>
      </div>
      {Object.keys(bySec).length>1 && (<>
        <div style={C.label}>By topic</div>
        <div style={{...C.card, padding:"6px 16px"}}>
          {Object.entries(bySec).map(([s,d],i) => { const p=Math.round(d.earned/d.pts*100); return (
            <div key={s} style={{padding:"12px 0", borderTop:i?"1px solid var(--sep)":"none"}}>
              <div style={{display:"flex", justifyContent:"space-between", fontSize:15, marginBottom:6, gap:8}}><span>{s}</span><span style={{fontWeight:700, color:p>=65?"var(--ok)":"var(--bad)"}}>{p}%</span></div>
              <Bar pct={p} color={p>=65?"var(--ok)":"var(--bad)"}/>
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

/* ═════════════ Glossary ═════════════ */
function Glossary() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState({});
  const list = useMemo(() => { const s=q.trim().toLowerCase(); return GLOSSARY.filter(g=>!s||g.term.toLowerCase().includes(s)||g.def.toLowerCase().includes(s)).sort((a,b)=>a.term.localeCompare(b.term)); }, [q]);
  const groups = list.reduce((a,g)=>{ const l=g.term[0].toUpperCase(); (a[l]=a[l]||[]).push(g); return a; },{});
  return (
    <div>
      <LargeTitle title="Glossary" kicker={`${GLOSSARY.length} key terms`}/>
      <div style={{...C.pad, position:"sticky", top:0, zIndex:10, background:"var(--bg)", paddingTop:8, paddingBottom:8}}>
        <label style={{display:"flex", alignItems:"center", gap:8, background:"var(--card2)", borderRadius:12, padding:"0 12px", minHeight:44}}>
          <Icon name="search" size={18} color="var(--ink3)"/>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search terms and definitions" aria-label="Search glossary" style={{flex:1, border:0, background:"none", fontSize:16, outline:"none", minHeight:44}}/>
          {q && <button onClick={()=>setQ("")} aria-label="Clear search" style={{color:"var(--ink3)"}}><Icon name="close" size={16}/></button>}
        </label>
      </div>
      <div style={C.pad}>
        {list.length===0 && <div style={{textAlign:"center", color:"var(--ink2)", padding:"40px 0"}}>No terms match “{q}”.</div>}
        {Object.entries(groups).map(([l, terms]) => (
          <div key={l}>
            <div style={{...C.label, fontSize:15, color:"var(--brand)", fontWeight:750}}>{l}</div>
            <Group>
              {terms.map((g,i) => { const o = open[g.term] || q.length>1; return (
                <button key={g.term} onClick={()=>setOpen(p=>({...p,[g.term]:!p[g.term]}))} aria-expanded={o} style={{display:"block", width:"100%", textAlign:"left", padding:"13px 16px", borderTop:i?"1px solid var(--sep)":"none"}}>
                  <div style={{display:"flex", alignItems:"center", gap:8}}><span style={{flex:1, fontSize:16, fontWeight:600}}>{g.term}</span><span style={{transform:o?"rotate(90deg)":"none", transition:"transform .2s", display:"flex"}}><Icon name="chev" size={16} color="var(--ink3)"/></span></div>
                  <div style={{fontSize:15, color:"var(--ink2)", marginTop:4, lineHeight:1.5, ...(o?{}:{display:"-webkit-box", WebkitLineClamp:1, WebkitBoxOrient:"vertical", overflow:"hidden"})}}>{g.def}</div>
                </button>); })}
            </Group>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═════════════ More ═════════════ */
function More({st, up}) {
  const [reset, setReset] = useState(false);
  const facts = [["Questions","50 multiple choice"],["Total points","88"],["Pass mark","58 points (65%)"],["Duration","120 min (+25% non-native)"],["Points per question","K2 = 1 · K3 = 2 · K4 = 3"],["Entry requirement","ISTQB Foundation Level"]];
  const time = [[1,"Managing the Test Activities",750],[2,"Managing the Product",390],[3,"Managing the Team",225]];
  return (
    <div>
      <LargeTitle title="More"/>
      <div style={C.pad}>
        <div style={C.label}>Settings</div>
        <Group>
          <div style={{padding:"12px 16px"}}>
            <div style={{fontSize:16, marginBottom:10}}>Appearance</div>
            <Segmented value={st.theme==="system" ? (window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light") : st.theme} onChange={v=>up(()=>({theme:v}))} options={[["light","Light"],["dark","Dark"]]}/>
          </div>
        </Group>

        <div style={C.label}>About the exam</div>
        <Group>{facts.map(([l,v],i)=> <Row key={l} title={l} right={<span style={{fontSize:15, color:"var(--ink2)", textAlign:"right"}}>{v}</span>} last={i===facts.length-1}/>)}</Group>

        <div style={C.label}>Study time per chapter</div>
        <div style={{...C.card, padding:"8px 16px"}}>
          {time.map(([n,t,m],i) => (
            <div key={n} style={{padding:"12px 0", borderTop:i?"1px solid var(--sep)":"none"}}>
              <div style={{display:"flex", justifyContent:"space-between", fontSize:15, marginBottom:6}}><span>{n}. {t}</span><span style={{fontWeight:700}}>{m} min</span></div>
              <Bar pct={m/750*100} color={CH_COLORS[n][0]}/>
            </div>
          ))}
          <div style={{...C.small, padding:"4px 0 8px"}}>Total 1,365 min (22.75 hours) of training.</div>
        </div>

        <div style={C.label}>Cognitive levels</div>
        <Group>{[["K2","Understand","Explain, summarize, compare, give examples."],["K3","Apply","Use a procedure in a given situation."],["K4","Analyze","Break a situation down and decide."]].map(([k,n,d],i)=>
          <Row key={k} left={<Pill color="var(--brand)" bg="var(--brand-soft)">{k}</Pill>} title={n} sub={d} last={i===2}/>)}</Group>

        <div style={C.label}>Data</div>
        <Group>
          <Row title={<span style={{color:"var(--bad)"}}>Reset all progress</span>} sub="Scores, mistakes and reading progress" onClick={()=>setReset(true)} last chevron={false}/>
        </Group>
        <p style={{fontSize:12, color:"var(--ink3)", margin:"18px 4px 0", lineHeight:1.5}}>Independent study aid. Not affiliated with or endorsed by ISTQB®. ISTQB® is a registered trademark of the International Software Testing Qualifications Board.</p>
      </div>
      <Confirm open={reset} title="Reset all progress?" text="This deletes your scores, mistakes and reading progress on this device. It can't be undone." ok="Reset" danger onCancel={()=>setReset(false)}
        onOk={()=>{ up(()=>({mistakes:[], read:{}, bookmark:null, scores:{}, streak:{count:0,last:""}, daily:{}})); try{localStorage.removeItem("cm_scores_v1");}catch(e){} setReset(false); }}/>
    </div>
  );
}
