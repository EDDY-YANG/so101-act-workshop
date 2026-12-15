// The examples mirror Start_Ubuntu.sh, Start_4090.sh and workshop/transfer.py.
function storageGuide(){
 document.title='Where your files live · SO-101 Lab';
 const files=[
  ['usb','Team USB drive','Carry this folder','SO101_ACT_Workshop/',[
   ['Start_Ubuntu.sh, Start_4090.sh, Deploy.sh','Start each task from the same folder. Leave the lesson code here.'],
   ['Runtime.tar.gz','Packed Python environment. Keep it on the drive for the next computer.'],
   ['State/ and Station/','Team, drive ID, device paths and calibration files.'],
   ['Data/team03/workshop01/','All takes, your selection and the exported dataset.'],
   ['Models/team03/','The returned policy, its processing rules and current.json.']]],
  ['laptop','Student computer','Keep a local runtime','~/.cache/so101-lab/',[
   ['Runtime/','An unpacked Python environment for teleoperation, Rerun and CPU inference. Ubuntu can reuse this on your next visit.'],
   ['What stays on the USB?','Your recordings and returned model. The launcher reads the lab scripts there. No second project folder is needed.']]],
  ['gpu','RTX 4090 computer','Train on the local SSD','~/.cache/so101-lab/',[
   ['Runtime/, gpu-…/ and vision/','The launcher runtime, the CUDA environment and the pretrained visual backbone. The tutor prepares these once per account.'],
   ['runs/…/dataset/','A working copy of the exported 50 takes. Unselected recordings stay on the USB.'],
   ['runs/…/Server/','Two Python files, session.py and policy.py, plus class.json. These keep the job independent of USB read speed.'],
   ['runs/…/model/','The saved policy stays here so a tutor can retry a failed transfer. It is not automatically deleted.']]]
 ];
 return `<article class="storage-page">
 <div class="breadcrumb">${link('#home','Workshop 1')} / File locations</div>
 <h1>Where do my files live?</h1>
 <p class="lead">Extract the SDK once, on the USB drive. Run it there at both stations. The programs look after the local copies.</p>
 ${flow(['What moves between computers?', ['laptop','Student PC','Record directly to USB'],['usb','Carry the data','50 selected takes'],['gpu','Training SSD','Train from a local copy'],['usb','Carry the model','Wait for verification'],['state','Original bench','Read the returned policy']])}
 ${say('explain','You handle one project folder. Both computers cache software, and the GPU computer keeps a recovery copy of the training job.')}
 <p>Team 03 is the example below. Your group number and drive mount path may differ.</p>
 ${files.map(([key,place,title,dir,items])=>`<section class="storage-place"><div class="storage-heading">${art(key)}<div><div class="flag">${place}</div><h2>${title}</h2><code>${dir}</code></div></div>${items.map(([path,line])=>`<div class="storage-row"><code>${path}</code><span>${line}</span></div>`).join('')}</section>`).join('')}
 ${say('pause','Keep the USB connected until the program reports USB MODEL VERIFIED and exits. Eject in Files. If copying fails, return to the same GPU account with the same drive.','Before you leave')}
 <div class="stepnav">${link('#hardware/2','Student setup')+link('#training/2','GPU training')+link('#training/5','Back at the bench')}</div></article>`;
}
