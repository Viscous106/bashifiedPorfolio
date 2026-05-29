/* ═══════════════════════════════════════
   MATRIX BG
═══════════════════════════════════════ */
(()=>{
  const c=document.getElementById('mx'),x=c.getContext('2d');
  const resize=()=>{c.width=innerWidth;c.height=innerHeight};
  resize(); addEventListener('resize',resize);
  const ch='01アイウエオカキクケコサシスセ',cols=()=>Math.floor(c.width/18);
  let drops=Array(cols()).fill(1);
  setInterval(()=>{
    if(drops.length!==cols())drops=Array(cols()).fill(1);
    x.fillStyle='rgba(7,7,15,.06)';x.fillRect(0,0,c.width,c.height);
    x.fillStyle='#39ff14';x.font='13px monospace';
    drops.forEach((y,i)=>{
      x.fillText(ch[Math.floor(Math.random()*ch.length)],i*18,y*18);
      if(y*18>c.height&&Math.random()>.975)drops[i]=0;
      drops[i]++;
    });
  },55);
})();

/* ═══════════════════════════════════════
   BOOT SEQUENCE
═══════════════════════════════════════ */
const BOOT=[
  {t:'YASH.OS v2.0 — AI-Augmented Portfolio Runtime',c:'hdr'},
  {t:'━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',c:'dim'},
  {t:'[  OK  ] Initializing kernel...',c:'ok'},
  {t:'[  OK  ] Loading identity: yash_virulkar.conf',c:'ok'},
  {t:'[  OK  ] Mounting /dev/brain  ←  IITM 2028 + Scaler SST 2029',c:'ok'},
  {t:'[  OK  ] Importing skillset: { Go, Python, Rust, Bash, JS, ... }',c:'ok'},
  {t:'[  OK  ] AI subsystem online — multi-agent runtime ready',c:'ok'},
  {t:'[  OK  ] Spawning daemons: omniBox · Orkflow · VISC-ASSistant',c:'ok'},
  {t:'[  OK  ] OSC core-member daemon: active',c:'ok'},
  {t:'[  OK  ] REINFORCE AI/ML club: linked',c:'ok'},
  {t:'[ WARN ] Arch Linux detected — system may hold strong opinions',c:'warn'},
  {t:'[  OK  ] Neovim muscle memory: loaded',c:'ok'},
  {t:'━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',c:'dim'},
  {t:'Boot complete.  Type  help  to explore.',c:'hdr'},
];

async function runBoot(){
  const el=document.getElementById('boot-inner');
  for(const l of BOOT){
    await sleep(160);
    const d=document.createElement('div');
    d.className=l.c; d.textContent=l.t;
    el.appendChild(d);
  }
  await sleep(700);
  const b=document.getElementById('boot');
  b.style.transition='opacity .7s';b.style.opacity='0';
  await sleep(700);
  b.style.display='none';
  const a=document.getElementById('app');
  a.style.display='flex';
  initTerminal();
}

/* ═══════════════════════════════════════
   CORE HELPERS
═══════════════════════════════════════ */
const out=document.getElementById('out');
const inp=document.getElementById('inp');

function sleep(ms){return new Promise(r=>setTimeout(r,ms))}

function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}

function pr(html=''){
  const d=document.createElement('div');
  d.className='line';
  if(typeof html==='string') d.innerHTML=html; else d.appendChild(html);
  out.appendChild(d);
  scrollTo(0,document.body.scrollHeight);
  return d;
}
function pt(t,cls=''){
  const d=document.createElement('div');
  d.className='line '+cls;d.textContent=t;
  out.appendChild(d);scrollTo(0,document.body.scrollHeight);return d;
}
function bl(){pr('&nbsp;')}

async function stream(text,cls='',speed=10){
  const d=document.createElement('div');d.className='line '+cls;out.appendChild(d);
  for(let i=0;i<text.length;i++){
    d.textContent+=text[i];
    if(i%4===0)await sleep(speed);
    scrollTo(0,document.body.scrollHeight);
  }
}

