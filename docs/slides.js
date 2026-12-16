const $=selector=>document.querySelector(selector);
const intro=new URLSearchParams(location.search).has('intro');
const total=intro?12:lecturePages.length;
const all=document.body.classList.contains('all-pages');
const query=intro?'?intro':'';
const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function number(){return Math.max(1,Math.min(total,parseInt(location.hash.slice(1),10)||1))}
function fromGuide(s){return s?s.replace(workshopSite,'index.html'):'index.html#chapters'}
function makeSlide(i){
 const info=lecturePages[i-1];
 const box=document.createElement('div');
 box.className='book-page';
 box.ariaLabel='Slide '+i+' of '+total;
 if(i===2){
  box.innerHTML=`<section class="watch"><div><div class="flag">Opening question</div><h1>Watch the gripper</h1><p>Look at the red cube. What should the gripper see before it closes? When should it open?</p><a href="index.html#station">Watch the simulated pick →</a></div><img src="assets/station.png" alt="SO-101 above a red cube on the test grid"></section>`;
  return box;
 }
 const img=document.createElement('img');
 img.className='paper';img.alt=info.text||info.title;img.decoding='async';
 if(all)img.loading='lazy';
 img.src='assets/slides/'+String(i).padStart(3,'0')+'.webp';box.append(img);
 for(const [asset,position] of info.layers||[]){
  const gif=asset.endsWith('.gif');
  if(gif&&(fromDisk||matchMedia('(prefers-reduced-motion: reduce)').matches))continue;
  const film=asset==='film';
  const layer=document.createElement(film?'div':gif?'img':'a');
  layer.className='layer';
  const [x,y,w,h]=position;
  layer.style.cssText=`left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
  if(film){
   layer.classList.add('task-clip');layer.innerHTML=filmPlayer();
   const v=layer.querySelector('video');
   if(v){
    v.controls=false;v.muted=true;
    const toggle=document.createElement('button');
    toggle.className='toggle-film';
    function state(){
     const action=v.ended?'Replay':v.paused?'Play':'Pause';
     toggle.setAttribute('aria-label',action+' the simulated pick');
     toggle.dataset.playing=String(!v.paused);
     toggle.innerHTML='<span>'+action+'</span>';
    }
    toggle.onclick=()=>v.paused?v.play().catch(()=>{v.controls=true;toggle.remove()}):v.pause();
    for(const event of ['play','pause','ended'])v.addEventListener(event,state);
    state();layer.append(toggle);
    if(!all&&!matchMedia('(prefers-reduced-motion: reduce)').matches)v.autoplay=true;
   }
  }else if(gif){
   layer.classList.add('online-frame','loop');
   layer.alt=asset.replace('.gif','')+' demonstration';layer.src='media/'+asset;
  }else{
   layer.href=asset;
   layer.ariaLabel=asset.endsWith('#kit')?'View the parts list':asset.endsWith('#station')?'Explore the 3D station':asset.startsWith('https:')?'Workshop GitHub':'Open the student guide';
  }
  box.append(layer);
  if(asset==='learning.gif'){
   const chip=document.createElement('img');
   chip.className='layer chip';chip.alt='';chip.src='assets/slide-chip.png';
   chip.style.cssText='left:71.5625%;top:25.37037%;width:4.375%;height:7.77778%';box.append(chip);
  }
 }
 return box;
}
function draw(){
 const n=number(),info=lecturePages[n-1],maxLabel=intro?'Intro':'Workshop 1';
 document.title=info.title+' · '+maxLabel+' · SO-101 Lab';
 $('#short').href='slides.html?intro#'+(n<=12?n:1);
 $('#long').href='slides.html#'+n;
 $(intro?'#short':'#long').setAttribute('aria-current','page');
 $('#mode').href=(all?'slides.html':'deck.html')+query+'#'+n;
 $('#guide').href=fromGuide(info.guide);
 if(all){
  if(!$('#book').firstChild){
   for(let i=1;i<=total;i++){
    const f=document.createElement('section'),item=lecturePages[i-1];
    f.className='entry';f.id=String(i);
    f.innerHTML=`<div class="page-name"><a href="slides.html${query}#${i}">${i} · ${safe(item.title)}</a><a href="${safe(fromGuide(item.guide))}">Guide ↗</a></div>`;
    f.append(makeSlide(i));$('#book').append(f);
   }
  }
  if(location.hash)requestAnimationFrame(()=>document.getElementById(String(n)).scrollIntoView());
 }else{
  $('#book').replaceChildren(makeSlide(n));
  $('#picker').value=n;$('#prev').disabled=n===1;$('#next').disabled=n===total;
  $('#guide').textContent=n===10?'Challenge and scoring →':n===4?'Team resources →':info.guide?'Go to lesson →':'Workshop guide →';
 }
 bindStation();
}
function move(n){location.hash=String(Math.max(1,Math.min(total,n)))}
if(!all){
 for(let i=1;i<=total;i++)$('#picker').add(new Option(i+' / '+total+'   '+lecturePages[i-1].title,i));
 $('#picker').onchange=e=>move(Number(e.target.value));
 $('#prev').onclick=()=>move(number()-1);$('#next').onclick=()=>move(number()+1);
 window.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('select,video,input'))return;
  const key={ArrowRight:number()+1,PageDown:number()+1,ArrowLeft:number()-1,PageUp:number()-1,Home:1,End:total}[e.key];
  if(key){e.preventDefault();move(key)}
 });
 let start;
 $('#book').addEventListener('touchstart',e=>{start=e.touches.length===1&&!e.target.closest('video,a')?e.touches[0]:null},{passive:true});
 $('#book').addEventListener('touchend',e=>{
  if(!start)return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>60&&Math.abs(dy)<40)move(number()+Math.sign(-dx));
  start=null;
 });
}
window.addEventListener('hashchange',draw);
draw();
