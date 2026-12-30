/* Bilingual presentation adapter; no timed or invented success. */
(function(){
 var state='idle',stage=0;
 var steps=[['Preparing','جارٍ التحضير',8],['Userland stage','مرحلة Userland',32],['Kernel stage','مرحلة Kernel',63],['Payload / verification','مرحلة التحميل والتحقق',87]];
 function all(sel){return document.querySelectorAll(sel)}
 function txt(node,sel,value){var n=node.querySelector(sel);if(n)n.textContent=value;}
 function render(){
   var panels=all('.hr-runtime-progress');
   for(var i=0;i<panels.length;i++){
     var p=panels[i];p.hidden=state==='idle';p.setAttribute('data-hr-state',state);
     if(state==='running'){var x=steps[stage];txt(p,'.hr-stage-message',x[0]);txt(p,'.hr-stage-ar',x[1]);txt(p,'.hr-stage-label','Stage '+(stage+1)+' / 4 · المرحلة '+(stage+1)+' من 4');var bar=p.querySelector('.hr-stage-fill');if(bar)bar.style.width=x[2]+'%';}
     if(state==='success'||state==='failed'){var ok=state==='success';txt(p,'.hr-result-symbol',ok?'✓':'✕');txt(p,'.hr-result-en',ok?'Jailbreak Successful':'Jailbreak Failed');txt(p,'.hr-result-ar',ok?'تمت العملية بنجاح':'فشلت العملية');}
   }
   var buttons=all('#pslogo,#click-to-start-text,#exploitRun');
   for(var j=0;j<buttons.length;j++){if(state==='idle')buttons[j].classList.remove('hr-runtime-hidden');else buttons[j].classList.add('hr-runtime-hidden');}
 }
 function start(){if(state==='running')return;state='running';stage=0;render();}
 function mark(i){if(state==='idle')start();if(state!=='running')return;stage=Math.max(stage,i);render();}
 function complete(ok){if(state==='success'||state==='failed')return;state=ok?'success':'failed';render();}
 window.hrRepairProgressStart=start;
 window.hrRepairProgressSuccess=function(){complete(true);};
 window.hrRepairProgressFailure=function(){complete(false);};
 window.hrRepairProgressLog=function(message,color){
   if(state!=='running')return;
   var s=String(message||'').toLowerCase();
   if(/checking userland|loading .*exploit chain|loading .*implementation|userland exploit/.test(s))mark(1);
   if(/starting kernel|running the kernel|kernel exploit/.test(s))mark(2);
   if(/injecting payload|sending the elf payload|payload sent|payload running|payload-loader/.test(s))mark(3);
   if(/invalid exploit chain|failed to load bundle script|script load failed|an error occured during (bad hoist|exploit setup|kernel exploit)|failed to connect to elfldr|fatal error/.test(s))complete(false);
 };
 render();
})();