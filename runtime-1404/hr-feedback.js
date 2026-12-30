/* Display-only: consume existing source status, never invent an outcome or start actions. */
(function(){
 var doc=document.documentElement,en=document.getElementById("hr-feedback-en"),ar=document.getElementById("hr-feedback-ar");
 if(!en||!ar)return;
 function set(state,a,b){doc.setAttribute("data-hr-state",state);en.textContent=a;ar.textContent=b;}
 function render(){
  var result=document.getElementById("result"),body=document.body;
  if(result&&result.className==="ok" || body.className==="done"){
    set("success","Jailbreak Successful ✓","تمت العملية بنجاح");return;
  }
  if(result&&result.className==="bad" || body.className==="fail"){
    set("failed","Jailbreak Failed","فشلت العملية");return;
  }
  if(body.className==="log"){set("running","Jailbreak in progress…","الجلبريك قيد التنفيذ…");return;}
  set("running","Preparing…","جارٍ التحضير…");
 }
 render();
 if(window.MutationObserver){
  var watch=new MutationObserver(render);
  watch.observe(document.body,{attributes:true,attributeFilter:["class"]});
  var result=document.getElementById("result");
  if(result)watch.observe(result,{attributes:true,attributeFilter:["class"],childList:true,subtree:true,characterData:true});
 } else setInterval(render,1000);
})();