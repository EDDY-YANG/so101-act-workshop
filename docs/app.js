const repo = 'https://github.com/EDDY-YANG/so101-act-workshop';
const sdk = repo + '/releases/latest/download/SO101_ACT_Workshop_Ubuntu22_x86_64.tar.gz';
const page = document.getElementById('main');
const num = i => String(i+1).padStart(2,'0');
const link = (url,label,cls='') => `<a href="${url}" class="${cls}">${label}</a>`;
const img = (asset,alt='') => `<img src="assets/${asset}.png" alt="${alt}">`;
const cue = (xy,n) => `style="--n:${n};--x:${100*xy[0]/(n-1)}%;--y:${100*xy[1]/(n-1)}%"`;
const art = key => key in topics ? `<span class="pixel tool" ${cue(topics[key],3)} aria-hidden="true"></span>` : img(key);
const avatar = pose => `<span class="pixel tutor" ${cue(poses[pose],2)} aria-hidden="true"></span>`;
const arrow = '<span class="arrow" aria-hidden="true">→</span>';
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const links = sources => sources ? `<div class="links">${sources.map(([label,url])=>link(url,label+' ↗')).join('')}</div>`:'';
const loc = (i,s=1) => '#'+course[i].slug+'/'+s;
const sectionLabels = ['Hardware','Control','Workflow','Data','Training'];
const nextChapter = i => i < course.length-1 ? loc(i+1) : '#chapters';
function commands(lines){
 return (lines||[]).map(file=>`<div class="line"><code>${esc(file.startsWith('bash ')?file:'python3 '+file)}</code><button type="button" data-copy>Copy</button></div>`).join('');
}
function say(pose,words,label='Tiger’s tip'){
 return `<div class="advice ${pose}">${avatar(pose)}<div><strong>${label}</strong><p>${words}</p></div></div>`;
}
function home(){
 document.title = 'Workshop 1 · Fundamentals of Robot Learning';
 return `<section class="hero">
   <div><div class="flag">Workshop 1 &nbsp; / &nbsp; SO-101</div>
   <h1>Fundamentals of<br><span>Robot Learning</span><b></b></h1>
   <p>Teach an arm to pick up a cube. Start with a kit of parts and finish with a policy trained on your team’s 50 demonstrations.</p>
   <div class="controls">${link('#hardware','Start the workshop '+arrow,'btn')}${link(sdk,'Download SDK ↓','btn alt')}</div></div>
   <div class="heroart">${img('daisy','The white SO-101 gripper holds a daisy')}</div>
 </section>
 ${watchBlock()}
 <section id="chapters" class="map"><div class="heading"><h2>Workshop map</h2><div class="quick-path">${link('slides.html?intro','Intro · 12 slides ↗')}${link('slides.html','Workshop 1 · 99 slides ↗')}</div></div>
 <ol class="journey">${course.map((c,i)=>`<li><a class="row" href="#${c.slug}"><div class="chapter-art">${art(['kit-icon','demonstrate','network','collect','deploy'][i])}</div>
 <div><span class="number">${num(i)}</span><h3>${chapterNames[i]}</h3><p>${outcomes[i]}</p></div></a></li>`).join('')}</ol>
 </section>
 <div class="welcome">${avatar('wave')}<div><h2>Before you start</h2><p>Download the Ubuntu 22.04 x86-64 SDK onto your team’s USB drive. Extract it there and open the same folder on both computers.</p></div>
 <div class="download">${link('#hardware/4','Assembly photos '+arrow,'btn alt')}<small>8 steps · Real hardware</small></div></div>
 <section class="usb"><h2>One drive, three stops</h2><p>Open the same SDK folder in a terminal on each computer. <a href="#storage">Where do my files live? ↗</a></p>
 <ol>${[['laptop','Student PC','Collect 50 examples','bash Start_Ubuntu.sh','#hardware/2'],['gpu','RTX 4090','Train on the lab computer','bash Start_4090.sh','#training/2'],['usb','Original bench','Check the model with your tutor','bash Deploy.sh','#training/5']].map(([k,where,what,cmd,url])=>`<li><div>${art(k)}<div>${link(url,where+' ↗')}<p>${what}</p></div></div>${commands([cmd])}</li>`).join('')}</ol></section>
 <p class="exit">Your tutor must commission each station before motion. ${link(repo+'/blob/main/VERIFICATION.md','See verification notes')} · ${link(repo+'/releases/latest','Release notes')}</p>`;
}