/* ═══════════════════════════════════════
   COMMANDS
═══════════════════════════════════════ */
function cmdHelp(){
  bl();
  pr(`<span class="c b">╔═══════════════════════════════════════════════╗</span>`);
  pr(`<span class="c b">║          YASH.OS  —  Command Reference        ║</span>`);
  pr(`<span class="c b">╚═══════════════════════════════════════════════╝</span>`);
  bl();
  const rows=[
    ['help',          'Show this menu'],
    ['whoami',        'Quick identity snapshot'],
    ['about',         'Background & story'],
    ['skills',        'Technical skill tree'],
    ['projects',      'All projects overview'],
    ['project <name>','Deep-dive a project'],
    ['education',     'Academic background'],
    ['experience',    'OSS & club activity'],
    ['contact',       'Get in touch'],
    ['social',        'Social links'],
    ['neofetch',      'Sysinfo (yash edition)'],
    ['achievements',  'GitHub badges'],
    ['ls [projects]', 'List filesystem entries'],
    ['cat <file>',    'Read a file (about.txt etc.)'],
    ['resume',        'View/request resume'],
    ['banner',        'Show ASCII banner'],
    ['sudo hire-me',  'Make the right call 😉'],
    ['matrix',        'You know why'],
    ['hack',          'Initiate hack sequence'],
    ['github',        'Open GitHub profile'],
    ['linkedin',      'Open LinkedIn'],
    ['clear',         'Clear terminal'],
  ];
  for(const [c,d] of rows)
    pr(`  <span class="y">${c.padEnd(20)}</span><span class="d">—</span> <span class="w">${d}</span>`);
  bl();
  pr(`<span class="d">  ↑↓ history  ·  Tab autocomplete  ·  Ctrl+L clear</span>`);
  bl();
}

function cmdWhoami(){
  bl();
  pr(`  <span class="c b glow-c">Yash Virulkar</span>`);
  bl();
  pr(`  <span class="d">┌─</span> <span class="p">Role    </span> <span class="w">Student Dev · AI Systems Builder · OSS Contributor</span>`);
  pr(`  <span class="d">├─</span> <span class="p">Location</span> <span class="w">Bangalore, India</span>`);
  pr(`  <span class="d">├─</span> <span class="p">Stack   </span> <span class="w">Go · Python · Rust · Bash · JavaScript</span>`);
  pr(`  <span class="d">├─</span> <span class="p">Focus   </span> <span class="w">AI Agents · Automation · System Config · OSS</span>`);
  pr(`  <span class="d">├─</span> <span class="p">OS      </span> <span class="w">Arch Linux (btw)</span>`);
  pr(`  <span class="d">└─</span> <span class="p">Status  </span> <span class="g">● Open to internships & collaborations</span>`);
  bl();
}

function cmdAbout(){
  bl();
  pr(`<span class="c">━━━ ABOUT ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`);
  bl();
  pr(`  <span class="w">Hey — I'm Yash. I build intelligent systems and love everything</span>`);
  pr(`  <span class="w">at the intersection of AI, open-source infrastructure, and</span>`);
  pr(`  <span class="w">elegant automation.</span>`);
  bl();
  pr(`  <span class="w">Currently on a dual-degree track:</span>`);
  pr(`  <span class="c">  ▸</span> <span class="w">B.Sc. Data Science @ IIT Madras</span>              <span class="d">(2024–2028)</span>`);
  pr(`  <span class="c">  ▸</span> <span class="w">B.Tech Computer Science @ Scaler (SST)</span>       <span class="d">(2025–2029)</span>`);
  bl();
  pr(`  <span class="w">My projects range from YAML-driven multi-agent orchestration</span>`);
  pr(`  <span class="w">engines (Orkflow) to offline voice automation daemons that run</span>`);
  pr(`  <span class="w">on Arch Linux without touching your battery (VISC-ASSistant).</span>`);
  bl();
  pr(`  <span class="w">Beyond personal projects I contribute to open source — OpenWISP,</span>`);
  pr(`  <span class="w">Karmada — and serve as a core member of SST's Open Source Club</span>`);
  pr(`  <span class="w">and the REINFORCE AI/ML club.</span>`);
  bl();
  pr(`  <span class="y">Passions  </span><span class="w">Automation · AI Agents · System Config · OSS</span>`);
  pr(`  <span class="y">Interests </span><span class="w">Rust · Nix · Neovim · Distributed Systems</span>`);
  pr(`  <span class="y">Contact   </span><a href="mailto:Virulkaryashed@gmail.com">Virulkaryashed@gmail.com</a>`);
  bl();
  pr(`<span class="c">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`);
  bl();
}

