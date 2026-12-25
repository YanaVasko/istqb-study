/* A colourful style to try. Open the app with ?look=vivid */
const V = `:root[data-look=vivid]`, D = `${V}[data-theme=dark]`;
const tones = (r, list) => Object.entries(list).map(([tone, v]) => `${r}[data-tone=${tone}],${r} [data-tone=${tone}]{${v}}`).join("\n");
const BANDS = {sky:["#2743E3","#4460F5"], coral:["#D5372F","#EE5A4C"], violet:["#6A3BDB","#8559EE"], teal:["#007A66","#0A9880"], rose:["#C22A75","#DC4C92"]};

export const LOOKS = `
${V}{--font:"Lexend",-apple-system,"Segoe UI",sans-serif;--disp:"Lexend",-apple-system,"Segoe UI",sans-serif;
  --bg:#F3F5FF;--card:#FFFFFF;--card2:#E4E8FA;--ink:#161A3A;--ink2:#4A5073;--ink3:#5F6588;--sep:rgba(22,26,58,.13);--lift:0 1px 2px rgba(22,26,58,.05),0 10px 28px rgba(39,67,227,.10);
  --band:#2743E3;--band2:#4460F5;--band-ink:#FFFFFF;--band-soft:rgba(255,255,255,.32);--btn:#2743E3;--btn-ink:#FFFFFF;--brand:#2743E3;--brand-soft:#E3E8FF;--tab:#FFFFFF;
  --sun:#FFC933;--hair:#161A3A;--c1:#2743E3;--c1s:#E3E8FF;--c2:#00705E;--c2s:#CFF5EC;--c3:#BF2F27;--c3s:#FFE1DC;--c4:#6A3BDB;--c4s:#EDE5FF;--c5:#B3246A;--c5s:#FFE0EE;--c6:#7A5200;--c6s:#FFEFC2;--c7:#0A6391;--c7s:#D8F0FF}
${D}{--hair:#93472F;--bg:#0E1130;--card:#191D47;--card2:#282E63;--ink:#F4F5FF;--ink2:#BCC2E6;--ink3:#969DC9;--sep:rgba(200,208,255,.17);--lift:none;
  --btn:#FFC933;--btn-ink:#161A3A;--brand:#A9B7FF;--brand-ink:#161A3A;--brand-soft:#2A3277;--tab:#0E1130;
  --c1:#A9B7FF;--c1s:#2A3277;--c2:#5FE0C8;--c2s:#134A4B;--c3:#FFA097;--c3s:#55262F;--c4:#C7B0FF;--c4s:#3F2C80;--c5:#FF9CCB;--c5s:#54204A;--c6:#FFD768;--c6s:#4A3D1E;--c7:#86D3FF;--c7s:#164265}
${tones(V, Object.fromEntries(Object.entries(BANDS).map(([t,[a,b]])=>[t,`--bg:#F3F5FF;--band:${a};--band2:${b};--line:${a}`])))}
${tones(D, Object.fromEntries(Object.entries(BANDS).map(([t,[a,b]])=>[t,`--bg:#0E1130;--band:${a};--band2:${b};--line:${b}`])))}
${V} .backdrop{display:none}
${V} .band{padding-top:calc(24px + env(safe-area-inset-top));padding-bottom:24px;margin-bottom:12px}
${V} .band h1{font-weight:700;letter-spacing:-.03em}${V} .band-art{display:none}
${V} .band::before,${V} .home .cover::before{content:"";position:absolute;border-radius:50%;background:var(--band2)}
${V} .band::before{width:560px;height:560px;right:0;top:-250px}
${V} .home .cover{color:var(--sun)}${V} .home .cover::before{width:190px;height:190px;right:-40px;top:-50px}
${V} .hero>div:first-child>div:last-child>div{background:var(--sun)!important}
${V} .quick button{border-radius:18px;padding:14px}
${V} .quick button:nth-child(1) svg{color:var(--c1)}${V} .quick button:nth-child(2) svg{color:var(--c3)}${V} .quick button:nth-child(3) svg{color:var(--c2)}
${V} .hello{background:var(--sun);color:#161A3A}

/* Big overlapping circles behind the start pages */
.shapes{position:absolute;inset:0;overflow:hidden;z-index:-1;pointer-events:none}
.shapes i{position:absolute;border-radius:50%;animation:grow 1s cubic-bezier(.2,.8,.2,1) both}
.shapes i:nth-child(1){background:#FFC933}.shapes i:nth-child(2){background:#FF6B5E;animation-delay:.08s}.shapes i:nth-child(3){background:#2743E3;animation-delay:.16s}.shapes i:nth-child(4){background:#4460F5;animation-delay:.3s}
@keyframes grow{from{transform:scale(.7);opacity:0}}
@keyframes float{50%{transform:translateY(-10px)}}
.scene{display:block;width:100%;height:auto;overflow:visible}
.scene .fl{animation:float 6s ease-in-out infinite}.scene .fl.b{animation-duration:7.5s;animation-delay:-2s}.scene .fl.c{animation-duration:5.2s;animation-delay:-3.4s}
${V} .app-page{position:relative;min-height:100vh}
${V} .welcome{max-width:1240px;justify-content:flex-start;gap:0;padding-top:0}
${V} .opening{display:grid;gap:26px;padding-top:calc(88px + env(safe-area-inset-top))}
${V} .intro h1{letter-spacing:-.045em;font-weight:700}
${V} .scene{max-width:430px;margin:0 auto}
${V} .welcome-page .shapes{height:1400px}
${V} .welcome-page .shapes i{left:50%;top:400px}
${V} .welcome-page .shapes i:nth-child(1){width:900px;height:900px;margin-left:-480px;top:388px}
${V} .welcome-page .shapes i:nth-child(2){width:880px;height:880px;margin-left:-425px;top:408px}
${V} .welcome-page .shapes i:nth-child(3){width:900px;height:900px;margin-left:-450px;top:434px}
${V} .welcome-page .shapes i:nth-child(4){width:380px;height:380px;margin-left:-190px;top:490px}
${V} .inside{margin-top:34px;border-radius:28px}
${V} .inside .tile{width:48px;height:48px;border-radius:16px}${V} .inside li{font-weight:600}
${[1,3,2,5,6].map((c,i)=>`${V} .inside li:nth-child(${i+1}) .tile{background:var(--c${c}s);color:var(--c${c})}`).join("")}
${V} .home-page .shapes{height:420px}
${V} .home-page .shapes i:nth-child(1){width:430px;height:430px;right:-190px;top:-250px}
${V} .home-page .shapes i:nth-child(2){width:400px;height:400px;right:-200px;top:-250px}
${V} .home-page .shapes i:nth-child(3){width:370px;height:370px;right:-205px;top:-250px}
${V} .home-page .shapes i:nth-child(4){display:none}
${V} .home header{padding-top:calc(84px + env(safe-area-inset-top))}
@media (max-width:419px){${V} .intro h1{font-size:34px}}
@media (min-width:900px){
  ${V} .opening{grid-template-columns:minmax(0,1.04fr) minmax(0,1fr);gap:40px;align-items:center;min-height:min(100vh,820px);padding:70px 0 40px}
  ${V} .intro{text-align:left}${V} .intro h1{font-size:clamp(40px,4.3vw,58px);line-height:1.04}${V} .intro p{margin:20px 0 0;font-size:20px}${V} .intro .go{justify-content:flex-start;margin-top:30px}
  ${V} .scene{max-width:600px;margin:0}
  ${V} .welcome-page .shapes{height:1200px}
  ${V} .welcome-page .shapes i{left:auto;top:min(50vh,410px);margin-left:0}
  ${V} .welcome-page .shapes i:nth-child(1){width:1500px;height:1500px;right:calc(50% - 1560px);margin-top:-1010px;top:min(50vh,410px)}
  ${V} .welcome-page .shapes i:nth-child(2){width:1500px;height:1500px;right:calc(50% - 1590px);margin-top:-960px;top:min(50vh,410px)}
  ${V} .welcome-page .shapes i:nth-child(3){width:1500px;height:1500px;right:calc(50% - 1625px);margin-top:-905px;top:min(50vh,410px)}
  ${V} .welcome-page .shapes i:nth-child(4){width:520px;height:520px;right:calc(50% - 590px);margin-top:-270px;top:min(50vh,410px)}
  ${V} .inside{margin:36px 0 24px;padding:40px 56px}${V} .inside ul{grid-template-columns:1fr 1fr;gap:26px 32px}
  ${V} .home header{padding-top:56px}
  ${V} .home-page .shapes i:nth-child(1){width:900px;height:900px;right:-330px;top:-560px}
  ${V} .home-page .shapes i:nth-child(2){width:880px;height:880px;right:-360px;top:-570px}
  ${V} .home-page .shapes i:nth-child(3){width:860px;height:860px;right:-390px;top:-580px}
  ${V} .band h1{font-size:34px}
}
`;

export const Shapes = () => <div className="shapes" aria-hidden="true"><i/><i/><i/><i/></div>;

/* A learner at a laptop, with a question, the exam clock and a state transition diagram around them */
export const Scene = () => (
  <svg className="scene" viewBox="0 0 620 540" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
    {/* the diagram that joins the cards */}
    <g stroke="#fff" strokeWidth="3" strokeDasharray="2 10" opacity=".75"><path d="M236 112Q316 40 424 84"/><path d="M516 158Q560 214 540 268"/><path d="M96 262Q70 330 104 384"/></g>
    {/* learner */}
    <path d="M205 262C190 160 236 112 312 112s124 50 108 150c-6 40 12 60 4 96H202c-8-38 10-58 3-96z" fill="var(--hair)"/>
    <circle cx="316" cy="104" r="36" fill="var(--hair)"/>
    <path d="M162 500c0-92 44-142 106-150h88c62 8 106 58 106 150z" fill="#FFC933"/>
    <path d="M276 300h72v52c0 22-16 36-36 36s-36-14-36-36z" fill="#D98A5F"/>
    <path d="M246 214c0-44 28-66 66-66s66 22 66 66v38c0 46-30 76-66 76s-66-30-66-76z" fill="#EFA778"/>
    <path d="M240 226c-2-60 30-90 76-90 44 0 72 28 70 88-22-6-40-22-50-44-18 26-52 42-96 46z" fill="var(--hair)"/>
    <circle cx="246" cy="246" r="13" fill="#EFA778"/><circle cx="378" cy="246" r="13" fill="#EFA778"/>
    <circle cx="246" cy="266" r="6" fill="#FF6B5E"/><circle cx="378" cy="266" r="6" fill="#FF6B5E"/>
    <g stroke="#fff" strokeWidth="5"><circle cx="286" cy="246" r="20" fill="#fff" fillOpacity=".22"/><circle cx="340" cy="246" r="20" fill="#fff" fillOpacity=".22"/><path d="M306 244q7-5 14 0"/></g>
    <circle cx="288" cy="248" r="5" fill="#161A3A"/><circle cx="342" cy="248" r="5" fill="#161A3A"/>
    <path d="M296 290q17 16 34 0" stroke="#161A3A" strokeWidth="5"/>
    <path d="M276 350q36 50 72 0" stroke="#E0A800" strokeWidth="6"/>
    <path d="M192 500c2-40 10-64 24-84M432 500c-2-40-10-64-24-84" stroke="#E0A800" strokeWidth="6"/>
    {/* laptop and desk */}
    <path d="M198 392h228a14 14 0 0 1 14 14v94H184v-94a14 14 0 0 1 14-14z" fill="#F3F5FF"/>
    <path d="M294 446l13 13 24-27" stroke="#2743E3" strokeWidth="9"/>
    <path d="M156 498h312v6a12 12 0 0 1-12 12H168a12 12 0 0 1-12-12z" fill="#9DABF0"/>
    <rect x="20" y="514" width="580" height="12" rx="6" fill="#C9D2FF"/>
    {/* mug and plant */}
    <path d="M498 460h52v36a18 18 0 0 1-18 18h-16a18 18 0 0 1-18-18z" fill="#FF6B5E"/><path d="M550 470h8a11 11 0 0 1 0 24h-9" stroke="#FF6B5E" strokeWidth="7"/>
    <path d="M514 446q-7-9 0-18t0-18M534 446q-7-9 0-18t0-18" stroke="#fff" strokeWidth="4" opacity=".8"/>
    <path d="M82 514l-9-50h62l-9 50z" fill="#FF8FC4"/><path d="M104 464c-4-34-22-52-46-56 0 32 16 52 46 56zM104 464c0-42 12-66 40-78 6 36-8 66-40 78z" fill="#2FD3AE"/>
    {/* question card */}
    <g className="fl"><rect x="14" y="78" width="206" height="178" rx="22" fill="#fff"/>
      <path d="M38 108h112M38 126h74" stroke="#C9D2FF" strokeWidth="9"/>
      {[0,1,2].map(i => <g key={i}><rect x="34" y={146+i*33} width="166" height="26" rx="13" fill={i===1?"#2FD3AE":"#EEF1FF"}/><circle cx="48" cy={159+i*33} r="7" fill={i===1?"#fff":"#C9D2FF"}/><path d={`M66 ${159+i*33}h${[88,70,100][i]}`} stroke={i===1?"#fff":"#A9B5EE"} strokeWidth="6"/></g>)}
      <path d="M180 192l5 5 10-11" transform="translate(-6 0)" stroke="#fff" strokeWidth="4"/></g>
    {/* exam clock */}
    <g className="fl b"><circle cx="474" cy="104" r="50" fill="#fff"/><circle cx="474" cy="104" r="35" stroke="#EEF1FF" strokeWidth="9"/><path d="M474 69a35 35 0 1 1-33 47" stroke="#FF6B5E" strokeWidth="9"/><path d="M474 84v21l13 9" stroke="#161A3A" strokeWidth="6"/></g>
    {/* results */}
    <g className="fl c"><rect x="478" y="272" width="126" height="106" rx="20" fill="#fff"/>{[[498,30,"#FF8FC4"],[525,46,"#FFC933"],[552,66,"#2FD3AE"]].map(([x,h,c]) => <rect key={x} x={x} y={360-h} width="18" height={h} rx="6" fill={c}/>)}</g>
  </svg>
);