// An illustrated process uses sequence arrows only when the order matters.
function flow(diagram,mode='sequence'){
 const [title,...nodes]=diagram;
 return `<figure class="diagram ${mode}"><figcaption>${title}</figcaption><ol>${nodes.map(([key,name,line])=>`<li><div class="art">${art(key)}</div><strong>${name}</strong><small>${line}</small></li>`).join('')}</ol></figure>`;
}
function enlarge(src,alt,cls=''){
 return `<button class="zoomable ${cls}" data-zoom aria-label="Enlarge ${esc(alt)}"><img src="${src}" alt="${esc(alt)}"><span aria-hidden="true">⤢</span></button>`;
}
const at = f=>'assets/assembly/'+f;
function gallery(title,items){
 return `<div class="photos"><div class="group-title"><h3>${title}</h3>${link('sources.html','Photo credits ↗')}</div><div class="gallery">${items.map(([name,head,cap])=>`<figure>${enlarge(at(name),head+' — '+cap)}<figcaption><strong>${head}</strong>${cap}</figcaption></figure>`).join('')}</div></div>`;
}
function table(rows){
 if(!rows)return '';
 return `<div class="scroll-table"><table>${rows.map((row,j)=>'<tr>'+row.map(v=>j?'<td>'+v+'</td>':'<th scope="col">'+v+'</th>').join('')+'</tr>').join('')}</table></div>`;
}
// Registration is tied to the visible photograph, not a robot pose.
// Each box is a percentage of the image itself, excluding any side gutters.
const focusBoxes=[[74,43,24,14],[58,53,25,13],[37,37,25,14],[78,33,18,11],[66,42,18,22],[67,41,20,13],[80,49,24,25],[50,45,24,17]];
function detailPhoto(a,index){
 const [x,y,w,h]=focusBoxes[index];
 return `<button class="zoomable detail-image" data-zoom aria-label="Enlarge ${a.title.toLowerCase()} photograph">
 <span class="fit-photo ${[4,6].includes(index)?'wide':''}"><img src="${at(a.photo)}" alt="${esc(a.detail)}">
 <i style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" aria-hidden="true"></i></span><span class="magnify" aria-hidden="true">⤢</span></button>`;
}
const buildLink=k=>'#hardware/4/'+assemblyStages[k].id;
function assembly(index){
 const a=assemblyStages[index], ident=index<6?String(index+1):index===6?'6':'↘';
 const pins=a.leader?[index]:[0,1,2,3,4,5];
 const body=at(a.leader?'SO101_Leader.webp':'SO101_Follower.webp');
 const extra='https://github.com/StevenZhoooooooooooooou/so101-assembly-guide#'+a.more;
 return `<div class="assembly">
 <div class="buildbar" aria-label="Assembly stages">${assemblyStages.map((s,k)=>`<a href="${buildLink(k)}" ${k===index?'aria-current="step"':''}><small>${k<5?'J'+(k+1):k<7?'J6':'END'}</small>${s.short}</a>`).join('')}</div>
 <div class="assembly-heading"><h2>${a.title}</h2><strong>${index+1} of ${assemblyStages.length}</strong></div>
 <p class="isolate">Disconnect power for mechanical assembly. Check the motor IDs with your tutor first.</p>
 <div class="comparisons">
   <figure><div class="marked">
      <img src="${body}" alt="Complete ${a.leader?'leader':'follower'} with labelled joint positions">
      ${pins.map(k=>`<a class="pin" href="${buildLink(k)}" title="${assemblyStages[k].part}" aria-label="Show ${assemblyStages[k].part}" ${index===k?'aria-current="true"':''} style="left:${assemblyStages[k].pin[0]}%;top:${assemblyStages[k].pin[1]}%">${a.leader?ident:k+1}</a>`).join('')}
      <button class="zoomref" data-zoom aria-label="Enlarge complete arm">⤢</button>
   </div><figcaption><strong>${a.part}</strong>${a.see}</figcaption></figure>
   <figure>${detailPhoto(a,index)}<figcaption><strong>What to look for</strong>${a.detail}</figcaption></figure>
 </div>
 <div class="group-title"><small>${a.leader?'Leader reference':'Choose a numbered joint.'} The red ring marks the detail. Open either photo to enlarge.</small>${link('sources.html','Photo credits ↗')}</div>
 <div class="instruction"><h3>Fit the parts</h3><p>${a.do}</p></div>
 ${say('pause',a.avoid,'Tiger’s build tip')}
 ${index===7?gallery('Check both cable routes',wiringPhotos)+cameraGuide():''}
 <div class="check"><strong>Before continuing</strong><p>${a.check}</p></div>
 ${links([['Official assembly guide',guide],['More close-ups',extra]])}
 <details class="assembly-pixel"><summary>See the joint sequence in pixel art</summary>${flow(diagrams[0][3])}</details>
 </div>`;
}
function cameraGuide(){
 return `<details class="camera-guide"><summary>Optional overhead camera bracket</summary>
 <p>These photographs show one supported UVC bracket. Follow the instructions for the mount supplied in your kit. Keep the fixed training camera in the same position for the whole dataset.</p>
 ${gallery('Fixed camera assembly',mountPhotos)}
 ${link('https://github.com/TheRobotStudio/SO-ARM100/blob/141aea7bcac2744d92998e30268c413202a56f96/Optional/Overhead_Cam_Mount_32x32_UVC_Module/README.md','Open the original bracket guide ↗')}</details><details class="camera-guide"><summary>How does a wrist camera differ?</summary><div class="parts">${enlarge(at('UVC_cam_mount_so101.jpg'),'Wrist camera mounted immediately above the two fingers')}<p>Here the lens moves with the gripper. A fixed camera sees the bench from one location. Keep the class camera fixed so a change in the image still means the same thing during deployment.</p></div></details>`;
}
function timeStudy(){
 return `<div class="study"><div class="group-title"><h3>Compare three recorded moments</h3>${link('assets/grippertrace.png','Open chart ↗')}</div>
 <div class="frames">${[6,9,12].map((s,i)=>`<button class="framepick" data-frame="${i}" aria-pressed="${i===1}">${img('wrist'+(i+1),'Wrist view at '+s+' seconds')}<span>${s.toFixed(2)} s</span></button>`).join('')}</div>
 <div class="reading" aria-live="polite"></div>${enlarge('assets/grippertrace.png','Measured and requested gripper positions, 4.5 to 13.5 seconds')}
 <small>Recorded by zaringleb, episode 0. Gripper values are in dataset units. This example uses a wrist camera. The class SDK uses a fixed camera.</small></div>`;
}
function readFrame(index){
 const [frame,target,position,why]=[
 [180,31.69,31.24,'The jaws are open. Look for the cube below them.'],
 [270,1.17,13.69,'The target is much narrower than the measured opening. Check the next image before judging the lift.'],
 [360,25.85,25.60,'Find the cube relative to the tray. What evidence supports a successful release?']
 ][index];
 document.querySelectorAll('[data-frame]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.frame)===index)));
 page.querySelector('.reading').innerHTML=`<div><b>Frame ${frame}</b><span>Target <b>${target.toFixed(2)}</b></span><span>Measured <b>${position.toFixed(2)}</b></span><span>Gap <b>${Math.abs(target-position).toFixed(2)}</b></span></div><p>${why}</p>`;
}
function content(c,i,j){
 const s=c.steps[j],first=i===0&&j===0,cal=i===0&&j===4;
 const mode=(i===1&&j===3)||(i===3&&j===0)||(i===4&&j===2)?'compare':'sequence';
 const extra=s.example==='rr'?`<figure class="recording">${enlarge('assets/rerun.png','Rerun viewer with RGB camera, encoder traces and time cursor')}<figcaption>Rerun 0.39.0, public SO-101 recording by zaringleb. Enlarge to find the time cursor and the gripper trace.</figcaption></figure>`:
 s.example==='trace'?timeStudy():first?gallery('Identify the two end tools',armPhotos):'';
 const steps=s.list?'<ol class="directions">'+s.list.map(v=>'<li>'+v+'</li>').join('')+'</ol>':'';
 const warning=s.tutor?say('pause',s.tutor,'With your tutor'):'';
 const photo=s.name==='Open your kit'?`<div class="parts">${enlarge(at('kit-parts.jpg'),'SO-101 kit with sorted printed parts and individual servo boxes')}<div><h3>Sort your parts</h3>${steps}</div></div><details><summary>See the labelled component diagram</summary>${enlarge('assets/hardware_labeled.png','Illustrated parts breakdown with encoder, board, servo, camera and gripper labels')}</details>`:steps;
 return `<p class="lead">${s.body}</p>
 ${first?`<figure class="kit-mini">${enlarge('assets/kit.png',inventoryAlt)}<figcaption>${link('#kit','Check your team’s kit and parts list →')}</figcaption></figure>`:i===2&&j===0?watchBlock(true):i===4&&j===5?`<div class="quick-path">${link('#station','See the test and scoring rules →')}</div>`:''}
 ${flow(diagrams[i][j],mode)}
 ${warning || say(j===0?'wave':'explain',checkpoints[i][j])}
 ${cal?gallery('Compare both arms',posePhotos):''}
 ${s.name.startsWith('Start the Ubuntu')?link(sdk,'Download the SDK ↓','btn'):''}
 ${(i===0&&j===1)||(i===4&&[1,3,4].includes(j))?'<p class="storage-cue">'+art('usb')+link('#storage','See which files stay on USB and which stay on the computer ↗')+'</p>':''}
 ${table(s.table)}
 ${s.commands?'<h3 class="cmdtitle">'+(i===4&&j===3?'Only if the return fails':s.tutor?'Tutor commands':'In your terminal')+'</h3>':''}
 ${commands(s.commands)}${extra}${photo}
 ${s.after?'<p>'+s.after+'</p>':''}${commands(s.more)}
 ${cal?cameraGuide():''}
 <div class="check"><strong>Check your work</strong><p>${s.check}</p></div>${links(s.links)}`;
}
function reading(c,i){
 const d=c.deeper;
 return `<p class="lead">${d.text}</p>${flow(extraVisuals[i])}
 <details open><summary>Read the Python</summary><pre>${esc(d.snippet)}</pre>${link(code+d.file,'Open '+d.file+' ↗')}</details>
 <details open><summary>Try the maths</summary><div class="math">${d.formula}</div><p>${d.example}</p>
 ${i===4?'<label for="chunk">Targets per chunk at 30 Hz</label><input id="chunk" type="range" min="1" max="90" value="30"><output for="chunk" id="horizon">30 targets cover 1.00 s</output>':''}</details>
 <details open><summary>Read the original work</summary>${links(d.links)}</details>`;
}
function quizPage(c,i){
 return `<div class="quiz">${say('explain',c.quiz[0],'Tiger asks')}
 ${c.quiz[1].map((v,k)=>`<button data-answer="${k}"><b>${String.fromCharCode(65+k)}</b>${v}</button>`).join('')}<div role="status"></div></div>
 ${link(loc(i,'read'),'Explore the code, maths and sources ↗','reading-link')}`;
}
function sidebar(i,step){
 return `<aside class="chapters"><details id="outline" ${matchMedia('(min-width: 901px)').matches?'open':''}>
 <summary>Workshop&nbsp; 1 <span>Chapter ${num(i)} of 05</span></summary>
 <nav aria-label="Workshop chapters">${course.map((c,k)=>`<div class="unit ${i===k?'current':''}">
 <a href="#${c.slug}" class="unitname"><b>${num(k)}</b>${chapterNames[k]}</a>
 ${i===k?`<ol>${[...stepLabels[k],'Optional reading','Quick check'].map((t,n)=>{
 const id=n<c.steps.length?n+1:n===c.steps.length?'read':'quiz';
 return `<li><a href="${loc(k,id)}" ${id===step?'aria-current="step"':''}><span>${typeof id==='number'?num(n):id==='read'?'+':'?'}</span>${t}</a></li>`;
 }).join('')}</ol>`:''}</div>`).join('')}</nav></details>
 <div class="side-links">${link(sdk,'Download SDK ↓')}${link('#kit','Team kit')}${link('#station','3D station')}${link('slides.html','99 slides ↗')}</div></aside>`;
}

function lesson(c,i,step,part){
 const build=i===0 && step===4;
 const isQuiz=step==='quiz',read=step==='read',j=step-1;
 const n=c.steps.length;
 const title=isQuiz?'Check your understanding':read?c.deeper.title:c.steps[j].name;
 document.title=title+' · SO-101 Lab';
 let previous=step===1?(i?loc(i-1,'quiz'):'#chapters'):loc(i,isQuiz?'read':read?n:j);
 let next=isQuiz?nextChapter(i):loc(i,read?'quiz':step===n?'read':step+1);
 let nextText=isQuiz?(i===4?'Finish workshop':chapterNames[i+1]):read?'Quick check':step===n?'Optional reading':stepLabels[i][step];
 const crumbs=isQuiz?'Quick check':read?'Optional reading':`Step ${step} of ${n}`;
 if(build){
   previous=part?buildLink(part-1):loc(0,3);
   next=part<7?buildLink(part+1):loc(0,5);
   nextText=part<7?assemblyStages[part+1].short:'Calibration and RGB';
 }else if(i===0&&step===5) previous=buildLink(7);
 return `<div class="layout">${sidebar(i,step)}
 <article><div class="breadcrumb">${link('#chapters','Workshop map')}<span> / </span>${sectionLabels[i]}<span> / </span>${crumbs}</div>
 <h1>${title}</h1>
 ${build?assembly(part):read?reading(c,i):isQuiz?quizPage(c,i):content(c,i,j)}
 <nav class="stepnav" aria-label="Lesson steps">${link(previous,'← Back','prev')}${step===n?link(loc(i,'quiz'),'Skip to quiz','skip-read'):''}
 ${link(next,'Next · '+nextText+' '+arrow,'btn')}</nav></article></div>`;
}
function route(){
 const [slug,id,stage]=location.hash.slice(1).split('/');
 const i=course.findIndex(c=>c.slug===slug);
 const c=course[i];
 const step=['quiz','read'].includes(id)?id:(c && c.steps[Number(id)-1]?Number(id):1);
 const part=Math.max(0,assemblyStages.findIndex(a=>a.id===stage));
 page.innerHTML=slug==='kit'?kitPage():slug==='station'?stationPage():slug==='storage'?storageGuide():i<0?home():lesson(c,i,step,part);
 bindStation();
 if(page.querySelector('.reading'))readFrame(1);
 const slider=document.getElementById('chunk');
 if(slider)slider.oninput=()=>document.getElementById('horizon').textContent=slider.value+' targets cover '+(slider.value/30).toFixed(2)+' s';
 page.querySelectorAll('[data-answer]').forEach(btn=>btn.onclick=()=>{
   const right=Number(btn.dataset.answer)===c.quiz[3];
   page.querySelectorAll('[data-answer]').forEach(el=>el.className='');
   btn.className=right?'correct':'incorrect';
   page.querySelector('.quiz [role=status]').innerHTML=say(right?'cheer':'explain',c.quiz[2],right?'Correct':'Try again');
 });
 if(slug==='chapters')document.getElementById('chapters').scrollIntoView();
 else {window.scrollTo(0,0);page.focus({preventScroll:true})}
}
const zoom=document.getElementById('zoom');
page.addEventListener('click',async event=>{
 const el=event.target.closest('button');
 if(!el)return;
 if(el.matches('[data-frame]'))return readFrame(Number(el.dataset.frame));
 if(el.matches('[data-zoom]')){
   const source=el.querySelector('img')||el.parentElement.querySelector('img');
   const pic=zoom.querySelector('img');
   pic.src=source.src;pic.alt=source.alt;
   zoom.querySelector('p').textContent=source.alt;
   zoom.showModal();return;
 }
 if(!el.matches('[data-copy]'))return;
 try{await navigator.clipboard.writeText(el.previousElementSibling.textContent);el.textContent='Copied';}
 catch{const r=document.createRange();r.selectNodeContents(el.previousElementSibling);const s=getSelection();s.removeAllRanges();s.addRange(r);el.textContent='Select';}
 setTimeout(()=>el.textContent='Copy',1600);
});
zoom.addEventListener('click',e=>{if(e.target===zoom)zoom.close()});
document.querySelector('.skip').onclick=event=>{event.preventDefault();page.focus()};
const desktop=matchMedia('(min-width: 901px)');
desktop.addEventListener('change',()=>{const o=page.querySelector('#outline');if(o)o.open=desktop.matches});
window.addEventListener('hashchange',()=>{if(zoom.open)zoom.close();route()});route();
