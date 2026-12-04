(() => {
  "use strict";
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const apps = {
    files:["FILE MANAGER","▤"], editor:["TEXT EDITOR","✎"], calculator:["CALCULATOR","＋"],
    viewer:["IMAGE VIEWER","▧"], media:["MEDIA PLAYER","▶"], pdf:["PDF VIEWER","PDF"],
    settings:["SYSTEM SETTINGS","⚙"], games:["GAME CENTER","⌁"], status:["MOBILE SUIT STATUS","鉄"]
  };
  let zTop=10, windowCount=0, activeFiles=[], currentImage=null, rotation=0, zoom=1;
  const boot = () => {
    const bar=$("#bootProgress"), status=$("#bootStatus");
    const messages=["HANGAR POWER RESTORATION IN PROGRESS...","MOBILE SUIT LINK INITIALIZING...","TEKKADAN COMMAND NETWORK READY..."];
    let p=0;
    const timer=setInterval(()=>{p+=4;bar.style.width=p+"%";if(p===36)status.textContent=messages[1];if(p===72)status.textContent=messages[2];if(p>=100){clearInterval(timer);$("#bootScreen").classList.add("hidden");$("#desktop").classList.remove("hidden");}},65);
  };
  function updateClock(){const d=new Date();$("#clockTime").textContent=d.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"});$("#clockDate").textContent=d.toLocaleDateString([], {month:"short",day:"numeric",year:"numeric"});}
  function openApp(app){
    $("#startMenu").classList.add("hidden");
    if(app==="status") return createWindow(app, statusContent());
    const existing=$(`.app-window[data-app="${app}"]`);
    if(existing){existing.classList.remove("minimized");existing.style.display="flex";focusWindow(existing);return;}
    createWindow(app, appContent(app));
  }
  function createWindow(app, content){
    const win=document.createElement("section");win.className="app-window";win.dataset.app=app;win.style.zIndex=++zTop;win.style.left=(12+(windowCount%5)*5)+"%";win.style.top=(10+(windowCount%5)*4)+"%";windowCount++;
    const title=apps[app]?.[0]||"APPLICATION";
    win.innerHTML=`<div class="window-titlebar"><span class="window-title">${title} // TEKKADAN</span><div class="window-controls"><button data-action="min" title="Minimize">—</button><button data-action="max" title="Maximize">□</button><button data-action="close" title="Close">×</button></div></div><div class="window-content">${content}</div>`;
    $("#windowLayer").appendChild(win);focusWindow(win);makeDraggable(win);
    win.addEventListener("click",e=>{const action=e.target.dataset.action;if(!action)return;if(action==="close"){win.remove();updateTaskApps();}if(action==="min"){win.style.display="none";updateTaskApps();}if(action==="max")win.classList.toggle("maximized");});
    win.addEventListener("pointerdown",()=>focusWindow(win));
    updateTaskApps();return win;
  }
  function focusWindow(w){w.style.zIndex=++zTop;$$(".task-app").forEach(b=>b.classList.toggle("active",b.dataset.app===w.dataset.app));}
  function makeDraggable(win){const bar=$(".window-titlebar",win);let sx,sy,ox,oy;bar.addEventListener("pointerdown",e=>{if(e.target.closest("button")||win.classList.contains("maximized"))return;const r=win.getBoundingClientRect();sx=e.clientX;sy=e.clientY;ox=r.left;oy=r.top;bar.setPointerCapture(e.pointerId);const move=ev=>{win.style.left=Math.max(0,ox+ev.clientX-sx)+"px";win.style.top=Math.max(0,oy+ev.clientY-sy-54)+"px";};const stop=()=>{bar.removeEventListener("pointermove",move);bar.removeEventListener("pointerup",stop);};bar.addEventListener("pointermove",move);bar.addEventListener("pointerup",stop);});}
  function updateTaskApps(){const holder=$("#taskApps");holder.innerHTML="";$$(".app-window").forEach(w=>{const b=document.createElement("button");b.className="task-app";b.dataset.app=w.dataset.app;b.textContent=apps[w.dataset.app]?.[1]||"□";b.title=apps[w.dataset.app]?.[0]||w.dataset.app;b.onclick=()=>{w.style.display="flex";focusWindow(w);};holder.appendChild(b);});}
  function appContent(app){
    if(app==="files")return `<p>Browse files selected with your permission. Your files stay on your device.</p><input id="fileInput" type="file" multiple><div class="file-drop" id="fileDrop">DROP FILES HERE<br><small>Or choose files above. Folder access depends on browser support.</small></div><div id="fileList" class="file-list"></div>`;
    if(app==="editor")return `<div class="muted">LOCAL TEXT WORKSPACE • Save downloads a text file to your device.</div><input id="textFilename" value="tekkadan-notes.txt" aria-label="Filename"><textarea id="editorText" placeholder="Enter mission notes..."></textarea><button id="saveText">SAVE TEXT FILE</button><button id="openText">OPEN TEXT FILE</button><input id="textOpenInput" type="file" accept=".txt,.md,.csv,.json,text/plain" hidden>`;
    if(app==="calculator")return `<div class="calc"><div id="calcDisplay" class="calc-display">0</div><div class="calc-grid">${["C","⌫","%","÷","7","8","9","×","4","5","6","−","1","2","3","+","±","0",".","="].map(x=>`<button data-key="${x}">${x}</button>`).join("")}</div></div>`;
    if(app==="viewer")return `<p>Select an image to view it. Use zoom and rotate controls.</p><input id="imageInput" type="file" accept="image/*"><div class="media-stage" id="imageStage">IMAGE PREVIEW</div><button id="zoomOut">ZOOM −</button><button id="zoomIn">ZOOM +</button><button id="rotateImage">ROTATE 90°</button>`;
    if(app==="media")return `<p>Choose a local audio or video file. Playback happens in this browser.</p><input id="mediaInput" type="file" accept="audio/*,video/*"><div class="media-stage" id="mediaStage">MEDIA STANDBY</div>`;
    if(app==="pdf")return `<p>Select a PDF to view it locally. Browser PDF support may vary on managed devices.</p><input id="pdfInput" type="file" accept="application/pdf"><div id="pdfStage" class="media-stage">PDF DOCUMENT STANDBY</div>`;
    if(app==="settings")return `<h3>DISPLAY CONFIGURATION</h3><p>Choose an accent color:</p><div class="theme-swatches"><button class="swatch" data-color="#e23a43" style="background:#e23a43"></button><button class="swatch" data-color="#c18b42" style="background:#c18b42"></button><button class="swatch" data-color="#4b9b9a" style="background:#4b9b9a"></button></div><label><input id="motionToggle" type="checkbox" checked style="width:auto"> Enable ambient animation</label><p class="muted">Preferences are stored in this browser on this device.</p><button id="resetPrefs">RESET PREFERENCES</button><div class="status-card">BUILD VERSION: <strong>2026-12-04.1</strong><br>UPDATE CHECK: EVERY 45 SECONDS</div>`;
    if(app==="games")return `<h3>GAME CENTER</h3><p class="muted">Add your own browser game links. Links open in a new tab.</p><input id="gameName" placeholder="Game name"><input id="gameUrl" placeholder="https://username.github.io/game/"><button id="addGame">ADD GAME LINK</button><div id="gameList" class="file-list"></div>`;
    return statusContent();
  }
  function statusContent(){return `<div class="status-card"><strong>ASW-G-08 BARBATOS LUPUS REX</strong><p>UNIT STATUS: STANDBY</p><p>FRAME CONDITION: NOMINAL</p><p>NETWORK LINK: LOCAL INTERFACE</p></div><p class="muted">This is a decorative status panel, not a real mobile suit diagnostic connection.</p><button id="statusPulse">RUN SYSTEM CHECK</button><div id="statusResult"></div>`;}
  function handleFiles(files, target){activeFiles=[...files];target.innerHTML="";activeFiles.forEach(f=>{const row=document.createElement("div");row.className="file-entry";row.innerHTML=`<span>${escapeHtml(f.name)}</span><span>${formatSize(f.size)}</span>`;target.appendChild(row);});}
  function formatSize(n){return n<1024?n+" B":(n/1024).toFixed(1)+" KB";}
  function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function bindWindow(win){
    const c=$(".window-content",win);
    const by=id=>$("#"+id,c);
    if(win.dataset.app==="files"){const input=by("fileInput"),list=by("fileList"),drop=by("fileDrop");input.onchange=()=>handleFiles(input.files,list);drop.ondragover=e=>{e.preventDefault();drop.classList.add("dragging")};drop.ondragleave=()=>drop.classList.remove("dragging");drop.ondrop=e=>{e.preventDefault();drop.classList.remove("dragging");handleFiles(e.dataTransfer.files,list);};}
    if(win.dataset.app==="editor"){by("saveText").onclick=()=>{const blob=new Blob([by("editorText").value],{type:"text/plain"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=by("textFilename").value||"notes.txt";a.click();URL.revokeObjectURL(a.href);};by("openText").onclick=()=>by("textOpenInput").click();by("textOpenInput").onchange=async e=>{if(e.target.files[0])by("editorText").value=await e.target.files[0].text();};}
    if(win.dataset.app==="calculator"){let expr="";const display=by("calcDisplay");$$("[data-key]",c).forEach(b=>b.onclick=()=>{let k=b.dataset.key;if(k==="C"){expr="";display.textContent="0";return;}if(k==="⌫"){expr=expr.slice(0,-1);display.textContent=expr||"0";return;}if(k==="="){try{if(!/^[0-9+*/().%\\- ]+$/.test(expr))throw 0;expr=String(Function('"use strict";return ('+expr+')')());display.textContent=expr;}catch{display.textContent="ERROR";expr="";}return;}const map={"÷":"/","×":"*","−":"-","±":"-"};expr+=(map[k]||k);display.textContent=expr;});}
    if(win.dataset.app==="viewer"){const input=by("imageInput"),stage=by("imageStage");input.onchange=()=>{const f=input.files[0];if(!f)return;currentImage=URL.createObjectURL(f);rotation=0;zoom=1;stage.innerHTML=`<img src="${currentImage}" alt="Selected image">`;updateImage();};by("zoomIn").onclick=()=>{zoom=Math.min(zoom+.15,3);updateImage();};by("zoomOut").onclick=()=>{zoom=Math.max(zoom-.15,.3);updateImage();};by("rotateImage").onclick=()=>{rotation=(rotation+90)%360;updateImage();};}
    if(win.dataset.app==="media"){by("mediaInput").onchange=()=>{const f=by("mediaInput").files[0];if(!f)return;const url=URL.createObjectURL(f),video=f.type.startsWith("video/");by("mediaStage").innerHTML=video?`<video controls src="${url}"></video>`:`<audio controls src="${url}"></audio>`;};}
    if(win.dataset.app==="pdf"){by("pdfInput").onchange=()=>{const f=by("pdfInput").files[0];if(!f)return;by("pdfStage").innerHTML=`<iframe class="pdf-frame" title="Local PDF" src="${URL.createObjectURL(f)}"></iframe>`;};}
    if(win.dataset.app==="settings"){const saved=localStorage.getItem("barbatos-accent");if(saved)document.documentElement.style.setProperty("--red",saved);$$("[data-color]",c).forEach(b=>b.onclick=()=>{document.documentElement.style.setProperty("--red",b.dataset.color);localStorage.setItem("barbatos-accent",b.dataset.color);});const motion=by("motionToggle");motion.checked=localStorage.getItem("barbatos-motion")!=="off";motion.onchange=()=>{localStorage.setItem("barbatos-motion",motion.checked?"on":"off");document.body.classList.toggle("reduced-motion",!motion.checked);};by("resetPrefs").onclick=()=>{localStorage.removeItem("barbatos-accent");localStorage.removeItem("barbatos-motion");location.reload();};}
    if(win.dataset.app==="games"){const list=by("gameList");const render=()=>{list.innerHTML="";JSON.parse(localStorage.getItem("barbatos-games")||"[]").forEach((g,i)=>{const a=document.createElement("a");a.className="game-link";a.href=g.url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=g.name+" ↗";list.appendChild(a);});};by("addGame").onclick=()=>{const name=by("gameName").value.trim(),url=by("gameUrl").value.trim();try{const parsed=new URL(url);if(!/^https?:$/.test(parsed.protocol)||!name)throw 0;const games=JSON.parse(localStorage.getItem("barbatos-games")||"[]");games.push({name,url:parsed.href});localStorage.setItem("barbatos-games",JSON.stringify(games));render();by("gameName").value="";by("gameUrl").value="";}catch{alert("Enter a name and a valid http:// or https:// game URL.");}};render();}
    if(win.dataset.app==="status"){by("statusPulse").onclick=()=>{by("statusResult").innerHTML='<div class="status-card">LOCAL INTERFACE CHECK: <strong>COMPLETE</strong></div>';};}
  }
  function updateImage(){const img=$("#imageStage img");if(img){img.style.setProperty("--rotation",rotation+"deg");img.style.setProperty("--zoom",zoom);}}
  const originalCreateWindow=createWindow;
  createWindow=function(app,content){const w=originalCreateWindow(app,content);bindWindow(w);return w;};
  function init(){
    boot();updateClock();setInterval(updateClock,1000);
    $("#startButton").onclick=()=>$("#startMenu").classList.toggle("hidden");
    $("#mechInfoButton").onclick=()=>openApp("status");
    $("#restartButton").onclick=()=>{ $$(".app-window").forEach(w=>w.remove());updateTaskApps();$("#startMenu").classList.add("hidden");};
    $$("[data-app]").forEach(b=>b.addEventListener("click",()=>openApp(b.dataset.app)));
    document.addEventListener("click",e=>{if(!e.target.closest("#startMenu")&&!e.target.closest("#startButton"))$("#startMenu").classList.add("hidden");});
    const version=document.querySelector('meta[name="build"]')?.content||"2026-12-04.1";
    // Poll the deployed HTML without cache. Only reload when a newer build is detected.
    setInterval(async()=>{try{const url=new URL(location.href);url.searchParams.set("_version_check",Date.now());const response=await fetch(url.href,{cache:"no-store",headers:{"Cache-Control":"no-cache"}});if(!response.ok)return;const html=await response.text();const match=html.match(/<meta\s+name=["']build["']\s+content=["']([^"']+)["']/i);if(match&&match[1]!==version&&!sessionStorage.getItem("barbatos-update-reloaded")){if($$(".app-window").some(w=>w.querySelector("textarea")?.value.trim())){console.info("Update found; reload deferred to protect unsaved text.");return;}sessionStorage.setItem("barbatos-update-reloaded","1");location.reload();}}catch(e){console.info("Update check unavailable; continuing offline.",e);}},45000);
    if(localStorage.getItem("barbatos-motion")==="off")document.body.classList.add("reduced-motion");
    const style=document.createElement("style");style.textContent=".reduced-motion .smoke,.reduced-motion .hangar-light,.reduced-motion .mech-placeholder{animation:none!important}";document.head.appendChild(style);
  }
  init();
})();