function cmdSkills(){
  bl();
  pr(`<span class="c">━━━ SKILLS ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`);
  bl();
  const cats=[
    {name:'Languages',icon:'⟨/⟩',items:[
      ['Python',90],['Go',82],['Bash',85],['JavaScript',78],['Rust',62],['Java',65],
    ]},
    {name:'AI / ML',icon:'⬡',items:[
      ['LLM Integration',88],['Multi-Agent',85],['PyTorch',70],['LangChain',68],
    ]},
    {name:'Infrastructure',icon:'⚙',items:[
      ['Git / GitHub',92],['Docker',80],['Kubernetes',72],['Nix / NixOS',66],
    ]},
    {name:'Web & Backend',icon:'◈',items:[
      ['React',72],['Django',75],['HTML/CSS',80],['Spring Boot',60],
    ]},
  ];
  for(const cat of cats){
    pr(`  <span class="y">${cat.icon} ${cat.name}</span>`);
    for(const [name,pct] of cat.items){
      const f=Math.round(pct/5),e=20-f;
      pr(`    <span class="sn">${name}</span>  <span class="p">${'█'.repeat(f)}<span class="d">${'░'.repeat(e)}</span></span>  <span class="c">${pct}%</span>`);
    }
    bl();
  }
  pr(`<span class="c">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`);
  bl();
}

const PROJ={
  orkflow:{
    name:'Orkflow',lang:'Go',stars:1,
    url:'https://github.com/Viscous106/Orkflow',
    tags:['AI','Multi-Agent','Go','YAML','Orchestration'],
    tagline:'YAML-driven orchestration engine for multi-agent AI systems',
    desc:[
      'Define agents, wire their collaboration patterns, and run complex',
      'multi-agent workflows — all in YAML, zero orchestration code required.',
      'Orkflow handles agent communication, task decomposition, and result',
      'aggregation declaratively.',
    ],
    insight:'Built a production-grade Go orchestration engine with zero boilerplate',
  },
  omnibox:{
    name:'omniBox',lang:'Python',stars:1,
    url:'https://github.com/Viscous106/omniBox',
    tags:['AI','Agents','Python','LLM','Automation'],
    tagline:'Assign any goal to an AI — it decomposes, delegates, and delivers',
    desc:[
      'omniBox takes a plain-text goal, decomposes it into sub-tasks,',
      'spins up specialized agents per sub-task, uses your local tools,',
      'and delivers results. No workflows. No config. Just delegate.',
    ],
    insight:'Zero-config autonomous task delegation with dynamic agent spawning',
  },
  visc:{
    name:'VISC-ASSistant',lang:'Python',stars:0,
    url:'https://github.com/Viscous106/VISC-ASSistant',
    tags:['Voice AI','Arch Linux','Python','Wake-Word','Offline'],
    tagline:'Ultra-low-power offline voice automation daemon for Arch Linux',
    desc:[
      'Listens for a custom wake phrase using a battery-aware wake-word',
      'engine, instantly launching configured desktop apps hands-free.',
      'Fully offline — no cloud, no latency, no battery drain.',
    ],
    insight:'Optimized offline voice automation — runs all day without killing battery',
  },
  storage:{
    name:'intelligent_storage',lang:'Python',stars:0,
    url:'https://github.com/Viscous106/intelligent_storage',
    tags:['AI','Hackathon','Python','Storage','OSC'],
    tagline:'AI-powered storage system — OSC Hackathon (Team ARCH-NEMESIS)',
    desc:[
      'Built under 24-hour hackathon pressure with Team ARCH-NEMESIS at',
      "SST's Open Source Club Hackathon. An AI-powered storage management",
      'system that intelligently organizes and retrieves data.',
    ],
    insight:'Shipped a full AI product under 24-hour hackathon pressure',
  },
  shopsense:{
    name:'ShopSense Env',lang:'Python',stars:0,
    url:'https://github.com/Viscous106/shopsense-env',
    tags:['PyTorch','RL','AI','Hackathon','Meta'],
    tagline:'Customer purchase prediction — Meta PyTorch Hackathon',
    desc:[
      'Custom OpenEnv environment for the Meta PyTorch Hackathon.',
      'An RL agent learns individual buying patterns from transaction',
      'history to predict future customer purchases.',
    ],
    insight:"Custom RL environment built for Meta's PyTorch Hackathon",
  },
  githubstats:{
    name:'githubStats',lang:'JavaScript',stars:0,
    url:'https://github.com/Viscous106/githubStats',
    tags:['JavaScript','GitHub API','Visualization','Web'],
    tagline:'Clean GitHub user statistics & analytics visualizer',
    desc:[
      'Fetches GitHub user data via the API and renders contribution',
      'graphs, language breakdowns, and repository analytics in a',
      'clean, readable interface.',
    ],
    insight:'API-driven GitHub analytics with custom visualization layer',
  },
  nix:{
    name:'Nix-Config',lang:'Nix / Shell',stars:1,
    url:'https://github.com/Viscous106/Nix-Config',
    tags:['Nix','NixOS','System Config','Dotfiles','Reproducible'],
    tagline:'Fully declarative, reproducible system config via Nix flakes',
    desc:[
      'Personal NixOS system configuration managed with Nix flakes and',
      'home-manager. Declarative, version-controlled, reproducible —',
      'one command to rebuild the entire development environment.',
    ],
    insight:'Entire dev environment reproducible from a single flake.nix',
  },
};

