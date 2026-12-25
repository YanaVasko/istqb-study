/* Styles to choose from. Open the app with ?look=bright, calm, teal, navy or lilac */
const V = `:root[data-look]`, D = `${V}[data-theme=dark]`;
const tones = (r, list) => Object.entries(list).map(([tone, v]) => `${r}[data-tone=${tone}],${r} [data-tone=${tone}]{${v}}`).join("\n");
const LIGHT = {sky:["#DCE6FA","#CDDBF7","#2B50C0"], coral:["#F4E8E2","#EEDCD3","#9C4F37"], violet:["#E7E3F6","#DCD5F1","#5E49A8"], teal:["#DFEEEB","#CFE4DF","#1F6F62"], rose:["#F3E4EC","#EBD6E1","#91406A"]};
const DARK = {sky:"#A9BCF7", coral:"#EBAF99", violet:"#C3B5F2", teal:"#8CD0C2", rose:"#E8AAC8"};

/* bg is set for each course as well, so it needs the stronger selector */
const look = (name, bg, light, bgDark, dark) => { const r = `:root[data-look=${name}]`, d = `${r}[data-theme=dark]`; return `${r}{${light}}${r}[data-tone],${r} [data-tone]{${bg}}
${d}{${dark}}${d}[data-tone],${d} [data-tone]{${bgDark}}`; };

export const LOOKS = `
${V}{--font:"Lexend",-apple-system,"Segoe UI",sans-serif;--disp:"Lexend",-apple-system,"Segoe UI",sans-serif;
  --bg:#F6F8FD;--card:#FFFFFF;--card2:#E4E8FA;--ink:#161A3A;--ink2:#4A5073;--ink3:#5F6588;--sep:rgba(22,26,58,.13);--lift:0 1px 2px rgba(22,26,58,.05),0 10px 28px rgba(39,67,227,.10);
  --band:#DCE6FA;--band2:#CDDBF7;--band-ink:#161A3A;--band-soft:rgba(22,26,58,.13);--btn:#2B50C0;--btn-ink:#FFFFFF;--brand:#2B50C0;--brand-soft:#E4EBFB;--tab:#FFFFFF;
  --hair:#161A3A;--c1:var(--brand);--c1s:var(--brand-soft);--c2:var(--brand);--c2s:var(--brand-soft);--c3:var(--brand);--c3s:var(--brand-soft);--c4:var(--brand);--c4s:var(--brand-soft);--c5:var(--brand);--c5s:var(--brand-soft);--c6:var(--brand);--c6s:var(--brand-soft);--c7:var(--brand);--c7s:var(--brand-soft);--bar:var(--brand);--acc:#F0B454;--fig:#2B50C0;--leaf:#5BA897;--skin:#EFA778;--skin2:#D98A5F;--k1:#EEF3FD;--k2:#E3EBFB;--k3:#D3DFF8;--k4:#C2D2F4;--dash:#8FA6DE;--desk:#A9BBE8;--shirt:#2B50C0;--fold:#1F3D99}
${D}{--hair:#93472F;--bg:#0F1430;--card:#191F44;--card2:#282E63;--ink:#F4F5FF;--ink2:#BCC2E6;--ink3:#969DC9;--sep:rgba(200,208,255,.17);--lift:none;
  --btn:#A9BCF7;--btn-ink:#161A3A;--brand:#A9B7FF;--brand-ink:#161A3A;--brand-soft:#2A3277;--tab:#0F1430;
  --band-ink:#F4F5FF;--band-soft:rgba(200,208,255,.2);--k1:#151B3D;--k2:#1B2350;--k3:#232D63;--k4:#2D3979;--dash:#7F90D6;--desk:#5B6BB0;--shirt:#6E8BEB;--fold:#4C69CB}
${tones(V, Object.fromEntries(Object.entries(LIGHT).map(([t,[a,b,c]])=>[t,`--bg:#F6F8FD;--band:${a};--band2:${b};--line:${c}`])))}
${tones(D, Object.fromEntries(Object.entries(DARK).map(([t,c])=>[t,`--bg:#0F1430;--band:#1C2450;--band2:#242E63;--line:${c}`])))}
${V} .backdrop{display:none}
${V} .band{padding-top:calc(24px + env(safe-area-inset-top));padding-bottom:24px;margin-bottom:12px}
${V} .band h1{font-weight:700;letter-spacing:-.03em}${V} .band-art{display:none}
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
${V} .home-page .shapes i:nth-child(1){width:430px;height:430px;right:-190px;top:-250px}
${V} .home-page .shapes i:nth-child(2){width:400px;height:400px;right:-200px;top:-250px}
${V} .home-page .shapes i:nth-child(3){width:370px;height:370px;right:-205px;top:-250px}
${V} .home-page .shapes i:nth-child(4){display:none}
${V} .home header{padding-top:calc(84px + env(safe-area-inset-top))}
@media (max-width:419px){${V} .intro h1{font-size:34px}}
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
${[["#E0E6FF","#2743E3","#2A3277","#A9B7FF"],["#FFE1DC","#BF2F27","#55262F","#FFA097"],["#CFF5EC","#00705E","#134A4B","#5FE0C8"],["#FFE0EE","#B3246A","#54204A","#FF9CCB"],["#FFEFC2","#7A5200","#4A3D1E","#FFD768"]].map(([a,b,c,d],i)=>`${V} .inside li:nth-child(${i+1}) .tile{background:${a};color:${b}}${D} .inside li:nth-child(${i+1}) .tile{background:${c};color:${d}}`).join("")}
/* The other options change the colours and the shape, and use another drawing */
${look("bright", "--bg:#F3F5FF", "--brand:#2743E3;--btn:#2743E3;--brand-soft:#E3E8FF;--k1:#FFC933;--k2:#FF6B5E;--k3:#2743E3;--k4:#4460F5;--dash:#B9C6FF;--desk:#C9D2FF;--shirt:#FFC933;--fold:#E0A800;--acc:#FF6B5E;--fig:#2743E3;--leaf:#2FBF9F",
  "--bg:#0E1130", "--brand:#A9B7FF;--btn:#FFC933;--btn-ink:#161A3A")}
