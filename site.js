const dialog=document.querySelector('dialog');
const video=dialog.querySelector('video');
const sample=document.querySelector('.example video');
document.querySelector('[data-tour]').addEventListener('click',event=>{
 if(!dialog.showModal)return;
 event.preventDefault();
 sample.pause();
 dialog.showModal();
 video.play().catch(()=>{});
});
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>video.pause());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.querySelector('.requirements').addEventListener('click',()=>{document.querySelector('#requirements').open=true});
const options=[...document.querySelectorAll('.option button')], screenImage=document.querySelector('#screen');
for(const button of options)button.addEventListener('click',()=>{
 for(const option of options){
  const selected=option===button;
  option.setAttribute('aria-expanded',String(selected));
  document.getElementById(option.getAttribute('aria-controls')).hidden=!selected;
 }
 screenImage.src=button.dataset.img;
 screenImage.alt=button.textContent.trim();
});


function showRequirements(){
  const section=document.getElementById(location.hash.slice(1));
  if(section instanceof HTMLDetailsElement) section.open=true;
}
window.addEventListener('hashchange',showRequirements);
document.querySelectorAll('.platforms a').forEach(link=>link.addEventListener('click',()=>{
  document.getElementById(link.hash.slice(1)).open=true;
}));
showRequirements();