function cmdProjects(){
  bl();
  pr(`<span class="c">━━━ PROJECTS ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`);
  bl();
  for(const[k,p] of Object.entries(PROJ)){
    const stars=p.stars?`<span class="y">★${p.stars}</span> `:'';
    pr(`  <span class="c b">▸ ${p.name}</span>  <span class="p">[${p.lang}]</span>  ${stars}`);
    pr(`    <span class="w">${p.tagline}</span>`);
    pr(`    <span class="d">${p.tags.join(' · ')}</span>`);
    bl();
  }
  pr(`  <span class="d">→ </span><span class="y">project &lt;name&gt;</span><span class="d"> for details. Keys: ${Object.keys(PROJ).join(', ')}</span>`);
  pr(`<span class="c">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`);
  bl();
}

function cmdProject(args){
  if(!args||!args[0]){
    pr(`<span class="r">  Usage: project &lt;name&gt;</span>`);
    pr(`  <span class="d">Keys: ${Object.keys(PROJ).join(', ')}</span>`);
    return;
  }
  const p=PROJ[args[0].toLowerCase()];
  if(!p){
    pr(`<span class="r">  Not found: "${esc(args[0])}"</span>`);
    pr(`  <span class="d">Keys: ${Object.keys(PROJ).join(', ')}</span>`);
    return;
  }
  bl();
  pr(`<span class="c">┌────────────────────────────────────────────────────────┐</span>`);
  pr(`<span class="c">│</span>  <span class="c b">${p.name}</span>  <span class="p">[${p.lang}]</span>  ${p.stars?`<span class="y">★${p.stars}</span>`:''}`);
  pr(`<span class="c">└────────────────────────────────────────────────────────┘</span>`);
  bl();
  pr(`  <span class="y">About</span>`);
  p.desc.forEach(l=>pr(`    <span class="w">${l}</span>`));
  bl();
  pr(`  <span class="y">Tags</span>       <span class="d">${p.tags.join(' · ')}</span>`);
  bl();
  pr(`  <span class="y">Key Insight</span>`);
  pr(`    <span class="g">"${p.insight}"</span>`);
  bl();
  pr(`  <span class="y">Repository</span> <a href="${p.url}" target="_blank">${p.url}</a>`);
  bl();
}

function cmdEducation(){
  bl();
  pr(`<span class="c">━━━ EDUCATION ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`);
  bl();
  pr(`  <span class="y b">▸ IIT Madras</span>                                  <span class="d">2024 – 2028</span>`);
  pr(`    <span class="w">B.Sc. Data Science & Applications</span>`);
  pr(`    <span class="d">One of India's premier institutions · online degree programme</span>`);
  pr(`    <span class="d">Focus: Statistics · ML · Data Engineering · Algorithms</span>`);
  bl();
  pr(`  <span class="y b">▸ Scaler School of Technology  (SST)</span>          <span class="d">2025 – 2029</span>`);
  pr(`    <span class="w">B.Tech Computer Science</span>`);
  pr(`    <span class="d">Bangalore, India · industry-integrated CS programme</span>`);
  pr(`    <span class="d">Focus: Systems · AI/ML · Distributed Systems · Full Stack</span>`);
  bl();
  pr(`  <span class="p">  ⬡ Dual-degree track: Data Science ∩ Computer Science</span>`);
  pr(`<span class="c">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`);
  bl();
}

