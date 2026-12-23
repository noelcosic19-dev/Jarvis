const KEY = "jarvis-core-v01";
const fresh = {tasks:[],events:[],notes:[],goal:{name:"",percent:0}};
let data = load();
function load(){try{return {...fresh,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{return structuredClone(fresh)}}
function save(){localStorage.setItem(KEY,JSON.stringify(data));render()}
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function go(view){document.querySelectorAll(".view").forEach(x=>x.classList.toggle("active",x.id==="view-"+view));document.querySelectorAll(".nav").forEach(x=>x.classList.toggle("active",x.dataset.view===view));$("page-title").textContent=({overview:"Übersicht",tasks:"Aufgaben",calendar:"Termine",goals:"Ziele",notes:"Notizen",assistant:"JARVIS-Assistent"})[view];}
document.querySelectorAll(".nav").forEach(b=>b.addEventListener("click",()=>go(b.dataset.view)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.goto)));
$("today").textContent=new Intl.DateTimeFormat("de-DE",{weekday:"short",day:"2-digit",month:"short",year:"numeric"}).format(new Date());
function taskHtml(t){return `<div class="item ${t.done?"done":""}"><input class="check" type="checkbox" data-task-check="${t.id}" ${t.done?"checked":""}><div class="item-main"><div class="item-title">${esc(t.name)}</div><div class="item-meta">${new Date(t.created).toLocaleDateString("de-DE")}</div></div><span class="pill ${t.priority==="Hoch"?"high":""}">${esc(t.priority)}</span><button class="delete" data-task-delete="${t.id}" aria-label="Löschen">×</button></div>`}
function eventHtml(e){return `<div class="item"><div class="item-main"><div class="item-title">${esc(e.name)}</div><div class="item-meta">${new Date(e.date).toLocaleString("de-DE")}</div></div><span class="pill">${esc(e.type)}</span><button class="delete" data-event-delete="${e.id}">×</button></div>`}
function render(){
 const done=data.tasks.filter(t=>t.done).length, open=data.tasks.length-done, pct=data.tasks.length?Math.round(done/data.tasks.length*100):0;
 $("open-count").textContent=open;$("done-count").textContent=done;$("event-count").textContent=data.events.length;$("goal-percent").textContent=(data.goal.percent||0)+"%";
 $("progress-label").textContent=pct+"%";$("progress-bar").style.width=pct+"%";$("progress-sub").textContent=`${done} von ${data.tasks.length} Aufgaben abgeschlossen`;
 $("overview-tasks").classList.toggle("empty",!open);$("overview-tasks").innerHTML=data.tasks.filter(t=>!t.done).slice(0,4).map(taskHtml).join("")||"Keine offenen Aufgaben.";
 const upcoming=[...data.events].sort((a,b)=>new Date(a.date)-new Date(b.date)).slice(0,4);
 $("overview-events").classList.toggle("empty",!upcoming.length);$("overview-events").innerHTML=upcoming.map(eventHtml).join("")||"Keine Termine geplant.";
 $("task-list").innerHTML=data.tasks.map(taskHtml).join("")||'<div class="panel empty">Noch keine Aufgaben. Füge deine erste Aufgabe hinzu.</div>';
 $("event-list").innerHTML=[...data.events].sort((a,b)=>new Date(a.date)-new Date(b.date)).map(eventHtml).join("")||'<div class="panel empty">Noch keine Termine eingetragen.</div>';
 $("goal-name").value=data.goal.name||"";$("goal-range").value=data.goal.percent||0;$("goal-value").textContent=(data.goal.percent||0)+"%";
 $("note-list").innerHTML=data.notes.map(n=>`<div class="item"><div class="item-main"><div class="item-title">${esc(n.text)}</div><div class="item-meta">${new Date(n.created).toLocaleString("de-DE")}</div></div><button class="delete" data-note-delete="${n.id}">×</button></div>`).join("")||'<div class="panel empty">Noch keine Notizen gespeichert.</div>';
}
$("task-form").addEventListener("submit",e=>{e.preventDefault();data.tasks.unshift({id:crypto.randomUUID(),name:$("task-input").value.trim(),priority:$("task-priority").value,done:false,created:Date.now()});$("task-input").value="";save()});
$("event-form").addEventListener("submit",e=>{e.preventDefault();data.events.push({id:crypto.randomUUID(),name:$("event-name").value.trim(),date:$("event-date").value,type:$("event-type").value});$("event-name").value="";save()});
$("goal-form").addEventListener("submit",e=>{e.preventDefault();data.goal={name:$("goal-name").value.trim(),percent:Number($("goal-range").value)};save()});
$("goal-range").addEventListener("input",e=>$("goal-value").textContent=e.target.value+"%");
$("note-form").addEventListener("submit",e=>{e.preventDefault();data.notes.unshift({id:crypto.randomUUID(),text:$("note-input").value.trim(),created:Date.now()});$("note-input").value="";save()});
document.addEventListener("change",e=>{if(e.target.matches("[data-task-check]")){let t=data.tasks.find(x=>x.id===e.target.dataset.taskCheck);if(t)t.done=e.target.checked;save()}});
document.addEventListener("click",e=>{let b=e.target.closest("[data-task-delete],[data-event-delete],[data-note-delete]");if(!b)return;if(b.dataset.taskDelete)data.tasks=data.tasks.filter(x=>x.id!==b.dataset.taskDelete);if(b.dataset.eventDelete)data.events=data.events.filter(x=>x.id!==b.dataset.eventDelete);if(b.dataset.noteDelete)data.notes=data.notes.filter(x=>x.id!==b.dataset.noteDelete);save()});
function addChat(text,who){const el=document.createElement("div");el.className="bubble "+who;el.innerHTML=(who==="jarvis"?"<b>JARVIS</b><br>":"")+esc(text).replace(/\n/g,"<br>");$("chat-log").append(el);$("chat-log").scrollTop=$("chat-log").scrollHeight}
function brain(raw){
 const s=raw.trim(), low=s.toLowerCase();
 if(/(zeige|liste|was sind).*(aufgaben|tasks)/i.test(low)){return data.tasks.length?`Du hast ${data.tasks.filter(t=>!t.done).length} offene und ${data.tasks.filter(t=>t.done).length} erledigte Aufgaben:\n`+data.tasks.map(t=>(t.done?"✓ ":"○ ")+t.name).join("\n"):"Du hast noch keine Aufgaben gespeichert."}
 if(/(zeige|liste).*(termine|kalender)/i.test(low)){return data.events.length?data.events.map(e=>`${e.name} — ${new Date(e.date).toLocaleString("de-DE")}`).join("\n"):"Es sind noch keine Termine eingetragen."}
 if(/fortschritt|status/i.test(low)){let d=data.tasks.filter(t=>t.done).length;return `Dein Aufgabenfortschritt liegt bei ${data.tasks.length?Math.round(d/data.tasks.length*100):0} Prozent. ${d} von ${data.tasks.length} Aufgaben sind erledigt. Dein Hauptziel steht bei ${data.goal.percent||0} Prozent.`}
 let m=s.match(/(?:erstelle|erstell|füge hinzu|neue)\s+(?:eine?\s+)?aufgabe\s+(.+)/i);
 if(m){let name=m[1].replace(/\s+mit hoher priorität/i,"").trim();let priority=/hoch|dringend|wichtig/i.test(s)?"Hoch":/niedrig/i.test(s)?"Niedrig":"Normal";data.tasks.unshift({id:crypto.randomUUID(),name,priority,done:false,created:Date.now()});save();return `Aufgabe „${name}“ wurde mit Priorität ${priority} gespeichert.`}
 m=s.match(/(?:erstelle|speichere|schreib)\s+(?:eine?\s+)?notiz\s+(.+)/i);
 if(m){data.notes.unshift({id:crypto.randomUUID(),text:m[1],created:Date.now()});save();return "Notiz wurde lokal gespeichert."}
 if(/hallo|guten tag|hi jarvis/i.test(low))return "Guten Tag. Alle lokalen Systeme sind bereit. Was möchtest du erledigen?";
 return "Diesen Befehl kenne ich in Version 0.1 noch nicht. Ich kann Aufgaben anlegen, Aufgaben und Termine anzeigen, Notizen speichern und deinen Fortschritt ausgeben. Für freie Gespräche wird später ein separates KI-Modell benötigt.";
}
$("chat-form").addEventListener("submit",e=>{e.preventDefault();let v=$("chat-input").value.trim();if(!v)return;addChat(v,"user");$("chat-input").value="";setTimeout(()=>addChat(brain(v),"jarvis"),120)});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
render();