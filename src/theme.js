/* The colours, the start pages and their drawing. These rules come after the ones in App.js and win over them */
const V = ":root", D = `${V}[data-theme=dark]`;
const tones = (r, list) => Object.entries(list).map(([tone, v]) => `${r}[data-tone=${tone}],${r} [data-tone=${tone}]{${v}}`).join("\n");
const LIGHT = {sky:["#DCE6FA","#CDDBF7","#2B50C0"], coral:["#F4E8E2","#EEDCD3","#9C4F37"], violet:["#E7E3F6","#DCD5F1","#5E49A8"], teal:["#DFEEEB","#CFE4DF","#1F6F62"], rose:["#F3E4EC","#EBD6E1","#91406A"]};
const DARK = {sky:["#A9C0FF","#2A4BB8","#3459CF"], coral:["#FFB9A0","#8A4430","#9F523C"], violet:["#CDBEFF","#5B43AE","#6B52C2"], teal:["#8FE3D0","#17685D","#1F7B6E"], rose:["#FFB3D4","#8A3463","#9F4175"]};

export const THEME = `
${V}{--panel:#1A2260;--font:"Lexend",-apple-system,"Segoe UI",sans-serif;--disp:"Lexend",-apple-system,"Segoe UI",sans-serif;
  --bg:#F3F5FF;--card:#FFFFFF;--card2:#E4E8FA;--ink:#161A3A;--ink2:#4A5073;--ink3:#5F6588;--sep:rgba(22,26,58,.13);--lift:0 1px 2px rgba(22,26,58,.05),0 10px 28px rgba(39,67,227,.10);
  --band:#DCE6FA;--band2:#CDDBF7;--band-ink:#161A3A;--band-soft:rgba(22,26,58,.13);--btn:#2743E3;--btn-ink:#FFFFFF;--brand:#2743E3;--brand-soft:#E3E8FF;--tab:#FFFFFF;
  --hair:#161A3A;--c1:var(--brand);--c1s:var(--brand-soft);--c2:var(--brand);--c2s:var(--brand-soft);--c3:var(--brand);--c3s:var(--brand-soft);--c4:var(--brand);--c4s:var(--brand-soft);--c5:var(--brand);--c5s:var(--brand-soft);--c6:var(--brand);--c6s:var(--brand-soft);--c7:var(--brand);--c7s:var(--brand-soft);--bar:var(--brand);--acc:#FF6B5E;--fig:#2743E3;--leaf:#2FBF9F;--skin:#EFA778;--skin2:#D98A5F;--k1:#FFC933;--k2:#FF6B5E;--k3:#2743E3;--k4:#4460F5;--dash:#B9C6FF;--desk:#C9D2FF;--shirt:#FFC933;--fold:#E0A800}
${D}{--panel:#232D63;--c1:var(--brand);--c1s:var(--brand-soft);--c2:var(--brand);--c2s:var(--brand-soft);--c3:var(--brand);--c3s:var(--brand-soft);--c4:var(--brand);--c4s:var(--brand-soft);--c5:var(--brand);--c5s:var(--brand-soft);--c6:var(--brand);--c6s:var(--brand-soft);--c7:var(--brand);--c7s:var(--brand-soft);--hair:#93472F;--bg:#0E1130;--card:#191F44;--card2:#282E63;--ink:#F4F5FF;--ink2:#BCC2E6;--ink3:#969DC9;--sep:rgba(200,208,255,.17);--lift:none;
  --btn:#FFC933;--btn-ink:#161A3A;--brand:#A9B7FF;--brand-ink:#161A3A;--brand-soft:#2A3277;--tab:#0F1430;
  --band-ink:#F4F5FF;--band-soft:rgba(200,208,255,.2);--k1:#151B3D;--k2:#1B2350;--k3:#232D63;--k4:#2D3979;--dash:#7F90D6;--desk:#5B6BB0;--shirt:#6E8BEB;--fold:#4C69CB}
${tones(V, Object.fromEntries(Object.entries(LIGHT).map(([t,[a,b,c]])=>[t,`--bg:#F3F5FF;--band:${a};--band2:${b};--line:${c}`])))}
${tones(D, Object.fromEntries(Object.entries(DARK).map(([t,[c,a,b]])=>[t,`--bg:#0E1130;--band:#1C2450;--band2:#242E63;--line:${c};--cover:${a};--cover2:${b}`])))}
${D} .home-page{--k1:#FFC933;--k2:#FF6B5E;--k3:#2743E3}
${D} .home .cover{background:var(--cover)}${D} .home .cover::before{background:var(--cover2)}
${D} .home .cards button{background:#20284F}
${V} .band{padding-top:calc(24px + env(safe-area-inset-top));padding-bottom:24px;margin-bottom:12px}
${V} .band h1{font-weight:700;letter-spacing:-.03em}
${V} .band::before,${V} .home .cover::before{content:"";position:absolute;border-radius:50%;background:var(--band2)}
${V} .band::before{width:560px;height:560px;right:0;top:-250px}
${V} .home .cover{color:var(--line)}${V} .home .cover::before{width:190px;height:190px;right:-40px;top:-50px}
${V} .hero>div:first-child>div:last-child>div{background:var(--line)!important}
${V} .quick button{border-radius:18px;padding:14px}
${V} .quick svg{color:var(--line)}

/* Big overlapping circles behind the start pages */
.shapes{position:absolute;inset:0;overflow:hidden;z-index:-1;pointer-events:none}
.shapes i{position:absolute;border-radius:50%;animation:grow 1s cubic-bezier(.2,.8,.2,1) both}
.shapes i:nth-child(1){background:var(--k1)}.shapes i:nth-child(2){background:var(--k2);animation-delay:.08s}.shapes i:nth-child(3){background:var(--k3);animation-delay:.16s}.shapes i:nth-child(4){background:var(--k4);animation-delay:.3s}
@keyframes grow{from{transform:scale(.7);opacity:0}}
@keyframes float{50%{transform:translateY(-10px)}}
.scene{display:block;width:100%;height:auto;overflow:visible}
.scene .fl>:first-child{filter:drop-shadow(0 6px 14px rgba(30,50,120,.16))}
.scene .fl{animation:float 6s ease-in-out infinite}.scene .fl.b{animation-duration:7.5s;animation-delay:-2s}.scene .fl.c{animation-duration:5.2s;animation-delay:-3.4s}
${V} .app-page{position:relative;min-height:100vh}
${V} .welcome{max-width:1240px;justify-content:flex-start;gap:0;padding-top:0}
${V} .opening{display:grid;gap:26px;padding-top:calc(88px + env(safe-area-inset-top))}
${V} .intro h1{letter-spacing:-.045em;font-weight:700}
${V} .scene{max-width:430px;margin:0 auto}
${V} .welcome-page .shapes i{left:50%;top:400px}
${V} .welcome-page .shapes i:nth-child(1){width:900px;height:900px;margin-left:-480px;top:388px}
${V} .welcome-page .shapes i:nth-child(2){width:880px;height:880px;margin-left:-425px;top:408px}
${V} .welcome-page .shapes i:nth-child(3){width:900px;height:900px;margin-left:-450px;top:434px}
${V} .welcome-page .shapes i:nth-child(4){width:380px;height:380px;margin-left:-190px;top:490px}
@media (min-width:600px) and (max-width:899px){${V} .inside ul{grid-template-columns:1fr 1fr}}
${V} .inside{margin-top:34px;border-radius:28px}
${V} .inside .tile{width:48px;height:48px;border-radius:16px}${V} .inside li{font-weight:600}
${V} .home-page .shapes{height:420px}
${V} .home-page .shapes i:nth-child(1){width:330px;height:330px;right:-120px;top:-236px}
${V} .home-page .shapes i:nth-child(2){width:306px;height:306px;right:-126px;top:-232px}
${V} .home-page .shapes i:nth-child(3){width:282px;height:282px;right:-132px;top:-228px}
${V} .home-page .shapes i:nth-child(4){display:none}
${V} .home header{padding-top:calc(84px + env(safe-area-inset-top))}
/* The page ends in blue on phones */
@media (max-width:899px){${V} .welcome .legal a{color:#fff}}
@media (max-width:419px){${V} .intro h1{font-size:34px}}
/* On phones the title of each tab stays at the top. On Learn the three shortcuts below it scroll away */
@media (max-width:899px) and (min-height:480px){
  ${V}{--head:calc(62px + env(safe-area-inset-top))}
  ${V} .band,${V} .split .hero>div:first-child{position:sticky;top:0;z-index:20;padding:calc(14px + env(safe-area-inset-top)) 16px 14px;min-height:var(--head);display:grid;align-content:center}
  ${V} .split,${V} .split .hero{display:contents}${V} .split::before{display:none}
  ${V} .split .hero>div:first-child,${V} .split .quick{background:var(--band);color:var(--band-ink);box-shadow:0 0 0 100vmax var(--band);clip-path:inset(0 -100vmax)}
  ${V} .split .quick{padding:2px 16px 20px;margin-bottom:12px}${V} .quick button{padding:12px 10px}
}
@media (min-width:900px){
  ${V} .opening{grid-template-columns:minmax(0,1.04fr) minmax(0,1fr);gap:40px;align-items:center;min-height:min(calc(100vh - 190px),640px);padding:64px 0 0}
  ${V} .intro{text-align:left}${V} .intro h1{font-size:clamp(40px,4.3vw,58px);line-height:1.04}${V} .intro p{margin:20px 0 0;font-size:20px}${V} .intro .go{justify-content:flex-start;margin-top:30px}
  ${V} .scene{max-width:540px;margin:0 auto}
  ${V} .welcome-page .shapes i{left:auto;top:min(44vh,350px);margin-left:0}
  ${V} .welcome-page .shapes i:nth-child(1){width:1500px;height:1500px;right:calc(50% - 1560px);margin-top:-1010px;top:min(44vh,350px)}
  ${V} .welcome-page .shapes i:nth-child(2){width:1500px;height:1500px;right:calc(50% - 1590px);margin-top:-960px;top:min(44vh,350px)}
  ${V} .welcome-page .shapes i:nth-child(3){width:1500px;height:1500px;right:calc(50% - 1625px);margin-top:-905px;top:min(44vh,350px)}
  ${V} .welcome-page .shapes i:nth-child(4){width:520px;height:520px;right:calc(50% - 590px);margin-top:-270px;top:min(44vh,350px)}
  ${V} .inside{margin:20px 0 24px;padding:24px 28px}${V} .inside ul{grid-template-columns:repeat(5,minmax(0,1fr));gap:20px}${V} .inside li{flex-direction:column;gap:10px;text-align:center;font-size:16px}
  ${V} .home header{padding-top:56px}
  ${V} .home-page .shapes i:nth-child(1){width:900px;height:900px;right:-330px;top:-560px}
  ${V} .home-page .shapes i:nth-child(2){width:880px;height:880px;right:-360px;top:-570px}
  ${V} .home-page .shapes i:nth-child(3){width:860px;height:860px;right:-390px;top:-580px}
  ${V} .band h1{font-size:34px}
}

/* Every feature has its own colour */
${V} .inside .tile{background:var(--b);color:var(--c)}
${[["#E0E6FF","#2743E3","#2A3277","#A9B7FF"],["#FFE1DC","#BF2F27","#55262F","#FFA097"],["#CFF5EC","#00705E","#134A4B","#5FE0C8"],["#FFE0EE","#B3246A","#54204A","#FF9CCB"],["#FFEFC2","#7A5200","#4A3D1E","#FFD768"]].map(([a,b,c,d],i)=>`${V} .inside li:nth-child(${i+1}) .tile{--b:${a};--c:${b}}${D} .inside li:nth-child(${i+1}) .tile{--b:${c};--c:${d}}`).join("")}
${[["#2743E3","#A9B7FF"],["#E8483C","#FFA097"],["#0E9C84","#5FE0C8"],["#D63384","#FF9CCB"],["#E09B00","#FFD768"]].map(([a,b],i)=>`${V} .inside li:nth-child(${i+1}),${V} .dots i:nth-child(${i+1}){--t:${a};--on:#fff}${D} .inside li:nth-child(${i+1}),${D} .dots i:nth-child(${i+1}){--t:${b};--on:#161A3A}`).join("")}
/* 1: each feature lights up in turn */
@keyframes pop{0%{opacity:0;transform:translateY(26px) scale(.9)}60%{opacity:1;transform:translateY(-5px) scale(1.02)}100%{opacity:1;transform:none}}
@keyframes lit{0%,24%,100%{transform:none;box-shadow:none;background:var(--b);color:var(--c)}5%,17%{transform:translateY(-5px) scale(1.18) rotate(-4deg);background:var(--t);color:var(--on);box-shadow:0 10px 20px -6px var(--t)}}
@keyframes word{0%,24%,100%{color:var(--ink)}5%,17%{color:var(--t)}}
${V} .show-1 li{animation:pop .6s calc(.7s + var(--i)*.12s) both,word 7.5s calc(1.8s + var(--i)*1.5s) infinite}
${V} .show-1 .tile{animation:lit 7.5s calc(1.8s + var(--i)*1.5s) ease-in-out infinite}
/* 2: a strip that keeps moving */
@keyframes strip{to{transform:translateX(-100%)}}
${V} .show-2{display:flex;gap:0;overflow:hidden;padding:20px 0;-webkit-mask:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);mask:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent)}
${V} .show-2 ul{flex:none;display:flex;gap:14px;padding-right:14px;animation:strip 22s linear infinite}
${V} .show-2 li{flex-direction:row;white-space:nowrap;background:var(--bg);border-radius:20px;padding:10px 20px 10px 10px;font-size:17px;text-align:left}
${V} .show-2:hover ul{animation-play-state:paused}
/* 3: one feature at a time */
@keyframes turn{0%{opacity:0;transform:translateY(26px)}4%,18%{opacity:1;transform:none}22%,100%{opacity:0;transform:translateY(-26px)}}
@keyframes turntile{0%{transform:rotate(-35deg) scale(.5)}6%{transform:rotate(6deg) scale(1.08)}9%,100%{transform:none}}
@keyframes dot{0%,21%{width:28px;background:var(--t)}25%,96%{width:9px;background:var(--card2)}100%{width:28px;background:var(--t)}}
${V} .show-3{gap:12px;overflow:hidden}
${V} .show-3 ul{display:grid;grid-template-columns:1fr}
${V} .show-3 li{grid-area:1/1;flex-direction:row;justify-content:center;gap:16px;font-size:clamp(19px,2.2vw,26px);font-weight:700;opacity:0;animation:turn 11s calc(.6s + var(--i)*2.2s) infinite}
${V} .show-3 .tile{background:var(--t)!important;color:var(--on)!important;animation:turntile 11s calc(.6s + var(--i)*2.2s) infinite}
${V} .dots{display:flex;justify-content:center;gap:7px}${V} .dots i{width:9px;height:9px;border-radius:5px;background:var(--card2);animation:dot 11s calc(.6s + var(--i)*2.2s) infinite}
`;

export const Shapes = () => <div className="shapes" aria-hidden="true"><i/><i/><i/><i/></div>;

/* The parts that the drawings share */
const Dots = ({d}) => <g stroke="var(--dash)" strokeWidth="3" strokeDasharray="2 10">{d.map(x => <path key={x} d={x}/>)}</g>;
const Plant = () => <g><path d="M82 514l-9-50h62l-9 50z" fill="var(--dash)"/><path d="M104 464c-4-34-22-52-46-56 0 32 16 52 46 56zM104 464c0-42 12-66 40-78 6 36-8 66-40 78z" fill="var(--leaf)"/></g>;
const Mug = () => <><path d="M498 460h52v36a18 18 0 0 1-18 18h-16a18 18 0 0 1-18-18z" fill="var(--acc)"/><path d="M550 470h8a11 11 0 0 1 0 24h-9" stroke="var(--acc)" strokeWidth="7"/><path d="M514 446q-7-9 0-18t0-18M534 446q-7-9 0-18t0-18" stroke="var(--dash)" strokeWidth="4"/></>;
const Desk = () => <rect x="20" y="514" width="580" height="12" rx="6" fill="var(--desk)"/>;
const Clock = ({x=474, y=104}) => <g className="fl b"><circle cx={x} cy={y} r="50" fill="#fff"/><circle cx={x} cy={y} r="35" stroke="#ECEFF8" strokeWidth="9"/><path d={`M${x} ${y-35}a35 35 0 1 1-33 47`} stroke="var(--acc)" strokeWidth="9"/><path d={`M${x} ${y-20}v21l13 9`} stroke="#161A3A" strokeWidth="6"/></g>;
const Results = ({x=478, y=272}) => <g className="fl c"><rect x={x} y={y} width="126" height="106" rx="20" fill="#fff"/>{[[28,30,.3],[55,46,.6],[82,66,1]].map(([a,h,o]) => <rect key={a} x={x+a-8} y={y+88-h} width="18" height={h} rx="6" fill="var(--fig)" opacity={o}/>)}</g>;
const Answers = ({x, y, w}) => [0,1,2].map(i => <g key={i}><rect x={x} y={y+i*33} width={w} height="26" rx="13" fill={i===1?"var(--leaf)":"#EEF1FA"}/><circle cx={x+14} cy={y+13+i*33} r="7" fill={i===1?"#fff":"#C6CEE6"}/><path d={`M${x+32} ${y+13+i*33}h${w*[.53,.42,.6][i]}`} stroke={i===1?"#fff":"#AEB9DB"} strokeWidth="6"/>{i===1 && <path d={`M${x+w-26} ${y+46}l5 5 10-11`} stroke="#fff" strokeWidth="4"/>}</g>);
const Question = () => <g className="fl"><rect x="14" y="78" width="206" height="178" rx="22" fill="#fff"/><path d="M38 108h112M38 126h74" stroke="#CDD5EC" strokeWidth="9"/><Answers x={34} y={146} w={166}/></g>;

const Learner = () => <>
  <Dots d={["M236 112Q316 40 424 84","M516 158Q560 214 540 268","M96 262Q70 330 104 384"]}/>
  <path d="M205 262C190 160 236 112 312 112s124 50 108 150c-6 40 12 60 4 96H202c-8-38 10-58 3-96z" fill="var(--hair)"/><circle cx="316" cy="104" r="36" fill="var(--hair)"/>
  <path d="M162 500c0-92 44-142 106-150h88c62 8 106 58 106 150z" fill="var(--shirt)"/>
  <path d="M276 300h72v52c0 22-16 36-36 36s-36-14-36-36z" fill="var(--skin2)"/>
  <path d="M246 214c0-44 28-66 66-66s66 22 66 66v38c0 46-30 76-66 76s-66-30-66-76z" fill="var(--skin)"/>
    <path d="M240 226c-2-60 30-90 76-90 44 0 72 28 70 88-22-6-40-22-50-44-18 26-52 42-96 46z" fill="var(--hair)"/>
    <circle cx="246" cy="246" r="13" fill="var(--skin)"/><circle cx="378" cy="246" r="13" fill="var(--skin)"/><circle cx="246" cy="266" r="6" fill="var(--acc)"/><circle cx="378" cy="266" r="6" fill="var(--acc)"/>
    <g stroke="#fff" strokeWidth="5"><circle cx="286" cy="246" r="20" fill="#fff" fillOpacity=".22"/><circle cx="340" cy="246" r="20" fill="#fff" fillOpacity=".22"/><path d="M306 244q7-5 14 0"/></g>
  <circle cx="286" cy="248" r="5" fill="#161A3A"/><circle cx="340" cy="248" r="5" fill="#161A3A"/><path d="M296 290q17 16 34 0" stroke="#161A3A" strokeWidth="5"/>
  <path d="M276 350q36 50 72 0" stroke="var(--fold)" strokeWidth="6"/>
  <path d="M198 392h228a14 14 0 0 1 14 14v94H184v-94a14 14 0 0 1 14-14z" fill="#F3F5FC"/><path d="M294 446l13 13 24-27" stroke="var(--fig)" strokeWidth="9"/>
  <path d="M156 498h312v6a12 12 0 0 1-12 12H168a12 12 0 0 1-12-12z" fill="#C5CEE6"/>
  <Desk/><Mug/><Plant/><Question/><Clock/><Results/>
</>;

export const Scene = () => <svg className="scene" viewBox="0 0 620 540" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round"><Learner/></svg>;