function cmdExperience(){
  bl();
  pr(`<span class="c">━━━ EXPERIENCE & ACTIVITIES ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`);
  bl();
  pr(`  <span class="y b">▸ Core Member — Open Source Club (OSC)</span>        <span class="d">2025 – Present</span>`);
  pr(`    <span class="w">Scaler School of Technology, Bangalore</span>`);
  pr(`    <span class="d">· Organise hackathons, workshops, and OSS contribution drives</span>`);
  pr(`    <span class="d">· Led Team ARCH-NEMESIS at OSC Hackathon (built intelligent_storage)</span>`);
  pr(`    <span class="d">· Mentor peers on Git, GitHub workflows, and open-source contribution</span>`);
  bl();
  pr(`  <span class="y b">▸ Member — REINFORCE AI/ML Club</span>               <span class="d">2025 – Present</span>`);
  pr(`    <span class="w">Scaler School of Technology, Bangalore</span>`);
  pr(`    <span class="d">· Paper reading groups and model experiments</span>`);
  pr(`    <span class="d">· Contributed to club's public ML resource repository</span>`);
  bl();
  pr(`  <span class="y b">▸ Open Source Contributions</span>`);
  pr(`    <span class="d">· OpenWISP — network config management (Python / Django)</span>`);
  pr(`    <span class="d">· Karmada — multi-cloud Kubernetes orchestration (Go)</span>`);
  pr(`    <span class="d">· 28 public repos · GitHub: Pull Shark ×2 · YOLO · Quickdraw</span>`);
  bl();
  pr(`  <span class="y b">▸ Hackathons</span>`);
  pr(`    <span class="d">· Meta PyTorch Hackathon — ShopSense RL environment</span>`);
  pr(`    <span class="d">· OSC Hackathon @ SST — intelligent_storage (Team ARCH-NEMESIS)</span>`);
  pr(`<span class="c">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`);
  bl();
}

function cmdContact(){
  bl();
  pr(`<span class="c">━━━ CONTACT ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`);
  bl();
  pr(`  <span class="y">✉  Email</span>`);
  pr(`     <a href="mailto:Virulkaryashed@gmail.com">Virulkaryashed@gmail.com</a>`);
  pr(`     <a href="mailto:yash.25bcs10613@sst.scaler.com">yash.25bcs10613@sst.scaler.com</a>`);
  bl();
  pr(`  <span class="y">⬡  Profiles</span>`);
  pr(`     <span class="d">GitHub   →</span>  <a href="https://github.com/Viscous106" target="_blank">github.com/Viscous106</a>`);
  pr(`     <span class="d">LinkedIn →</span>  <a href="https://linkedin.com/in/yash-virulkar-338418329" target="_blank">linkedin.com/in/yash-virulkar-338418329</a>`);
  pr(`     <span class="d">Twitter  →</span>  <a href="https://x.com/yash_virulkar_" target="_blank">x.com/yash_virulkar_</a>`);
  bl();
  pr(`  <span class="g">● Open to:</span>  <span class="w">Internships · Collaborations · OSS Projects</span>`);
  pr(`<span class="c">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`);
  bl();
}

function cmdSocial(){
  bl();
  pr(`  <span class="c">GitHub   </span>  <a href="https://github.com/Viscous106" target="_blank">github.com/Viscous106</a>`);
  pr(`  <span class="c">LinkedIn </span>  <a href="https://linkedin.com/in/yash-virulkar-338418329" target="_blank">linkedin.com/in/yash-virulkar-338418329</a>`);
  pr(`  <span class="c">Twitter  </span>  <a href="https://x.com/yash_virulkar_" target="_blank">x.com/yash_virulkar_</a>`);
  pr(`  <span class="c">Instagram</span>  <a href="https://instagram.com/yash_virulkar_" target="_blank">instagram.com/yash_virulkar_</a>`);
  bl();
}