${look("teal", "--bg:#F5F9F8", "--ink:#12302D;--ink2:#46605C;--ink3:#5B736F;--card2:#E0ECE9;--sep:rgba(18,48,45,.13);--lift:0 1px 2px rgba(18,48,45,.05),0 10px 28px rgba(15,110,98,.10);--brand:#0F6E62;--btn:#0F6E62;--brand-soft:#DDF0EC;--k1:#EAF5F2;--k2:#DCEEEA;--k3:#C9E5DF;--k4:#B2D9D1;--dash:#6FAFA4;--desk:#8CC0B7;--shirt:#F08A5D;--fold:#C96A40;--acc:#F2BE5C;--fig:#0F6E62;--hair:#2A1C18;--skin:#A9693F;--skin2:#8A5230",
  "--bg:#0C1A19", "--card:#142927;--card2:#1F3B38;--ink:#F0F8F6;--ink2:#B3CBC7;--ink3:#8BA7A2;--tab:#0C1A19;--sep:rgba(190,225,218,.16);--brand:#7FD3C5;--btn:#7FD3C5;--btn-ink:#0C1A19;--brand-soft:#1B4540;--k1:#11231F;--k2:#152E2A;--k3:#1B3B36;--k4:#234A44;--dash:#5E9E94;--desk:#3F7A71;--shirt:#F08A5D;--fold:#C96A40;--hair:#0A0706")}
