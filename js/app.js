const MAT={protan:[.567,.433,0,.558,.442,0,0,.242,.758],deutan:[.625,.375,0,.7,.3,0,0,.3,.7],tritan:[.95,.05,0,0,.433,.567,0,.475,.525]};
const $=id=>document.getElementById(id);
const scene=$('scene'),ov=$('ov'),sev=$('sev'),cam=$('cam'),pic=$('pic');
let mode='normal',stream=null,facing='environment',lang='ar';
try{lang=localStorage.getItem('lang')||'ar'}catch(e){}

function setLang(l){
  lang=l;try{localStorage.setItem('lang',l)}catch(e){}
  const u=UI[l];
  document.documentElement.lang=u.lang;document.documentElement.dir=u.dir;
  document.querySelectorAll('[data-t]').forEach(el=>el.innerHTML=u[el.dataset.t]);
  $('modes').innerHTML='';
  Object.keys(EN).forEach(k=>{
    const b=document.createElement('button');b.dataset.m=k;
    b.textContent=(l==='ar'?AR:EN)[k].n;
    b.onclick=()=>{mode=k;apply()};$('modes').appendChild(b);
  });
  apply();
}

function apply(){
  const k=sev.value/100,isColor=!!MAT[mode],u=UI[lang],d=(lang==='ar'?AR:EN)[mode];
  $('pct').textContent=(isColor?100:sev.value)+'%';
  $('sevbox').classList.toggle('off',isColor);sev.disabled=isColor;
  document.querySelectorAll('#modes button').forEach(b=>b.classList.toggle('on',b.dataset.m===mode));
  let f='none',o='none';
  if(mode==='myopia')f=`blur(${(k*14).toFixed(1)}px)`;
  if(mode==='cataract'){
    f=`blur(${(k*4).toFixed(1)}px) sepia(${(k*.75).toFixed(2)}) contrast(${(1-k*.35).toFixed(2)}) brightness(${(1+k*.12).toFixed(2)}) saturate(${(1-k*.4).toFixed(2)})`;
    o=`rgba(255,238,170,${(k*.35).toFixed(2)})`;
  }
  if(mode==='glaucoma'){const c=75-k*62,e=c+14;o=`radial-gradient(ellipse at center, transparent ${c}%, rgba(0,0,0,.98) ${e}%)`}
  if(mode==='macular'){const r=10+k*24;o=`radial-gradient(circle at center, rgba(8,4,2,${.55+k*.45}) 0%, rgba(8,4,2,${.5+k*.5}) ${r*.6}%, transparent ${r+14}%)`}
  if(isColor){
    const m=MAT[mode],r=[];
    for(let i=0;i<3;i++)r.push(m[i*3],m[i*3+1],m[i*3+2],0,0);
    r.push(0,0,0,1,0);
    $('m-'+mode).setAttribute('values',r.join(' '));f=`url(#${mode})`;
  }
  scene.style.filter=f;ov.style.background=o;
  $('badge').textContent=d.n;
  $('info').innerHTML=`<h2>${d.n}</h2><h3>${u.cause}</h3><p>${d.cause}</p><h3>${u.sym}</h3><p>${d.sym}</p><h3>${u.see}</h3><p>${d.see}</p>`;
}
sev.oninput=apply;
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