function cmdNeofetch(){
  bl();
  pr(`<span class="ascii">       ██╗   ██╗ █████╗ ███████╗██╗  ██╗
       ╚██╗ ██╔╝██╔══██╗██╔════╝██║  ██║
        ╚████╔╝ ███████║███████╗███████║
         ╚██╔╝  ██╔══██║╚════██║██╔══██║
          ██║   ██║  ██║███████║██║  ██║
          ╚═╝   ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝</span>`);
  bl();
  pr(`  <span class="p b">yash@ai-portfolio</span>`);
  pr(`  <span class="d">─────────────────</span>`);
  pr(`  <span class="y">OS       </span> <span class="w">Arch Linux x86_64 (btw)</span>`);
  pr(`  <span class="y">Host     </span> <span class="w">Yash Virulkar, v2.0</span>`);
  pr(`  <span class="y">Kernel   </span> <span class="w">AI-Augmented Portfolio Runtime</span>`);
  pr(`  <span class="y">Shell    </span> <span class="w">zsh + starship prompt</span>`);
  pr(`  <span class="y">Editor   </span> <span class="w">Neovim (obviously)</span>`);
  pr(`  <span class="y">Location </span> <span class="w">Bangalore, India 🇮🇳</span>`);
  pr(`  <span class="y">Uptime   </span> <span class="w">${getAge()} years (and counting)</span>`);
  pr(`  <span class="y">Memory   </span> <span class="w">IIT Madras + Scaler SST</span>`);
  pr(`  <span class="y">Packages </span> <span class="w">Go · Python · Rust · JS · Docker · K8s · Nix</span>`);
  pr(`  <span class="y">Status   </span> <span class="g">● Open to opportunities</span>`);
  bl();
  pr(`  <span style="color:#ff5f57">███</span><span style="color:#febc2e">███</span><span style="color:#28c840">███</span><span style="color:#00d4ff">███</span><span style="color:#a78bfa">███</span><span style="color:#f472b6">███</span><span style="color:#fbbf24">███</span><span style="color:#e2e8f0">███</span>`);
  bl();
}
function getAge(){return Math.floor((Date.now()-new Date('2006-01-01'))/(365.25*864e5))}

function cmdLs(args){
  bl();
  if(args&&args[0]==='projects'){
    for(const[k,p] of Object.entries(PROJ))
      pr(`  <span class="c">drwxr-xr-x</span>  <span class="y">${k.padEnd(20)}</span> <span class="d">${p.lang} · ${p.tagline.slice(0,42)}</span>`);
  } else {
    const files=['about.txt','skills.txt','projects/','education.txt','experience.txt','contact.txt','resume.pdf'];
    for(const f of files) pr(`  <span class="c">-rw-r--r--</span>  <span class="y">${f}</span>`);
  }
  bl();
}

function cmdCat(args){
  if(!args||!args[0]){pr(`<span class="r">  Usage: cat &lt;file&gt;</span>`);return}
  const f=args[0].toLowerCase().replace(/\.(txt|pdf)$/,'');
  const m={about:cmdAbout,skills:cmdSkills,education:cmdEducation,
           experience:cmdExperience,contact:cmdContact,resume:cmdResume,projects:cmdProjects};
  if(m[f]) m[f]();
  else pr(`<span class="r">  cat: ${esc(args[0])}: No such file or directory</span>`);
}

function cmdResume(){
  bl();
  pr(`  <span class="c">Resume available via GitHub and LinkedIn.</span>`);
  bl();
  pr(`  <span class="d">→</span>  <a href="https://github.com/Viscous106" target="_blank">github.com/Viscous106</a>`);
  pr(`  <span class="d">→</span>  <a href="https://linkedin.com/in/yash-virulkar-338418329" target="_blank">linkedin.com/in/yash-virulkar-338418329</a>`);
  pr(`  <span class="d">→</span>  <a href="mailto:Virulkaryashed@gmail.com">Virulkaryashed@gmail.com</a>  <span class="d">(request directly)</span>`);
  bl();
}