${look("navy", "--bg:#F7F8FB", "--brand:#1D3A8A;--btn:#14245C;--brand-soft:#E6EBF8;--k1:#DDE4F5;--k2:#AFC0EA;--k3:#14245C;--k4:#1D3479;--dash:#7F96DB;--desk:#8FA3DC;--acc:#F5B841;--fig:#2F56D3;--shirt:#2F56D3",
  "--bg:#0B1024", "--card:#151C3D;--tab:#0B1024;--k1:#141B3B;--k2:#1D2857;--k3:#1B2A6B;--k4:#263A8C;--brand:#A9BCF7;--btn:#F5B841;--btn-ink:#14172E;--brand-soft:#24305F")}
${look("lilac", "--bg:#FAF8FD", "--ink:#251B3D;--ink2:#574D70;--ink3:#6B6184;--card2:#ECE7F6;--sep:rgba(37,27,61,.13);--lift:0 1px 2px rgba(37,27,61,.05),0 10px 28px rgba(92,64,168,.10);--brand:#5C40A8;--btn:#5C40A8;--brand-soft:#ECE6FA;--k1:#FBE9E3;--k2:#F0EAFB;--k3:#E1D7F7;--k4:#D0C2F1;--dash:#A48FDD;--desk:#B7A5E6;--acc:#F2A48C;--fig:#5C40A8;--shirt:#5C40A8",
  "--bg:#14102A", "--card:#201A3E;--card2:#30285A;--ink:#F6F3FE;--ink2:#C3BADF;--ink3:#9E94C0;--tab:#14102A;--brand:#C6B5F7;--btn:#C6B5F7;--btn-ink:#1B1433;--brand-soft:#3A2F6B;--k1:#2A1D38;--k2:#1F1840;--k3:#2C2358;--k4:#3A2F72;--dash:#8D78CF;--desk:#6A57AC")}
