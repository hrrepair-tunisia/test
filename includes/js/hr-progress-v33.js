/* HR Repair V33 presentation only. Monotonic stages, no fictitious success. */
(function(){
 var button=document.getElementById('pslogo'),label=document.getElementById('click-to-start-text');
 var indicator=document.getElementById('hr-inline-indicator'),running=document.getElementById('hr-inline-running'),fill=document.getElementById('hr-inline-fill'),symbol=document.getElementById('hr-inline-symbol');
 var main=document.querySelector('.mainContainer');
 if(!button||!label||!indicator||!running||!fill||!symbol)return;
 var state='idle',stage=0;
 var steps=[['Preparing…','جارٍ التحضير…',8],['Jailbreak in progress…','الجلبريك قيد التنفيذ…',34],['Kernel stage…','مرحلة Kernel…',64],['Verifying result…','جارٍ التحقق من النتيجة…',88]];
 function labelText(en,ar){
   label.textContent=en;
   var line=document.createElement('span');line.className='hr-inline-ar';line.setAttribute('lang','ar');line.textContent=ar;label.appendChild(line);
 }
 function render(){
   indicator.hidden=state==='idle';indicator.setAttribute('data-state',state);
   button.disabled=state!=='idle';
   if(state==='idle')return;
   button.classList.add('hr-inline-active');label.classList.add('hr-inline-text');
   button.setAttribute('aria-busy',state==='running'?'true':'false');
   if(state==='running'){
      if(main)main.classList.add('hr-inline-in-progress');running.hidden=false;symbol.hidden=true;
      labelText(steps[stage][0],steps[stage][1]);fill.style.width=steps[stage][2]+'%';
   }else{
      if(main)main.classList.remove('hr-inline-in-progress');running.hidden=true;symbol.hidden=false;
      var ok=state==='success';
      symbol.textContent=ok?'✓':'✕';
      label.classList.add(ok?'hr-inline-success':'hr-inline-failed');
      labelText(ok?'Jailbreak Successful':'Jailbreak Failed',ok?'تمت العملية بنجاح':'فشلت العملية');
   }
 }
 function start(){
   if(state!=='idle')return;
   window.hrRepairInlineActive=true;state='running';stage=0;
   if(main){main.classList.add('hr-inline-in-progress');main.scrollTop=0;}
   render();
 }
 function advance(n){if(state!=='running')return;stage=Math.max(stage,n);render();}
 function finish(ok){if(state!=='running')return;state=ok?'success':'failed';render();}
 window.hrRepairProgressStart=start;
 window.hrRepairProgressSuccess=function(){finish(true);};
 window.hrRepairProgressFailure=function(){finish(false);};
 window.hrRepairProgressLog=function(message,color){
   if(state!=='running')return;
   var s=String(message||'').toLowerCase();
   if(/checking userland|loading .*exploit chain|loading .*implementation|userland exploit/.test(s))advance(1);
   if(/starting kernel|running the kernel|kernel exploit/.test(s))advance(2);
   if(/injecting payload|sending the elf payload|payload sent|payload running|payload-loader/.test(s))advance(3);
   if(/invalid exploit chain|failed to load bundle script|script load failed|an error occured during (bad hoist|exploit setup|kernel exploit)|failed to connect to elfldr|fatal error/.test(s))finish(false);
 };
})();