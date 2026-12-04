const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const pick=a=>a[Math.floor(Math.random()*a.length)];
let S=null; let animToken=0;
function newState(){return {gender:'',origin:'',stats:{intel:0,looks:0,luck:0,body:0},trait:'',age:12,aff:{},flags:{},route:'',ended:false,isEmperor:false,isEunuch:false,isBrothel:false,forcedEnd:null};}
function aff(name,d){S.aff[name]=clamp((S.aff[name]||0)+d,0,100);}
function affLevel(v){if(v>=80)return '定情';if(v>=55)return '倾心';if(v>=30)return '心生好感';if(v>=10)return '初识';return '陌生';}
const TRAITS=['眉目清朗','命里带煞','天生读书种子','一身牛力气','嘴甜心细','冷面热心','福星高照','心思深沉','薄命之相','过目不忘','贵人扶助','孤星入命'];
function drawFate(){S.gender=Math.random()<0.5?'男':'女';S.origin=pick(['农家布衣','官宦士族','皇室宗室']);S.stats.intel=rnd(1,10);S.stats.looks=rnd(1,10);S.stats.luck=Math.random()<0.15?rnd(1,3):rnd(2,10);S.stats.body=rnd(1,10);S.trait=pick(TRAITS);if(S.stats.luck>=9)S.trait='福星高照';if(S.stats.luck<=3)S.trait='命里带煞';}
const routeOf=()=>S.origin==='农家布衣'?'nong':(S.origin==='官宦士族'?'guan':'wang');
const isMale=()=>S.gender==='男';

function playTubeAnim(cb){
  const my=++animToken;const wrap=document.getElementById('tubeWrap');const tube=document.getElementById('tube');const fly=document.getElementById('flyStick');
  if(!wrap||!tube){cb();return;}tube.classList.remove('flying');tube.classList.add('shaking');
  setTimeout(()=>{if(my!==animToken)return;tube.classList.remove('shaking');if(fly){fly.classList.remove('flying');void fly.offsetWidth;fly.classList.add('flying');}
    for(let i=0;i<10;i++){const s=document.createElement('div');s.className='tube-spark';const ang=Math.random()*Math.PI*2;const dist=28+Math.random()*42;s.style.setProperty('--dx',(Math.cos(ang)*dist).toFixed(1)+'px');s.style.setProperty('--dy',(Math.sin(ang)*dist).toFixed(1)+'px');s.style.left='50%';s.style.top='46px';wrap.appendChild(s);setTimeout(()=>s.classList.add('spark'),10);setTimeout(()=>s.remove(),900);}wrap.classList.add('glow');},900);
  setTimeout(()=>{if(my!==animToken)return;cb();},1500);
}

const scenes={};

function updatePanel(){
  const p=document.getElementById('panel');if(!S||!S.gender){p.innerHTML='<span class="dim">尚未落签</span>';return;}
  const st=S.stats;const affHtml=Object.entries(S.aff).filter(e=>e[1]>0).map(e=>`<span class="aff">${e[0]}·${affLevel(e[1])}</span>`).join('');
  let extraTags='';if(S.isEmperor)extraTags+='<span class="tag">帝王</span>';if(S.flags.femaleEmperor)extraTags+='<span class="tag">女帝</span>';if(S.isEunuch)extraTags+='<span class="tag">内侍</span>';if(S.isBrothel)extraTags+='<span class="tag">沦落风尘</span>';if(S.flags.timeTravel)extraTags+='<span class="tag">穿越</span>';if(S.flags.modern)extraTags+='<span class="tag">现代</span>';
  p.innerHTML=`<span class="tag">${S.gender}</span><span class="tag">${S.origin}</span><span class="tag">智 ${st.intel}</span><span class="tag">容 ${st.looks}</span><span class="tag">运 ${st.luck}</span><span class="tag">体 ${st.body}</span><span class="tag">${S.trait}</span>${extraTags}${affHtml?`<div class="affs">${affHtml}</div>`:''}`;
}

function goNext(o){
  if(o.act)o.act();updatePanel();const nx=typeof o.next==='function'?o.next():o.next;if(typeof nx==='string'&&nx.indexOf('r_')===0)S.route=nx;if(nx)render(nx);
}

function render(id){
  const sc=scenes[id];if(!sc){console.error('缺少场景：',id);return;}
  document.getElementById('sceneTitle').textContent=sc.title||'';const textBox=document.getElementById('sceneText');textBox.innerHTML=sc.text();
  const paragraphs=textBox.querySelectorAll('p');paragraphs.forEach((p,index)=>{p.style.animationDelay=`${index*0.2}s`;});
  const box=document.getElementById('opts');box.innerHTML='';
  sc.opts().forEach(o=>{const btn=document.createElement('button');btn.className='opt';btn.innerHTML=o.t;
    btn.onclick=()=>{if(btn.disabled)return;if(o.anim){box.querySelectorAll('.opt').forEach(b=>b.disabled=true);playTubeAnim(()=>goNext(o));}else{goNext(o);}};box.appendChild(btn);
  });
  if(id==='ritual'){const wrap=document.getElementById('tubeWrap');if(wrap){wrap.onclick=()=>{const btn=box.querySelector('.opt');if(btn&&!btn.disabled)btn.click();};}}
  window.scrollTo({top:0,behavior:'smooth'});
}

function resetGame(){animToken++;S=newState();updatePanel();render('ritual');}
