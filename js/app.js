const MAT={protan:[.567,.433,0,.558,.442,0,0,.242,.758],deutan:[.625,.375,0,.7,.3,0,0,.3,.7],tritan:[.95,.05,0,0,.433,.567,0,.475,.525]};
const $=id=>document.getElementById(id);
const scene=$('scene'),ov=$('ov'),ov2=$('ov2'),sev=$('sev'),cam=$('cam'),pic=$('pic');
let mode='normal',stream=null,facing='environment',lang='ar';
try{lang=localStorage.getItem('lang')||'ar'}catch(e){}

// أمراض لها شريط خاص بالديوبتر (D)، والباقي يبقى على النسبة المئوية
const DIO={
  astigmatism:{min:0,max:2.5,step:.5,value:1.5,fmt:v=>(v?'-':'')+v.toFixed(2)+' D',
    note:{ar:'\u2067CYL (الأسطوانة): من 0.00 إلى \u2066-2.50 D\u2069\u2069 · \u2067المحور 180° ثابت · النوع: \u2066Myopic Astigmatism\u2069 (للمحاكاة)\u2069',
          en:'CYL: 0.00 to -2.50 D · Fixed axis 180° · Myopic astigmatism (simulation only)'}},
  myopia:{min:0,max:15,step:.25,value:9,fmt:v=>(v?'-':'')+v.toFixed(2)+' D',
    note:{ar:'نطاق المحاكاة: 0 إلى \u2066-15 D\u2069',en:'Simulation range: 0 to -15 D'}},
  hyperopia:{min:0,max:10,step:.25,value:6,fmt:v=>(v?'+':'')+v.toFixed(2)+' D',
    note:{ar:'نطاق المحاكاة: 0 إلى \u2066+10 D\u2069',en:'Simulation range: 0 to +10 D'}},
  keratoconus:{min:45,max:62,step:.25,value:55,fmt:v=>v.toFixed(2)+' D',
    note:{ar:'\u2067نطاق \u2066Kmax 45–62 D\u2069 لأغراض المحاكاة، وليس مقدار وصفة النظارة.\u2069',en:'Kmax range 45–62 D, for simulation only. It is not a glasses prescription.'}}
};

function setLang(l){
  lang=l;try{localStorage.setItem('lang',l)}catch(e){}
  if(typeof UI==='undefined'||typeof EN==='undefined'||typeof AR==='undefined'){
    if($('msg'))$('msg').textContent='تعذر تحميل بيانات المحاكي (js/data.js). تحقق من وجود الملف وسلامة صياغته.';
    return;
  }
  const u=UI[l]||UI.en;
  document.documentElement.lang=u.lang;document.documentElement.dir=u.dir;
  document.querySelectorAll('[data-t]').forEach(el=>{
    if(u[el.dataset.t]!==undefined)el.innerHTML=u[el.dataset.t];
  });
  $('modes').innerHTML='';
  Object.keys(EN).forEach(k=>{
    const b=document.createElement('button');b.dataset.m=k;
    const item=(l==='ar'?AR:EN)[k]||EN[k];
    b.textContent=item?item.n:k;
    b.onclick=()=>{mode=k;apply()};$('modes').appendChild(b);
  });
  apply();
}