:root[data-look=navy] .corner button{box-shadow:0 0 0 1px var(--sep)}
@media (min-width:900px){
  /* teal: a slanted hill instead of circles */
  :root[data-look=teal] .welcome-page .shapes i{border-radius:46% 54% 60% 40%/58% 44% 56% 42%;transform:rotate(-14deg)}
  :root[data-look=teal] .welcome-page .shapes i:nth-child(n){animation-name:fade-in}
  :root[data-look=teal] .welcome-page .shapes i:nth-child(1){width:1240px;height:1080px;right:calc(50% - 1300px);top:-330px;margin:0}
  :root[data-look=teal] .welcome-page .shapes i:nth-child(2){width:1180px;height:1020px;right:calc(50% - 1300px);top:-290px;margin:0}
  :root[data-look=teal] .welcome-page .shapes i:nth-child(3){width:1110px;height:960px;right:calc(50% - 1300px);top:-250px;margin:0}
  :root[data-look=teal] .welcome-page .shapes i:nth-child(4){width:560px;height:520px;right:calc(50% - 590px);top:90px;margin:0}
  /* lilac: rounded sheets of paper, one on another */
  :root[data-look=lilac] .welcome-page .shapes i:nth-child(n){border-radius:72px;top:76px;margin:0;height:560px;width:1330px}
  :root[data-look=lilac] .welcome-page .shapes i:nth-child(n){animation-name:fade-in}
  :root[data-look=lilac] .welcome-page .shapes i:nth-child(1){right:calc(50% - 1428px);top:124px;width:1426px;height:464px}
  :root[data-look=lilac] .welcome-page .shapes i:nth-child(2){right:calc(50% - 1404px);top:100px;width:1378px;height:512px}
  :root[data-look=lilac] .welcome-page .shapes i:nth-child(3){right:calc(50% - 1380px)}
  :root[data-look=lilac] .welcome-page .shapes i:nth-child(4){border-radius:50%;width:470px;height:470px;right:calc(50% - 560px);top:120px}
}
@keyframes fade-in{from{opacity:0;translate:60px 0}}
`;
export const Shapes = () => <div className="shapes" aria-hidden="true"><i/><i/><i/><i/></div>;

/* The parts that the drawings share */
const Dots = ({d}) => <g stroke="var(--dash)" strokeWidth="3" strokeDasharray="2 10">{d.map(x => <path key={x} d={x}/>)}</g>;
const Plant = ({x=0}) => <g transform={`translate(${x} 0)`}><path d="M82 514l-9-50h62l-9 50z" fill="var(--dash)"/><path d="M104 464c-4-34-22-52-46-56 0 32 16 52 46 56zM104 464c0-42 12-66 40-78 6 36-8 66-40 78z" fill="var(--leaf)"/></g>;
const Mug = () => <><path d="M498 460h52v36a18 18 0 0 1-18 18h-16a18 18 0 0 1-18-18z" fill="var(--acc)"/><path d="M550 470h8a11 11 0 0 1 0 24h-9" stroke="var(--acc)" strokeWidth="7"/><path d="M514 446q-7-9 0-18t0-18M534 446q-7-9 0-18t0-18" stroke="var(--dash)" strokeWidth="4"/></>;
const Desk = () => <rect x="20" y="514" width="580" height="12" rx="6" fill="var(--desk)"/>;
const Clock = ({x=474, y=104}) => <g className="fl b"><circle cx={x} cy={y} r="50" fill="#fff"/><circle cx={x} cy={y} r="35" stroke="#ECEFF8" strokeWidth="9"/><path d={`M${x} ${y-35}a35 35 0 1 1-33 47`} stroke="var(--acc)" strokeWidth="9"/><path d={`M${x} ${y-20}v21l13 9`} stroke="#161A3A" strokeWidth="6"/></g>;
const Results = ({x=478, y=272}) => <g className="fl c"><rect x={x} y={y} width="126" height="106" rx="20" fill="#fff"/>{[[28,30,.3],[55,46,.6],[82,66,1]].map(([a,h,o]) => <rect key={a} x={x+a-8} y={y+88-h} width="18" height={h} rx="6" fill="var(--fig)" opacity={o}/>)}</g>;
const Answers = ({x, y, w}) => [0,1,2].map(i => <g key={i}><rect x={x} y={y+i*33} width={w} height="26" rx="13" fill={i===1?"var(--leaf)":"#EEF1FA"}/><circle cx={x+14} cy={y+13+i*33} r="7" fill={i===1?"#fff":"#C6CEE6"}/><path d={`M${x+32} ${y+13+i*33}h${w*[.53,.42,.6][i]}`} stroke={i===1?"#fff":"#AEB9DB"} strokeWidth="6"/>{i===1 && <path d={`M${x+w-26} ${y+46}l5 5 10-11`} stroke="#fff" strokeWidth="4"/>}</g>);
const Question = () => <g className="fl"><rect x="14" y="78" width="206" height="178" rx="22" fill="#fff"/><path d="M38 108h112M38 126h74" stroke="#CDD5EC" strokeWidth="9"/><Answers x={34} y={146} w={166}/></g>;

const Learner = ({second}) => <>
  <Dots d={["M236 112Q316 40 424 84","M516 158Q560 214 540 268","M96 262Q70 330 104 384"]}/>
  {!second && <><path d="M205 262C190 160 236 112 312 112s124 50 108 150c-6 40 12 60 4 96H202c-8-38 10-58 3-96z" fill="var(--hair)"/><circle cx="316" cy="104" r="36" fill="var(--hair)"/></>}
  <path d="M162 500c0-92 44-142 106-150h88c62 8 106 58 106 150z" fill="var(--shirt)"/>
  <path d="M276 300h72v52c0 22-16 36-36 36s-36-14-36-36z" fill="var(--skin2)"/>
  <path d="M246 214c0-44 28-66 66-66s66 22 66 66v38c0 46-30 76-66 76s-66-30-66-76z" fill="var(--skin)"/>
  {second ? <>
    <path d="M238 232c-12-22-14-52 6-66 0-24 28-40 50-32 18-16 48-12 58 6 26-2 44 20 36 44 10 16 6 36-2 48-8-8-10-20-12-32-20 4-34-2-44-12-16 12-34 14-50 8-14 10-22 10-30 8 0 10-4 20-12 28z" fill="var(--hair)"/>
    <path d="M242 246c-14-140 154-140 140 0" stroke="#fff" strokeWidth="11"/><rect x="226" y="226" width="26" height="50" rx="13" fill="var(--fig)"/><rect x="372" y="226" width="26" height="50" rx="13" fill="var(--fig)"/>
    <path d="M272 230q12-7 24 0M328 230q12-7 24 0" stroke="var(--hair)" strokeWidth="5"/>
  </> : <>
    <path d="M240 226c-2-60 30-90 76-90 44 0 72 28 70 88-22-6-40-22-50-44-18 26-52 42-96 46z" fill="var(--hair)"/>
    <circle cx="246" cy="246" r="13" fill="var(--skin)"/><circle cx="378" cy="246" r="13" fill="var(--skin)"/><circle cx="246" cy="266" r="6" fill="var(--acc)"/><circle cx="378" cy="266" r="6" fill="var(--acc)"/>
    <g stroke="#fff" strokeWidth="5"><circle cx="286" cy="246" r="20" fill="#fff" fillOpacity=".22"/><circle cx="340" cy="246" r="20" fill="#fff" fillOpacity=".22"/><path d="M306 244q7-5 14 0"/></g>
  </>}
  <circle cx="286" cy="248" r="5" fill="#161A3A"/><circle cx="340" cy="248" r="5" fill="#161A3A"/><path d="M296 290q17 16 34 0" stroke="#161A3A" strokeWidth="5"/>
  <path d="M276 350q36 50 72 0" stroke="var(--fold)" strokeWidth="6"/>{second && <path d="M296 382v44M330 382v44" stroke="#fff" strokeWidth="5"/>}
  <path d="M198 392h228a14 14 0 0 1 14 14v94H184v-94a14 14 0 0 1 14-14z" fill="#F3F5FC"/><path d="M294 446l13 13 24-27" stroke="var(--fig)" strokeWidth="9"/>
  <path d="M156 498h312v6a12 12 0 0 1-12 12H168a12 12 0 0 1-12-12z" fill="#C5CEE6"/>
  <Desk/><Mug/><Plant/><Question/><Clock/><Results/>
</>;

/* A big screen with an exam question, and the exam tools around it */
const Screen = () => <>
  <Dots d={["M470 96Q556 110 552 190","M66 306Q30 380 84 420"]}/>
  <path d="M272 420h76l12 88H260z" fill="#A9B7DF"/><rect x="216" y="498" width="188" height="18" rx="9" fill="#C9D3EE"/>
  <rect x="84" y="96" width="452" height="334" rx="28" fill="#0D1840"/><rect x="100" y="112" width="420" height="302" rx="16" fill="#fff"/>
  <path d="M124 140h372" stroke="#E6EBF6" strokeWidth="9"/><path d="M124 140h140" stroke="var(--fig)" strokeWidth="9"/>
  <path d="M126 178h270M126 202h190" stroke="#B9C5E3" strokeWidth="11"/>
  {[0,1,2].map(i => <g key={i}><rect x="124" y={232+i*56} width="372" height="44" rx="14" fill={i===1?"var(--fig)":"#F0F3FA"}/><circle cx="150" cy={254+i*56} r="11" fill={i===1?"#fff":"#C9D3EA"}/><path d={`M178 ${254+i*56}h${[190,150,220][i]}`} stroke={i===1?"#fff":"#AEBBDD"} strokeWidth="9"/></g>)}<path d="M430 310l8 8 16-18" stroke="#fff" strokeWidth="6"/>
  <Desk/><Mug/><Plant x={-14}/><Clock x={532} y={84}/>
  <g className="fl"><rect x="8" y="196" width="118" height="148" rx="20" fill="#fff"/><rect x="24" y="212" width="86" height="30" rx="9" fill="#E3E9F7"/><path d="M80 227h16" stroke="#161A3A" strokeWidth="6"/>{[0,1,2].flatMap(a => [0,1,2].map(b => <rect key={`${a}${b}`} x={24+b*31} y={254+a*26} width="24" height="19" rx="6" fill={b===2 ? a===2 ? "var(--fig)" : "var(--acc)" : "#E3E9F7"}/>))}</g>
  <g className="fl c"><path d="M492 218h92a14 14 0 0 1 14 14v72l-28 28h-78a14 14 0 0 1-14-14v-86a14 14 0 0 1 14-14z" fill="var(--acc)"/><path d="M598 304h-18a10 10 0 0 0-10 10v18z" fill="#fff" opacity=".6"/><path d="M500 246h74M500 268h74M500 290h40" stroke="#7A5310" strokeWidth="6" opacity=".55"/></g>
</>;

/* What the learner works for: books, a graduation cap and the certificate */
const Certificate = () => <>
  <Dots d={["M120 236Q92 160 168 118","M500 170Q560 214 548 270"]}/>
  <rect x="206" y="66" width="300" height="220" rx="20" fill="#fff"/><rect x="222" y="82" width="268" height="188" rx="10" stroke="#D0C2F1" strokeWidth="4"/>
  <path d="M296 116h120" stroke="var(--fig)" strokeWidth="12"/><path d="M262 150h188M282 172h148" stroke="#CFC8E2" strokeWidth="8"/><path d="M254 232h72" stroke="#A79CC6" strokeWidth="5"/><path d="M262 222q10-20 18-2t18-6 16 4" stroke="var(--fig)" strokeWidth="4"/>
  <path d="M414 236l-12 62 26-14 26 14-12-62z" fill="var(--fig)"/><circle cx="428" cy="222" r="32" fill="var(--acc)"/><path d="M414 222l10 10 19-20" stroke="#fff" strokeWidth="7"/>
  <rect x="176" y="452" width="292" height="62" rx="12" fill="var(--fig)"/><path d="M468 464H214a19 19 0 0 0 0 38h254z" fill="#fff"/><path d="M236 476h232M236 490h232" stroke="#D9D2EC" strokeWidth="3"/>
  <rect x="200" y="398" width="256" height="54" rx="12" fill="var(--acc)"/><path d="M200 409h228a16 16 0 0 1 0 32H200z" fill="#fff"/><path d="M200 420h212M200 431h212" stroke="#EAD9D3" strokeWidth="3"/>
  <rect x="186" y="348" width="266" height="50" rx="12" fill="var(--dash)"/><path d="M452 358H220a15 15 0 0 0 0 30h232z" fill="#fff"/><path d="M240 368h212M240 379h212" stroke="#D9D2EC" strokeWidth="3"/>
  <path d="M250 306v28c0 20 142 20 142 0v-28z" fill="#2B2148"/><path d="M321 256l128 46-128 46-128-46z" fill="#3B2E63"/><path d="M321 302l92 14v34" stroke="var(--acc)" strokeWidth="5"/><path d="M405 348h16l5 26h-26z" fill="var(--acc)"/>
  <Desk/><Mug/><Plant/>
  <g className="fl"><rect x="8" y="230" width="172" height="142" rx="20" fill="#fff"/><path d="M28 252h70" stroke="#CFC8E2" strokeWidth="8"/><Answers x={24} y={266} w={140}/></g><Clock x={556} y={120}/><Results x={488} y={272}/>
</>;

const SCENES = {teal:<Learner second/>, navy:<Screen/>, lilac:<Certificate/>};
export const Scene = () => <svg className="scene" viewBox="0 0 620 540" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">{SCENES[document.documentElement.dataset.look] || <Learner/>}</svg>;

const chosen = new URLSearchParams(window.location.search).get("look");
if (chosen) document.documentElement.dataset.look = chosen;
