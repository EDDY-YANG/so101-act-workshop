const repo = 'https://github.com/EDDY-YANG/so101-act-workshop';
const sdk = repo + '/releases/latest/download/SO101_ACT_Workshop_Ubuntu22_x86_64.tar.gz';
const page = document.getElementById('main');
const num = i => String(i+1).padStart(2,'0');
const link = (path,text) => '<a href="'+path+'">'+text+'</a>';
const icon = (asset,alt='') => '<img src="assets/'+asset+'.png" alt="'+alt+'">';
const links = sources => sources ? '<div class="links">'+sources.map(([text,url])=>link(url,text+' ↗')).join('')+'</div>':'';
const escapeHTML = x => x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function commands(lines){
 return (lines||[]).map(file=>'<div class="line"><code>'+escapeHTML(file.startsWith('bash ')?file:'python3 '+file)+'</code><button type="button" data-copy>Copy</button></div>').join('');
}
function home(){
 document.title = 'Workshop 1 · Fundamentals of Robot Learning';
 page.innerHTML = '<section class="hero"><div><div class="flag">SO-101 &nbsp; / &nbsp; Workshop 1</div><h1>Fundamentals of<br><span>Robot Learning</span><b></b></h1>'+
 '<p>Can you teach a robot to pick up a cube? Build a pair of arms, choose 50 demonstrations and train your first ACT policy.</p>'+
 '<div class="controls"><a class="btn" href="#hardware">Start the workshop <span>→</span></a><a class="btn alt" href="'+sdk+'">Download SDK ↓</a></div>'+
 '<div class="meta">Ubuntu 22.04 · x86-64 · about 650 MiB &nbsp; '+link(repo+'/releases/latest','Release notes')+'</div></div>'+
 icon('demonstrate','A student moves the dark leader while a white follower reaches for a red cube')+'</section>'+
 '<section class="usb"><h2>One USB drive, three stops</h2><p>Open the same SDK folder in a terminal on each computer.</p><ol><li>Student PC · Set up and collect 50 takes'+commands(['bash Start_Ubuntu.sh'])+'</li><li>RTX 4090 · Train and save back to USB'+commands(['bash Start_4090.sh'])+'</li><li>Original robot · Check before motion'+commands(['bash Deploy.sh'])+'</li></ol></section>'+
 '<section id="chapters"><div class="heading"><h2>Chapters</h2>'+link('slides.html','View all 45 slides ↗')+'</div>'+
 course.map((c,i)=>'<a class="row" href="#'+c.slug+'"><span class="number">'+num(i)+'</span>'+icon(c.icon)+'<div><h3>'+c.title+'</h3><p>'+c.intro+'</p></div><span class="arrow" aria-hidden="true">→</span></a>').join('')+'</section>'+
 '<p class="exit"><strong>Before the lab</strong> &nbsp; Have your tutor check the physical station and the assigned training host. Read the '+link(repo+'/blob/main/VERIFICATION.md','software verification notes')+' before operating the arms. Carry one USB drive between both computers. The formal pick-and-place challenge follows in Workshop 2.</p>';
}
function renderStep(s,i,n){
 return '<section id="s'+(i+1)+'"><div class="over">'+num(n)+' / '+num(i)+'</div><h2>'+s.name+'</h2><p>'+s.body+'</p>'+
 (s.example==='rr'?'<figure><a href="assets/rerun.png">'+icon('rerun','Rerun showing the public SO-101 episode on one timeline')+'</a><figcaption>Actual Rerun viewer, using a public recording from zaringleb. Select the image to enlarge.</figcaption></figure>':s.example==='trace'?'<figure>'+icon('grippertrace','Target and measured gripper opening over time')+'<div class="film">'+['wrist1','wrist2','wrist3'].map((v,k)=>'<div>'+icon(v,'Recorded wrist view at '+(6+k*3)+' seconds')+'<small>'+(6+k*3)+' s</small></div>').join('')+'</div><figcaption>Episode 0, wrist camera. Source images by zaringleb, Apache 2.0. The classroom station uses a fixed camera.</figcaption></figure>':'')+
 (s.list?'<ol>'+s.list.map(v=>'<li>'+v+'</li>').join('')+'</ol>':'')+
 (s.table?'<table>'+s.table.map((r,j)=>'<tr>'+r.map(v=>j?'<td>'+v+'</td>':'<th scope="col">'+v+'</th>').join('')+'</tr>').join('')+'</table>':'')+
 (s.tutor?'<div class="tutor"><strong>With your tutor</strong><p>'+s.tutor+'</p></div>':'')+
 (s.name.startsWith('Start the Ubuntu')?'<a class="btn" href="'+sdk+'">Download the SDK ↓</a>':'')+
 commands(s.commands)+(s.after?'<p>'+s.after+'</p>':'')+commands(s.more)+
 '<div class="check"><strong>Check your work</strong><p>'+s.check+'</p></div>'+links(s.links)+'</section>';
}
function lesson(c,i){
 document.title = c.title+' · SO-101 Lab';
 const d=c.deeper;
 const quiz=c.quiz;
 const nav='<aside><div class="all"><div class="over">Workshop 1</div>'+course.map((s,k)=>'<a '+(k===i?'aria-current="page" class="active"':'')+' href="#'+s.slug+'"><b>'+num(k)+'</b>'+s.title+'</a>').join('')+'<hr></div>'+
 '<div class="over">In this chapter</div>'+c.steps.map((s,k)=>link('#'+c.slug+'/'+(k+1),s.name)).join('')+
 link('#'+c.slug+'/read','Optional reading')+link('#'+c.slug+'/quiz','Check your understanding')+'</aside>';
 page.innerHTML='<div class="breadcrumb">'+link('#home','Workshop 1')+' / '+link('#chapters','Chapters')+' / '+num(i)+'</div>'+
 '<section class="chaptertop"><div><div class="flag">Chapter '+num(i)+'</div><h1>'+c.title+'</h1><p>'+c.aim+'</p></div>'+
 icon(c.hero,c.title+' illustration')+'</section><div class="layout">'+nav+'<article>'+
 c.steps.map((s,k)=>renderStep(s,k,i)).join('')+
 '<section id="sread"><div class="over">Optional reading</div><h2>'+d.title+'</h2><p>'+d.text+'</p>'+
 '<details><summary>Read the Python</summary><pre>'+escapeHTML(d.snippet)+'</pre>'+link(code+d.file,'Open '+d.file+' ↗')+'</details>'+
 '<details><summary>Try the maths</summary><div class="math">'+d.formula+'</div><p>'+d.example+'</p>'+
 (i===4?'<label for="chunk">Targets in one chunk at 30 Hz</label><input id="chunk" type="range" min="1" max="90" value="30"><output for="chunk" id="horizon">30 targets cover 1.00 s</output>':'')+'</details>'+
 '<details><summary>Read the original work</summary>'+links(d.links)+'</details></section>'+
 '<div class="quiz" id="squiz"><div class="over">Check your understanding</div><h3>'+quiz[0]+'</h3>'+
 quiz[1].map((v,k)=>'<button data-answer="'+k+'">'+v+'</button>').join('')+'<p role="status"></p></div>'+
 '<div class="stepnav">'+(i?link('#'+course[i-1].slug,'← Previous chapter'):link('#chapters','← Chapters'))+
 (i<4?link('#'+course[i+1].slug,'Next chapter →'):link('slides.html','Review the slides ↗'))+'</div></article></div>';
 const slider=document.getElementById('chunk');
 if(slider)slider.oninput=()=>document.getElementById('horizon').textContent=slider.value+' targets cover '+(slider.value/30).toFixed(2)+' s';
 page.querySelectorAll('[data-answer]').forEach(btn=>btn.onclick=()=>{
   const correct=Number(btn.dataset.answer)===quiz[3];
   page.querySelectorAll('[data-answer]').forEach(el=>el.className='');
   btn.className=correct?'correct':'incorrect';
   page.querySelector('.quiz [role=status]').textContent=correct?'Correct. '+quiz[2]:'Try again. '+quiz[2];
 });
}
let shown;
function route(){
 const [slug,section]=location.hash.slice(1).split('/');
 const i=course.findIndex(c=>c.slug===slug);
 if (i!==shown){if(i<0)home();else lesson(course[i],i);shown=i;}
 const target=slug==='chapters'?document.getElementById('chapters'):section?document.getElementById('s'+section):null;
 if(target)target.scrollIntoView();else window.scrollTo(0,0);
}
page.addEventListener('click',async event=>{
 if(!event.target.matches('[data-copy]'))return;
 const b=event.target;
 try{await navigator.clipboard.writeText(b.previousElementSibling.textContent);b.textContent='Copied';}
 catch{const r=document.createRange();r.selectNodeContents(b.previousElementSibling);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Select';}
 setTimeout(()=>b.textContent='Copy',1600);
});
window.addEventListener('hashchange',route);route();