function apply(){
  if(typeof UI==='undefined'||typeof EN==='undefined'||typeof AR==='undefined')return;
  const dio=DIO[mode],k=dio?(dio.value-dio.min)/(dio.max-dio.min):sev.value/100,isColor=!!MAT[mode],u=UI[lang]||UI.en;
  const d=((lang==='ar'?AR:EN)[mode])||EN[mode]||EN.normal;
  $('pct').textContent=(isColor?100:sev.value)+'%';$('sevbox').classList.toggle('off',isColor);sev.disabled=isColor;
  $('sevbox').hidden=!!dio;$('diobox').hidden=!dio;
  if(dio){
    const r=$('dio'),text=dio.fmt(dio.value);
    r.min=dio.min;r.max=dio.max;r.step=dio.step;r.value=dio.value;
    r.setAttribute('aria-label',d.n);r.setAttribute('aria-valuetext',text);
    $('dio-name').textContent=d.n;$('dio-val').textContent=mode==='astigmatism'?text+' · '+Math.round(k*100)+'%':text;
    $('dio-scale').textContent=lang==='ar'?'\u20670% = طبيعي · 100% = أقصى محاكاة\u2069':'0% = Normal · 100% = Maximum simulation';
    $('dio-note').textContent=dio.note[lang]||dio.note.en;
  }
  document.querySelectorAll('#modes button').forEach(b=>b.classList.toggle('on',b.dataset.m===mode));
  let f='none',o='none',b2='none',m2='none';
  if(mode==='myopia')f=`blur(${(k*14).toFixed(1)}px)`;
  if(mode==='cataract'){
    f=`blur(${(k*4).toFixed(1)}px) sepia(${(k*.75).toFixed(2)}) contrast(${(1-k*.35).toFixed(2)}) brightness(${(1+k*.12).toFixed(2)}) saturate(${(1-k*.4).toFixed(2)})`;
    o=`rgba(255,238,170,${(k*.35).toFixed(2)})`;
  }
  if(mode==='glaucoma'){const c=75-k*62,e=c+14;o=`radial-gradient(ellipse at center, transparent ${c}%, rgba(0,0,0,.98) ${e}%)`}
  if(mode==='macular'){const r=10+k*24;o=`radial-gradient(circle at center, rgba(8,4,2,${.55+k*.45}) 0%, rgba(8,4,2,${.5+k*.5}) ${r*.6}%, transparent ${r+14}%)`}

  const fx=(v)=>v.toFixed(2),px=(v)=>v.toFixed(1)+'px';
  if(mode==='dr'){
    f=`blur(${px(k*2.5)}) contrast(${fx(1-k*.15)})`;
    const a=fx(.35+k*.55),sp=(x,y,r)=>`radial-gradient(circle at ${x}% ${y}%, rgba(40,5,5,${a}) 0 ${r*.5}%, transparent ${r}%)`;
    o=[sp(30,40,9),sp(62,30,10),sp(48,58,12),sp(72,66,9),sp(22,70,8),sp(80,42,7),sp(40,24,6)].join(',');
  }
  if(mode==='amblyopia'){
    b2=`blur(${px(k*9)}) saturate(.8)`;
    m2='linear-gradient(to right, transparent 47%, #000 53%)';
  }
  if(mode==='allergic'){
    f=`blur(${px(k*1.8)}) saturate(${fx(1+k*.25)}) brightness(${fx(1+k*.08)})`;
    o=`radial-gradient(ellipse at center, rgba(255,60,60,${fx(k*.1)}) 0%, rgba(220,30,40,${fx(k*.5)}) 100%)`;
  }
  if(mode==='foreign'){
    f=`blur(${px(k*1.2)}) brightness(${fx(1+k*.12)})`;
    o=`radial-gradient(circle at 44% 50%, rgba(30,20,10,${fx(.5+k*.5)}) 0 2.2%, transparent 3.6%), radial-gradient(circle at 44% 50%, rgba(255,255,255,${fx(k*.4)}) 0, transparent 24%)`;
    b2=`blur(${px(k*7)})`;
    m2='radial-gradient(circle at 44% 50%, #000 0 10%, transparent 30%)';
  }
  if(mode==='hzo'){
    f=`blur(${px(k*2.2)}) brightness(${fx(1+k*.18)}) saturate(${fx(1+k*.2)})`;
    o=`linear-gradient(to bottom, rgba(210,40,50,${fx(k*.5)}) 0%, rgba(210,40,50,${fx(k*.15)}) 55%, rgba(255,255,255,${fx(k*.2)}) 100%)`;
  }
  if(mode==='rao'){
    const cov=k*100;
    if(cov>0)o=`linear-gradient(to top, #000 ${cov.toFixed(1)}%, rgba(0,0,0,0) ${(cov<100?cov+6:100).toFixed(1)}%)`;
  }
  if(mode==='pvd'){
    f=`blur(${px(k*.4)})`;
    const a=fx(.25+k*.55),fl=(x,y,w,h,r)=>`radial-gradient(ellipse ${w}% ${h}% at ${x}% ${y}%, rgba(25,25,25,${a}) 0, transparent 100%)`;
    o=[fl(35,42,3.2,1.4),fl(55,60,2.4,3.4),fl(68,35,4,1.1),fl(25,66,1.6,2.8),fl(48,28,2.2,1.2),`radial-gradient(ellipse 2% 14% at 4% 45%, rgba(255,255,255,${fx(k*.75)}) 0, transparent 100%)`].join(',');
  }
  if(mode==='papilledema'){
    f=`blur(${px(k*2.5)}) brightness(${fx(1-k*.25)}) contrast(${fx(1-k*.15)})`;
    o=`radial-gradient(ellipse 9% 14% at 30% 55%, rgba(0,0,0,${fx(.4+k*.5)}) 0 55%, transparent 100%), radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,${fx(k*.55)}) 100%)`;
  }
  if(mode==='hyperopia'){
    b2=`blur(${px(k*10)})`;
    m2='linear-gradient(to top, #000 0%, #000 25%, transparent 75%)';
  }
  if(mode==='strabismus'){
    f='url(#diplopia)';if($('dp-off')){$('dp-off').setAttribute('dx',(k*46).toFixed(1));$('dp-off').setAttribute('dy',(k*6).toFixed(1));}
  }
  if(mode==='dryeye'){
    f=`brightness(${fx(1+k*.1)}) contrast(${fx(1-k*.1)})`;b2=`blur(${px(k*6)})`;
    m2='radial-gradient(ellipse 28% 24% at 30% 40%, #000 0, transparent 100%), radial-gradient(ellipse 22% 30% at 68% 58%, #000 0, transparent 100%), radial-gradient(ellipse 18% 18% at 52% 25%, #000 0, transparent 100%)';
  }
  if(mode==='keratoconus'){
    f=`blur(${px(k*1.2)}) url(#ghost3)`;
    [[7,4],[-6,-3],[3,-9]].forEach((v,i)=>{const e=$('g'+(i+1));if(e){e.setAttribute('dx',(v[0]*k).toFixed(1));e.setAttribute('dy',(v[1]*k).toFixed(1));}});
    o=`linear-gradient(115deg, transparent 40%, rgba(255,255,255,${fx(k*.14)}) 50%, transparent 60%)`;
  }
  if(mode==='clare'){
    f=`blur(${px(k*2)}) brightness(${fx(1+k*.22)}) saturate(${fx(1+k*.2)})`;
    o=`radial-gradient(circle at 50% 45%, rgba(255,255,255,${fx(k*.3)}) 0, transparent 45%), radial-gradient(ellipse at center, rgba(255,70,70,${fx(k*.12)}) 0%, rgba(215,25,40,${fx(k*.55)}) 100%)`;
  }
  if(mode==='opticneuritis'){
    f=`saturate(${fx(1-k*.75)}) contrast(${fx(1-k*.4)}) brightness(${fx(1-k*.12)}) blur(${px(k*1.5)})`;
    o=`radial-gradient(circle at 50% 50%, rgba(90,90,95,${fx(.3+k*.6)}) 0 ${(4+k*14).toFixed(1)}%, transparent ${(14+k*26).toFixed(1)}%)`;
  }
  if(mode==='astigmatism'){
    f='url(#astig)';const e=$('astig-blur');if(e)e.setAttribute('stdDeviation','0 '+(k*10).toFixed(1));
  }
  if(mode==='floaters'){
    const a=fx(k*.8),fl=(x,y,w,h)=>`radial-gradient(ellipse ${w}% ${h}% at ${x}% ${y}%, rgba(20,20,20,${a}) 0 45%, transparent 100%)`;
    o=[fl(30,35,1.2,1.8),fl(44,48,7,.8),fl(58,38,.8,5),fl(63,57,2,3),fl(37,62,5,.7),fl(72,45,1,1.5),fl(52,30,3.5,.7),fl(48,68,.9,1.4)].join(',');
  }
  if(mode==='detachment'){
    const c=k*70;
    if(c>0)o=`radial-gradient(ellipse ${(c*1.6).toFixed(1)}% 120% at 0% 40%, rgba(0,0,0,.97) 60%, transparent 100%)`;
    if(k>.6)b2=`blur(${px((k-.6)*20)})`;
    m2='radial-gradient(circle at 50% 50%, #000 0 15%, transparent 40%)';
  }
  if(mode==='angleclosure'){
    f=`blur(${px(k*3)}) contrast(${fx(1-k*.4)}) brightness(${fx(1+k*.15)})`;
    o=`radial-gradient(circle at 50% 45%, rgba(255,255,255,${fx(k*.8)}) 0 3%, transparent 12%, rgba(80,120,255,${fx(k*.45)}) 17%, rgba(80,255,140,${fx(k*.4)}) 21%, rgba(255,230,60,${fx(k*.4)}) 25%, rgba(255,70,70,${fx(k*.45)}) 29%, transparent 36%), linear-gradient(rgba(220,225,230,${fx(k*.3)}), rgba(220,225,230,${fx(k*.3)}))`;
  }
  if(isColor){
    const m=MAT[mode],r=[];
    for(let i=0;i<3;i++)r.push(m[i*3],m[i*3+1],m[i*3+2],0,0);
    r.push(0,0,0,1,0);
    const matEl=$('m-'+mode);
    if(matEl)matEl.setAttribute('values',r.join(' '));
    f=`url(#${mode})`;
  }
  scene.style.filter=f;ov.style.background=o;
  ov2.style.backdropFilter=ov2.style.webkitBackdropFilter=b2;
  ov2.style.maskImage=ov2.style.webkitMaskImage=m2;
  if($('badge')&&d)$('badge').textContent=d.n;
  const full=(d&&d.full)||(EN[mode]&&EN[mode].full);
  if(full){
    const F=full,S=u.sec||[],ul=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
    const lk=a=>'<ul>'+a.map(x=>'<li>'+x.replace(/\((https?:\/\/[^\s)]+)\)/g,'(<a href="$1" target="_blank" rel="noopener">link</a>)')+'</li>').join('')+'</ul>';
    const blk=(t,h)=>t&&h&&h.length?`<h3>${t}</h3>${typeof h==='string'?'<p>'+h+'</p>':ul(h)}`:'';
    const srcTitle=u.src||(lang==='ar'?'المصادر والمراجع':'Educational sources & references');
    $('info').innerHTML=`<h2>${d.n}</h2>`+blk(S[0],F.ov)+blk(S[1],F.ca)+blk(S[2],F.pr)+blk(u.vi,F.vi)+blk(S[3],F.dx)+blk(S[4],F.mg)+blk(u.imp,F.imp)+(F.src&&F.src.length?`<h3>${srcTitle}</h3>`+lk(F.src):'');
  }else if(d){
    $('info').innerHTML=`<h2>${d.n}</h2><h3>${u.cause||''}</h3><p>${d.cause||''}</p><h3>${u.sym||''}</h3><p>${d.sym||''}</p><h3>${u.see||''}</h3><p>${d.see||''}</p>`;
  }
}
sev.oninput=apply;
$('dio').oninput=e=>{if(DIO[mode]){DIO[mode].value=Number(e.target.value);apply()}};
$('lang').onclick=()=>setLang(lang==='ar'?'en':'ar');

function drawImg(img){
  const c=pic.getContext('2d'),W=pic.width,H=pic.height,s=Math.max(W/img.width,H/img.height);
  c.fillStyle='#000';c.fillRect(0,0,W,H);
  c.drawImage(img,(W-img.width*s)/2,(H-img.height*s)/2,img.width*s,img.height*s);
}
const sample=new Image();sample.onload=()=>drawImg(sample);sample.src='assets/sample.jpg';

function stopCam(){if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}}
function showPic(){stopCam();cam.style.display='none';pic.style.display='block'}

$('up').onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  const img=new Image();
  img.onload=()=>{drawImg(img);URL.revokeObjectURL(img.src);showPic();$('msg').textContent=''};
  img.src=URL.createObjectURL(f);
};
async function startCam(){
  stopCam();
  try{
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing},audio:false});
    cam.srcObject=stream;await cam.play();
    pic.style.display='none';cam.style.display='block';
    cam.style.transform=facing==='user'?'scaleX(-1)':'none';$('msg').textContent='';
  }catch(err){showPic();$('msg').textContent=UI[lang].err}
}
$('useCam').onclick=startCam;
$('flip').onclick=()=>{facing=facing==='user'?'environment':'user';startCam()};
setLang(lang);
