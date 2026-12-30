/* V34: private same-origin host integration, initiated only from the existing START controls. */
(function(){
  var frame=null, timer=null, clicked=false, settled=false, startedAt=0;
  window.hrRepairIs1404=function(){
    return typeof isPS4Console==="function" && isPS4Console() &&
      typeof getPs4FwVersion==="function" && String(getPs4FwVersion())==="14.04";
  };
  function report(ok){
    if(settled)return;
    settled=true;
    if(timer!==null){clearInterval(timer);timer=null;}
    if(ok){
      if(typeof window.hrRepairProgressSuccess==="function")window.hrRepairProgressSuccess();
      if(typeof jailbreakSuccess==="function")jailbreakSuccess();
    } else {
      if(typeof window.hrRepairProgressFailure==="function")window.hrRepairProgressFailure();
    }
  }
  function observe(){
    if(settled||!frame)return;
    var doc, loc;
    try{doc=frame.contentDocument;loc=frame.contentWindow.location.pathname;}catch(e){report(false);return;}
    if(!doc||!loc)return;
    if(!clicked){
      if(loc.indexOf("/runtime-1404/index.html")===-1)return;
      var button=doc.querySelector('#btn-container button[data-payload="goldhen"]');
      var picker=doc.getElementById("picker");
      if(button&&!button.disabled&&picker&&picker.style.display!=="none"){
        clicked=true;
        if(typeof window.hrRepairProgressLog==="function")window.hrRepairProgressLog("Loading supplied exploit chain");
        button.click();
      } else if(Date.now()-startedAt>120000){
        report(false);
      }
      return;
    }
    if(loc.indexOf("/runtime-1404/load.html")===-1)return;
    var result=doc.getElementById("result"),state=doc.getElementById("state");
    if(result&&result.className==="ok"){report(true);return;}
    if(result&&result.className==="bad"){report(false);return;}
    if(doc.body&&doc.body.className==="done"){report(true);return;}
    if(doc.body&&doc.body.className==="fail"){report(false);return;}
    if(state&&typeof window.hrRepairProgressLog==="function"){
      window.hrRepairProgressLog(state.textContent);
    }
  }
  window.hrRepairStart1404=function(){
    if(!window.hrRepairIs1404()||frame||settled)return;
    if(typeof user!=="undefined")user.blockJailbreak=true;
    if(typeof autoJbInterval!=="undefined" && autoJbInterval){clearInterval(autoJbInterval);autoJbInterval=null;}
    if(typeof window.hrRepairProgressStart==="function")window.hrRepairProgressStart();
    if(typeof updateJbStats==="function")updateJbStats(1,0);
    // The original host lives in its own document, with its own original local paths.
    frame=document.createElement("iframe");
    frame.id="hr-runtime-1404";
    frame.title="HR Repair 14.04";
    frame.setAttribute("aria-hidden","true");
    frame.tabIndex=-1;
    frame.style.cssText="position:fixed;width:1px;height:1px;left:0;top:0;border:0;opacity:0;pointer-events:none;";
    startedAt=Date.now();
    frame.addEventListener("load",observe,false);
    frame.src="./runtime-1404/index.html";
    document.body.appendChild(frame);
    timer=setInterval(observe,750);
  };
})();