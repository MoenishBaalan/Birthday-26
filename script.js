
function goTo(id){
  document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  const btn=document.getElementById('runaway');
  id==='rage'?btn.classList.remove('hidden-btn'):btn.classList.add('hidden-btn');
}

let clickedNo=false;
let rageStart=0;
let taps=0;
let rageStarted=false;
let rageMemeShown=false;

/* YES */
function handleYes(){
  if(!clickedNo){
    document.getElementById('msg').innerText="Not this time 😈";
    const m=document.getElementById("yesMeme");
    const n=document.getElementById("noMeme");
    n.classList.remove("show-inline");
    m.classList.add("show-inline");
    return;
  }
  taps=0; rageStarted=false; rageMemeShown=false;
  goTo('rage'); rageStart=Date.now();
}

/* NO */
function handleNo(){
  if(clickedNo) return;
  clickedNo=true;
  document.getElementById('msg').innerText=
    "ohhhh unaku no alutura idea lam iruka note panikuren.";
  const m=document.getElementById("noMeme");
  const y=document.getElementById("yesMeme");
  y.classList.remove("show-inline");
  m.classList.add("show-inline");
  document.getElementById('errorPopup').classList.add('show');
}
function closeError(){
  document.getElementById('errorPopup').classList.remove('show');
}

/* RAGE */
const btn=document.getElementById('runaway');
const rageMsg=document.getElementById('rageMsg');

const insults=[
  "Skill issue 😌","Kastama iruka ?","Ena kanda avathu 😭",
  "Avlo thana ?","Cha ivlo slow ah ?","Mudinjidum nu nenachiya . Huh?", "Avlo easy ah open panlam nu nenacha nan eduvum pana mudiyathu 👀"
];

function dodgeButton(){
  taps++;
  if(!rageStarted){rageStarted=true;return;}

  if(taps===2 && !rageMemeShown){
    rageMemeShown=true;
    const m=document.getElementById("rageMeme1");
    m.style.opacity="1";
  }

  const bw=btn.offsetWidth, bh=btn.offsetHeight;
  btn.style.transform="none";
  btn.style.left=Math.random()*(window.innerWidth-bw-10)+"px";
  btn.style.top=Math.random()*(window.innerHeight-bh-10)+"px";
  rageMsg.innerText=insults[taps%insults.length];

  if(Date.now()-rageStart>30000){
    btn.style.left="50%";
    btn.style.top="70%";
    btn.style.transform="translateX(-50%)";
    btn.onclick=startLoading;
    rageMsg.innerText="Periya alu than po 😌";
  }
}

btn.addEventListener("mouseover",dodgeButton);
btn.addEventListener("touchstart",dodgeButton);

/* LOADING */
function startLoading(){
  goTo('loading');

  const bar=document.getElementById('progress');
  const txt=document.getElementById('loadingText');
  const sub=document.getElementById('loadingSub');
  const steps=[5,15,20,25,22,35,45,42,60,58,75,73,90,12,82,28,99,0,99,100];
  const msgs=[
    "Porumai Kakavum…","Velai nadanthu kondu irukirathu…",
    "Achi achi irunga…","Innum time agum 😈"
  ];

  let i=0;
  const iv=setInterval(()=>{
    bar.style.width=steps[i]+"%";
    txt.innerText=msgs[i%msgs.length];
    sub.innerText="Refresh pana konuduven.";
    i++;
    if(i>=steps.length){
      clearInterval(iv);
      revealFinal();
    }
  },900);
}

function revealFinal(){
  goTo('final');
  setTimeout(()=>document.getElementById('finalGift').classList.add('show'),600);
}

