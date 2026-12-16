// Pages also run from the offline student folder. External media stay on the project site.
const workshopSite='https://eddy-yang.github.io/so101-act-workshop/';
const fromDisk=location.protocol==='file:';
const mediaTerms='https://github.com/EDDY-YANG/so101-act-workshop/blob/main/MEDIA_RIGHTS.md';
const shotAlt='The white SO-101 grips a red cube at the centre of the grid, lifts it, and releases it into the teal bucket.';
function filmPlayer(){
 if(fromDisk)return `<a class="disk-preview" href="${workshopSite}#station"><img src="assets/station.png" alt="Workstation with a fixed bucket"><span>Watch on the course site ↗</span></a>`;
 return `<video muted playsinline controls preload="none" controlslist="nodownload noremoteplayback" disablepictureinpicture disableremoteplayback poster="media/centre-pick.jpg" aria-label="${shotAlt}" src="media/centre-pick.mp4">${shotAlt}</video>`;
}
function rights(){
 return `<small class="media-note">Copyright (c) 2026 Yang Taige. Video and frames for viewing on this site only. <a href="${mediaTerms}">Media terms</a></small>`;
}
const inventoryAlt='Five panels, eight corner brackets, two clamps, sample nuts and screws, and a black leader with a white follower.';
function watchBlock(compact=false){
 return `<section class="challenge-band ${compact?'compact':''}">
 <figure class="task-clip">${filmPlayer()}${fromDisk?'':rights()}</figure>
 <div class="brief"><div class="flag">Engineering Challenge 1</div>
 <h2>Does the cube stay in the bucket?</h2>
 <p>Watch the gripper open. The cube must stay inside after the arm lets go. This 7.2-second simulation follows a programmed path from the centre of the grid.</p>
 <div class="quick-path">${link('#station','Explore the 3D station →')}${link('#kit','See the team kit →')}${link('prices.html','Parts & prices →')}</div></div></section>`;
}
function kitPage(){
 document.title='Workshop resources · SO-101 Lab';
 return `<div class="lab-page">
 <div class="breadcrumb">${link('#home','Workshop 1')}<span> / </span>Resources</div>
 <h1>One kit per team</h1><p class="lede">Move the black leader by hand. The white follower grips the cube.</p>
 <figure class="inventory">${enlarge('assets/kit.png',inventoryAlt)}<figcaption>The boxed kit is an illustration. The fasteners are samples. Check quantities in the parts list.</figcaption></figure>
 <div class="kit-list">
 <div><h2>The two arms</h2><p>One SO-ARM101 Pro kit contains a black leader and a white follower. Identify the trigger and the gripper before you assemble them.</p><a href="#hardware/1">Identify the parts in photos →</a></div>
 <div><h2>The test station</h2><p>Three sheets form one base. Four more form the walls. Use eight corner brackets, two arm clamps and 25 M4 sets. Add one red cube, a teal bucket and its holder.</p><a href="#station">Explore the 3D station →</a></div>
 <div><h2>Camera and data</h2><p>Use a separate fixed front camera and stand for the 640 × 480 RGB stream at 30 Hz. The wrist camera is an optional view. Only the front view goes into ACT. Bring one team USB drive to the RTX 4090 computer.</p><a href="#hardware/5">Check the camera →</a></div>
 </div><div class="quick-path"><a href="prices.html">Prices &amp; buying links →</a><a href="assets/workshop/BOM.csv" download>Parts list (CSV) ↓</a><a href="assets/workshop/Workshop_Build.pdf">Fixture drawings (PDF)</a><a href="slides.html?intro#4">Intro · slide 4</a></div></div>`;
}
function stationPage(){
 document.title='Engineering Challenge 1 · SO-101 Lab';
 return `<div class="lab-page">
 <div class="breadcrumb">${link('#home','Workshop 1')}<span> / </span>Engineering Challenge 1</div>
 <h1>From the grid to the bucket</h1>
 <p class="lede">Watch one centre pick. Then rotate the station to see how far the gripper must travel from a corner.</p>
 <div class="compare-station"><section>
 <h2><span>01</span> Watch the pick</h2>
 <figure class="task-clip">${filmPlayer()}</figure>
 <p>MuJoCo simulates contact along a programmed path. Blender renders the motion. This 7.2-second example illustrates the task. The class will score a trained policy in Workshop 2.</p>
 ${fromDisk?'':rights()}</section><section>
 <h2><span>02</span> Inspect the station</h2>
 <div class="turntable"><img src="assets/station.png" alt="Cutaway view of the white follower with a fixed bucket and an eight-by-eight grid.">
 ${fromDisk?`<a href="${workshopSite}#station" class="btn">Open online 3D view ↗</a>`:'<button class="btn" id="load-model">Explore in 3D <small>16 MB</small></button>'}</div>
 <div id="view-tools" aria-live="polite"></div>
 <p>The 32 mm cube starts on a grid with 30 mm spacing. Transparent walls reveal the fixed bucket, the clamps and the front camera. The wrist camera is optional.</p>
 <div class="quick-path">${link('#kit','Team kit →') }${link('assets/workshop/station.glb','3D model (GLB) ↓')}</div>
 </section></div>
 <section class="score"><div><div class="flag">Your test in Workshop 2</div><h2>20 starts, one attempt each</h2>
 <p>Every team gets the same 20 starting positions. The bucket stays fixed. Count a success only if the cube stays in the bucket after release.</p>
 <a href="#workflow/3">How will you choose 50 demonstrations? →</a></div>
 <div class="score-tool"><label for="wins">Try a score with <b id="tries">16</b> successes</label>
 <input type="range" min="0" max="20" step="1" id="wins" value="16"><output for="wins" id="rate">16 ÷ 20 × 100% = 80%</output></div></section>
 <section class="build-panel"><h2>Build the fixture</h2><p>Use the drawings for eight corner brackets and two clamps. The STEP assembly contains the fixture. The rotating model shows the robot in context. A tutor still needs to check physical fit, reach and camera coverage.</p>
 <div class="quick-path"><a href="assets/workshop/Workshop_Build.pdf">Assembly guide (PDF)</a><a href="assets/workshop/SO101_Fixture.zip" download>STEP, STL, DXF, grid and BOM (ZIP) ↓</a><a href="slides.html?intro#10">Intro · slide 10</a><a href="slides.html#10">Workshop 1 · slide 10</a></div></section>
 </div>`;
}
function bindStation(){
 for(const el of document.querySelectorAll('.task-clip video, .online-frame')) el.oncontextmenu=e=>e.preventDefault();
 const wins=document.getElementById('wins');
 if(wins)wins.oninput=()=>{
  document.getElementById('tries').textContent=wins.value;
  document.getElementById('rate').value=wins.value+' ÷ 20 × 100% = '+5*wins.value+'%';
 };
 const go=document.getElementById('load-model');
 if(!go)return;
 go.onclick=async()=>{
  const stage=go.parentElement, tools=document.getElementById('view-tools');
  const poster=stage.querySelector('img');
  go.disabled=true;go.textContent='Loading 3D…';
  const mv=document.createElement('model-viewer');
  const orbit='-158deg 51deg 94%';
  function fallback(){
   mv.remove();poster.hidden=false;go.hidden=false;go.disabled=false;go.textContent='Retry 3D';
   tools.textContent='The 3D view needs WebGL and a connection. You can still use the image or open the GLB separately.';
  }
  try{
   await import('./assets/viewer/model-viewer.min.js');
   if(!stage.isConnected)return;
   for(const [key,val] of Object.entries({'camera-controls':'','alt':'SO-101 on the challenge grid with the red cube and fixed teal bucket','touch-action':'pan-y','camera-orbit':orbit,'shadow-intensity':'.65','exposure':'0.77','interaction-prompt':'none','environment-image':'neutral','loading':'eager'}))mv.setAttribute(key,val);
   mv.addEventListener('error',fallback,{once:true});
   mv.addEventListener('load',()=>{
    go.hidden=true;poster.hidden=true;
    tools.innerHTML='<span>Drag to rotate. Pinch or scroll to zoom.</span><button>Reset view</button>';
    tools.querySelector('button').onclick=()=>{mv.cameraOrbit=orbit;mv.cameraTarget='auto auto auto';mv.fieldOfView='auto';mv.jumpCameraToGoal()};
   },{once:true});
   stage.append(mv);mv.setAttribute('src','assets/workshop/station.glb');
  }catch(e){fallback()}
 };
}