function cmdAchievements(){
  bl();
  pr(`<span class="c">━━━ GITHUB ACHIEVEMENTS ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`);
  bl();
  pr(`  <span class="y">🦈 Pull Shark ×2 </span> <span class="w">Opened PRs that got merged in multiple OSS projects</span>`);
  pr(`  <span class="y">🎯 YOLO          </span> <span class="w">Merged a PR without a review (bold)</span>`);
  pr(`  <span class="y">⚡ Quickdraw      </span> <span class="w">Closed an issue within minutes of opening</span>`);
  bl();
  pr(`  <span class="d">28 public repos · 17 followers · 11 following</span>`);
  pr(`<span class="c">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>`);
  bl();
}

function cmdBanner(){
  bl();
  pr(`<span class="ascii glow-c">
  ██╗   ██╗ █████╗ ███████╗██╗  ██╗
  ╚██╗ ██╔╝██╔══██╗██╔════╝██║  ██║
   ╚████╔╝ ███████║███████╗███████║
    ╚██╔╝  ██╔══██║╚════██║██╔══██║
     ██║   ██║  ██║███████║██║  ██║
     ╚═╝   ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝</span>`);
  pr(`           <span class="p">AI Systems · OSS · Automation · Arch Linux</span>`);
  bl();
}

function cmdClear(){out.innerHTML=''}

function cmdSudo(args){
  if(args&&args.join('-').toLowerCase()==='hire-me'){
    bl();
    pr(`  <span class="g">[sudo] Authenticating: hire-me...</span>`);
    pr(`  <span class="d">Password: ••••••••••</span>`);
    pr(`  <span class="g">✓ Authentication successful</span>`);
    bl();
    pr(`  <span class="c">╔══════════════════════════════════════════════╗</span>`);
    pr(`  <span class="c">║</span>  <span class="y b">  EXECUTING: hire-me.sh</span>                   <span class="c">║</span>`);
    pr(`  <span class="c">╠══════════════════════════════════════════════╣</span>`);
    pr(`  <span class="c">║</span>  <span class="g">✓</span>  <span class="w">Ships production code</span>                  <span class="c">║</span>`);
    pr(`  <span class="c">║</span>  <span class="g">✓</span>  <span class="w">Builds real AI systems (not toy demos)</span>  <span class="c">║</span>`);
    pr(`  <span class="c">║</span>  <span class="g">✓</span>  <span class="w">OSS contributor — Pull Shark ×2</span>        <span class="c">║</span>`);
    pr(`  <span class="c">║</span>  <span class="g">✓</span>  <span class="w">Dual degree: IITM + Scaler SST</span>        <span class="c">║</span>`);
    pr(`  <span class="c">║</span>  <span class="g">✓</span>  <span class="w">Arch Linux + Neovim (non-negotiable)</span>  <span class="c">║</span>`);
    pr(`  <span class="c">║</span>  <span class="g">✓</span>  <span class="w">Fast learner, async-first, ships fast</span>  <span class="c">║</span>`);
    pr(`  <span class="c">╠══════════════════════════════════════════════╣</span>`);
    pr(`  <span class="c">║</span>  <span class="pk b">  Virulkaryashed@gmail.com</span>               <span class="c">║</span>`);
    pr(`  <span class="c">╚══════════════════════════════════════════════╝</span>`);
    bl();
  } else {
    pr(`  <span class="r">sudo: ${esc((args||[]).join(' '))}: command not found</span>`);
    pr(`  <span class="d">  Hint: try </span><span class="y">sudo hire-me</span>`);
  }
}

async function cmdMatrix(){
  bl();
  await stream('  Initiating matrix protocol...','g',25);
  const ch='01アイウエオカキクケコ';
  for(let i=0;i<6;i++){
    let row='  ';
    for(let j=0;j<62;j++) row+=ch[Math.floor(Math.random()*ch.length)];
    pr(`<span class="g" style="opacity:${.25+i*.13}">${row}</span>`);
    await sleep(90);
  }
  bl();
  pr(`  <span class="c">There is no spoon.</span>`);
  bl();
}

async function cmdHack(){
  bl();
  await stream('  [AI] Initiating hack sequence...','g',18);
  await sleep(250);
  const steps=[
    'Scanning network topology...',
    'Bypassing firewall with 256-bit quantum entanglement...',
    'Injecting polymorphic shellcode...',
    'Escalating privileges to root...',
    'Accessing mainframe...',
    'Downloading entire internet...',
  ];
  for(const s of steps){
    await stream(`  > ${s}`,'d',12);
    await sleep(180);
  }
  await sleep(400);
  pr(`  <span class="r b">[ ACCESS DENIED ]</span>`);
  await sleep(150);
  pr(`  <span class="d">  (I only build ethical AI — try </span><span class="y">projects</span><span class="d"> instead)</span>`);
  bl();
}

function cmdOpen(args){
  const map={github:'https://github.com/Viscous106',linkedin:'https://linkedin.com/in/yash-virulkar-338418329',twitter:'https://x.com/yash_virulkar_'};
  const k=(args&&args[0]||'').toLowerCase();
  if(map[k]){window.open(map[k],'_blank');pr(`  <span class="g">✓ Opening ${k}...</span>`);}
  else{pr(`<span class="r">  Usage: open &lt;github|linkedin|twitter&gt;</span>`);}
}

/* ═══════════════════════════════════════
   COMMAND ROUTER
═══════════════════════════════════════ */
const CMDS={
  help:cmdHelp, whoami:cmdWhoami, about:cmdAbout, skills:cmdSkills,
  projects:cmdProjects, project:cmdProject, education:cmdEducation,
  experience:cmdExperience, contact:cmdContact, social:cmdSocial,
  neofetch:cmdNeofetch, ls:cmdLs, cat:cmdCat, resume:cmdResume,
  achievements:cmdAchievements, banner:cmdBanner, clear:cmdClear, cls:cmdClear,
  sudo:cmdSudo, matrix:cmdMatrix, hack:cmdHack, open:cmdOpen,
  github:()=>cmdOpen(['github']), linkedin:()=>cmdOpen(['linkedin']),
};

const ALL_CMDS=Object.keys(CMDS);
let hist=[],hIdx=-1;

function runCmd(raw){
  const t=raw.trim();
  if(!t)return;
  hist.unshift(t); hIdx=-1;
  pr(`<span class="p">visitor<span class="d">@</span>yash<span class="d">:</span><span class="c">~</span><span class="c"> ❯ </span></span><span class="w">${esc(t)}</span>`);
  const parts=t.split(/\s+/),cmd=parts[0].toLowerCase(),args=parts.slice(1);
  if(CMDS[cmd]) CMDS[cmd](args);
  else{
    pr(`  <span class="r">command not found: ${esc(cmd)}</span>`);
    pr(`  <span class="d">Type </span><span class="y">help</span><span class="d"> to see available commands</span>`);
    bl();
  }
}

/* ═══════════════════════════════════════
   INPUT
═══════════════════════════════════════ */
inp.addEventListener('keydown',e=>{
  if(e.key==='Enter'){const v=inp.value;inp.value='';runCmd(v);}
  else if(e.key==='ArrowUp'){e.preventDefault();if(hIdx<hist.length-1){hIdx++;inp.value=hist[hIdx];}}
  else if(e.key==='ArrowDown'){e.preventDefault();if(hIdx>0){hIdx--;inp.value=hist[hIdx];}else{hIdx=-1;inp.value='';}}
  else if(e.key==='Tab'){
    e.preventDefault();
    const p=inp.value.toLowerCase();
    const m=ALL_CMDS.filter(c=>c.startsWith(p));
    if(m.length===1) inp.value=m[0];
    else if(m.length>1) pr(`  <span class="d">${m.join('   ')}</span>`);
  } else if(e.key==='l'&&e.ctrlKey){e.preventDefault();cmdClear();}
});

document.addEventListener('click',()=>inp.focus());

/* ═══════════════════════════════════════
   INIT
═══════════════════════════════════════ */
async function initTerminal(){
  cmdBanner();
  await stream('  AI Terminal Portfolio  —  Yash Virulkar','c b',12);
  bl();
  pr(`  <span class="d">Interactive terminal portfolio. Type </span><span class="y">help</span><span class="d"> for all commands.</span>`);
  pr(`  <span class="d">Quick nav: </span><span class="y">whoami</span><span class="d"> · </span><span class="y">projects</span><span class="d"> · </span><span class="y">skills</span><span class="d"> · </span><span class="y">contact</span><span class="d"> · </span><span class="y">neofetch</span>`);
  bl();
  inp.focus();
}

runBoot();
