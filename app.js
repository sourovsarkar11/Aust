(() => {
"use strict";
const TZ="Asia/Dhaka";
const DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday"];
const DAY_INDEX={Sunday:0,Monday:1,Tuesday:2,Wednesday:3,Thursday:4,Friday:5,Saturday:6};
const SLOTS=["8:00–8:50","8:50–9:40","9:40–10:30","10:30–11:20","11:20–12:10","12:10–1:00","1:00–1:50","1:50–2:40","2:40–3:30","3:30–4:20","4:20–5:10"];
const COLORS={
 "ARC 1701":{name:"Climate and Architecture-I",bg:"#e5f1ff",border:"#b9d5f3",dot:"#7ba9dc"},
 "ARC 1002":{name:"Design Studio-II (Section B)",bg:"#ffede3",border:"#f2cdb9",dot:"#e3a17b"},
 "ARC 1922":{name:"Math",bg:"#eee9ff",border:"#d0c4f4",dot:"#9a83d9"},
 "ARC 1102":{name:"Theory of Design-II",bg:"#e8f5e8",border:"#c5dfc5",dot:"#81b783"},
 "ARC 1404":{name:"Computer Application-II (B)",bg:"#ffe8f0",border:"#f0c1d1",dot:"#d98eaa"},
 "ARC 1941":{name:"English Language Sessional",bg:"#fff5d9",border:"#ead9a5",dot:"#d2b45c"},
 "ARC 1402":{name:"Architectural Graphics-II (Section B)",bg:"#e2f5f2",border:"#b7dfd8",dot:"#65b6a9"},
 "ARC 1923":{name:"Physics",bg:"#edf0f3",border:"#d4dbe2",dot:"#9aa6b4"}
};
const ORIGINAL=[
{day:"Sunday",start:"8:50 AM",end:"10:30 AM",duration:100,code:"ARC 1701",subject:"Climate and Architecture-I",room:"Room 5B08",teachers:"Rana Das"},
{day:"Sunday",start:"2:40 PM",end:"5:10 PM",duration:150,code:"ARC 1002",subject:"Design Studio-II (Section B)",room:"3C02",teachers:"Rana Das; Tanzila Samad Chowdhury; Tansen Shangit"},
{day:"Monday",start:"1:00 PM",end:"1:50 PM",duration:50,code:"ARC 1701",subject:"Climate and Architecture-I",room:"Room 5B07",teachers:"Rana Das"},
{day:"Monday",start:"3:30 PM",end:"4:20 PM",duration:50,code:"ARC 1922",subject:"Math",room:"Room 5B08",teachers:"AS Dept. (Math.)"},
{day:"Tuesday",start:"11:20 AM",end:"1:00 PM",duration:100,code:"ARC 1002",subject:"Design Studio-II (Section B)",room:"3C02",teachers:"Rana Das; Tanzila Samad Chowdhury; Tansen Shangit"},
{day:"Tuesday",start:"2:40 PM",end:"5:10 PM",duration:150,code:"ARC 1404",subject:"Computer Application-II (B)",room:"Not specified in timetable",teachers:"Rigu Sarker; S.M. Arafat Hossain; Ishrat Momtaz Badhon"},
{day:"Wednesday",start:"8:00 AM",end:"9:40 AM",duration:100,code:"ARC 1922",subject:"Math",room:"Room 5B07",teachers:"AS Dept. (Math.)"},
{day:"Wednesday",start:"9:40 AM",end:"11:20 AM",duration:100,code:"ARC 1102",subject:"Theory of Design-II",room:"3C05",teachers:"Dr. Abontika Sara Israt"},
{day:"Wednesday",start:"2:40 PM",end:"5:10 PM",duration:150,code:"ARC 1941",subject:"English Language Sessional",room:"3C02",teachers:"A & S (Section B)"},
{day:"Thursday",start:"8:50 AM",end:"10:30 AM",duration:100,code:"ARC 1402",subject:"Architectural Graphics-II (Section B)",room:"3C02",teachers:"Naimul Aziz; Nayeem Bin Abedin; Md. Shafait Bin Alam"},
{day:"Thursday",start:"12:10 PM",end:"1:50 PM",duration:100,code:"ARC 1002",subject:"Design Studio-II (Section B)",room:"3C02",teachers:"Rana Das; Tanzila Samad Chowdhury; Tansen Shangit"},
{day:"Thursday",start:"2:40 PM",end:"3:30 PM",duration:50,code:"ARC 1102",subject:"Theory of Design-II",room:"3C05",teachers:"Dr. Abontika Sara Israt"},
{day:"Thursday",start:"3:30 PM",end:"5:10 PM",duration:100,code:"ARC 1923",subject:"Physics",room:"Room 5B08",teachers:"A & S"}
];
const SUBJECTS=[
{code:"ARC 1701",subject:"Climate and Architecture-I",location:"Room 5B08 (Sunday); Room 5B07 (Monday)",teachers:"Rana Das"},
{code:"ARC 1002",subject:"Design Studio-II (Section B)",location:"3C02",teachers:"Rana Das; Tanzila Samad Chowdhury; Tansen Shangit"},
{code:"ARC 1402",subject:"Architectural Graphics-II (Section B)",location:"3C02",teachers:"Naimul Aziz; Nayeem Bin Abedin; Md. Shafait Bin Alam"},
{code:"ARC 1922",subject:"Math",location:"Room 5B07 / Room 5B08",teachers:"AS Dept. (Math.)"},
{code:"ARC 1102",subject:"Theory of Design-II",location:"3C05",teachers:"Dr. Abontika Sara Israt"},
{code:"ARC 1404",subject:"Computer Application-II (B)",location:"Not specified in timetable",teachers:"Rigu Sarker; S.M. Arafat Hossain; Ishrat Momtaz Badhon"},
{code:"ARC 1941",subject:"English Language Sessional",location:"3C02",teachers:"A & S (Section B)"},
{code:"ARC 1923",subject:"Physics",location:"Room 5B08",teachers:"A & S"}
];
const STORE="aust-architecture-spring-2026-section-b-v1",TASK_STORE=STORE+"-tasks",NOTIFY_STORE=STORE+"-notify";
const $=id=>document.getElementById(id),esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let classes=loadClasses(),tasks=loadTasks(),lastReminderKey=localStorage.getItem(NOTIFY_STORE)||"";
let currentNext=null;
function loadClasses(){try{const v=JSON.parse(localStorage.getItem(STORE));return Array.isArray(v)?v:structuredClone(ORIGINAL)}catch{return structuredClone(ORIGINAL)}}
function loadTasks(){try{const v=JSON.parse(localStorage.getItem(TASK_STORE));return Array.isArray(v)?v:[]}catch{return []}}
function save(){localStorage.setItem(STORE,JSON.stringify(classes))}
function saveTasks(){localStorage.setItem(TASK_STORE,JSON.stringify(tasks))}
function mins(t){const m=String(t).match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);if(!m)return NaN;let h=+m[1]%12;if(m[3].toUpperCase()==="PM")h+=12;return h*60+(+m[2])}
function fmtTime(n){let h=Math.floor(n/60),m=n%60,s=h>=12?"PM":"AM";h=h%12||12;return `${h}:${String(m).padStart(2,"0")} ${s}`}
function duration(a,b){return mins(b)-mins(a)}
function from24(t){const [h,m]=t.split(":").map(Number);return fmtTime(h*60+m)}
function to24(t){const n=mins(t);return `${String(Math.floor(n/60)).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`}
function bdParts(date=new Date()){const parts=new Intl.DateTimeFormat("en-US",{timeZone:TZ,weekday:"long",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).formatToParts(date);return Object.fromEntries(parts.map(p=>[p.type,p.value]))}
function bdNow(){const p=bdParts();return {...p,minutes:+p.hour*60 + +p.minute,seconds:+p.second,weekday:p.weekday}}
function bdDateLabel(){return new Intl.DateTimeFormat("en-GB",{timeZone:TZ,weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(new Date())}
function fmtCountdown(ms){if(ms<=0)return "00:00:00";let s=Math.floor(ms/1000),d=Math.floor(s/86400);s%=86400;let h=Math.floor(s/3600);s%=3600;let m=Math.floor(s/60);s%=60;return d?`${d}d ${String(h).padStart(2,"0")}h`:`${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`}
function dateAtOffset(offset,hour,minute){const now=new Date();const p=bdParts(now);const utcGuess=new Date(Date.UTC(+p.year,+p.month-1,+p.day+offset,hour-6,minute));return utcGuess}
function dayOffset(fromDay,toDay){return (DAY_INDEX[toDay]-DAY_INDEX[fromDay]+7)%7}
function upcomingClass(now=bdNow()){
 let best=null;
 for(let offset=0;offset<=7;offset++){
  const dayIndex=(DAY_INDEX[now.weekday]+offset)%7,day=Object.keys(DAY_INDEX).find(k=>DAY_INDEX[k]===dayIndex);
  if(!DAYS.includes(day))continue;
  const dayClasses=classes.filter(c=>c.day===day).sort((a,b)=>mins(a.start)-mins(b.start));
  for(const c of dayClasses){const start=mins(c.start);if(offset===0&&start<=now.minutes)continue;const date=dateAtOffset(offset,Math.floor(start/60),start%60);return {...c,offset,at:date,delta:date.getTime()-Date.now()}}
 }
 return best;
}
function todayClasses(now=bdNow()){return classes.filter(c=>c.day===now.weekday).sort((a,b)=>mins(a.start)-mins(b.start))}
function currentClass(now=bdNow()){return todayClasses(now).find(c=>now.minutes>=mins(c.start)&&now.minutes<mins(c.end))||null}
function freeWindows(day){const list=classes.filter(c=>c.day===day).sort((a,b)=>mins(a.start)-mins(b.start));let cursor=480;const gaps=[];for(const c of list){const s=mins(c.start),e=mins(c.end);if(s>cursor)gaps.push({start:cursor,end:s});cursor=Math.max(cursor,e)}if(cursor<1030)gaps.push({start:cursor,end:1030});return gaps}
function conflictScan(){const conflicts=[];for(const day of DAYS){const list=classes.filter(c=>c.day===day).sort((a,b)=>mins(a.start)-mins(b.start));for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){if(mins(list[j].start)<mins(list[i].end)&&mins(list[i].start)<mins(list[j].end))conflicts.push({day,a:list[i],b:list[j]})}}return conflicts}
function validate(){const days=new Set(classes.map(c=>c.day)),subjects=new Set(classes.map(c=>c.code));const valid=classes.length===13&&days.size===5&&subjects.size===8&&classes.every(c=>DAYS.includes(c.day)&&duration(c.start,c.end)===Number(c.duration));return {valid,days:days.size,subjects:subjects.size}}
function notifyToast(s){const t=$("toast");t.textContent=s;t.classList.add("show");clearTimeout(notifyToast.timer);notifyToast.timer=setTimeout(()=>t.classList.remove("show"),2600)}
function switchTab(name){document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("active",b.dataset.tab===name));document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===`view-${name}`));$("crumbTab").textContent=({overview:"Overview",weekly:"Weekly Calendar",details:"Class Details",subjects:"Subjects & Teachers"})[name];$("sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"})}
function updateClock(){const now=new Date();$("bdClock").textContent=new Intl.DateTimeFormat("en-BD",{timeZone:TZ,hour:"numeric",minute:"2-digit",second:"2-digit",hour12:true}).format(now)+" · BD";const p=bdNow();$("todayDate").textContent=bdDateLabel();$("overviewDay").textContent=bdDateLabel();const hour=+p.hour;if(hour<12)$("pageGreeting").innerHTML='Good morning, <em>Architect.</em>';else if(hour<17)$("pageGreeting").innerHTML='Good afternoon, <em>Architect.</em>';else $("pageGreeting").innerHTML='Good evening, <em>Architect.</em>'}
function renderLive(){
 const now=bdNow(),live=currentClass(now),today=todayClasses(now),next=upcomingClass(now);
 const badge=$("liveBadge");badge.className="status-badge";
 if(live){badge.classList.add("live");badge.innerHTML="<i></i> LIVE NOW";$("liveSymbol").textContent="●";$("liveTitle").textContent=live.subject;$("liveDescription").textContent=`${live.code} · ${live.start} – ${live.end}`;$("liveMeta").textContent=`${live.room} · ${live.teachers}`}
 else if(today.some(c=>mins(c.start)>now.minutes)){badge.classList.add("soon");badge.innerHTML="<i></i> UPCOMING";$("liveSymbol").textContent="◷";$("liveTitle").textContent="You have a free period";const n=today.find(c=>mins(c.start)>now.minutes);$("liveDescription").textContent=`Next: ${n.subject} at ${n.start}`;$("liveMeta").textContent=`${today.length} classes scheduled today`}
 else if(today.length){badge.innerHTML="<i></i> COMPLETED";$("liveSymbol").textContent="✓";$("liveTitle").textContent="Classes finished for today";$("liveDescription").textContent="You have completed today’s scheduled classes.";$("liveMeta").textContent=`${today.length} classes attended in the timetable`}
 else{badge.innerHTML="<i></i> NO CLASSES";$("liveSymbol").textContent="☼";$("liveTitle").textContent="No classes scheduled today";$("liveDescription").textContent="Enjoy your free day or plan ahead.";$("liveMeta").textContent="Regular routine: Sunday – Thursday"}
 if(next){currentNext=next;$("nextSubject").textContent=next.subject;$("nextMeta").textContent=`${next.code} · ${next.day}${next.offset===0?"":" · "+(next.offset===1?"Tomorrow":`In ${next.offset} days`)}`;$("nextRoom").textContent=next.room;$("nextDay").textContent=`${next.start} – ${next.end}`;$("countdownValue").textContent=fmtCountdown(next.at.getTime()-Date.now())}
 else{$("nextSubject").textContent="No upcoming class";$("nextMeta").textContent="No sessions in the current routine";$("nextRoom").textContent="—";$("nextDay").textContent="—";$("countdownValue").textContent="—"}
 const windows=freeWindows(now.weekday),freeMins=windows.reduce((s,g)=>s+g.end-g.start,0),nextToday=today.find(c=>mins(c.start)>now.minutes);
 const currentGap=windows.find(g=>now.minutes>=g.start&&now.minutes<g.end);
 if(live){$("freeTitle").textContent="You’re in class";$("freeDescription").textContent=`Free time starts at ${live.end}`;$("freeUntil").textContent="In class";$("freeProgress").style.width="0%"}
 else if(currentGap&&nextToday){$("freeTitle").textContent=`${Math.floor((mins(nextToday.start)-now.minutes)/60)}h ${String((mins(nextToday.start)-now.minutes)%60).padStart(2,"0")}m available`;$("freeDescription").textContent=`Free until ${nextToday.start}`;$("freeUntil").textContent=`Next: ${nextToday.start}`;$("freeProgress").style.width=`${Math.min(100,(now.minutes-currentGap.start)/(currentGap.end-currentGap.start)*100)}%`}
 else if(currentGap&&!nextToday){$("freeTitle").textContent="Free for the rest of today";$("freeDescription").textContent="No more classes scheduled today.";$("freeUntil").textContent="Rest of day";$("freeProgress").style.width="100%"}
 else if(!today.length){$("freeTitle").textContent="A free day";$("freeDescription").textContent="No scheduled classes today.";$("freeUntil").textContent="All day";$("freeProgress").style.width="100%"}
 else{$("freeTitle").textContent="Between scheduled hours";$("freeDescription").textContent=nextToday?`Next class starts at ${nextToday.start}`:"Your scheduled classes are complete.";$("freeUntil").textContent=nextToday?`Next: ${nextToday.start}`:"Done";$("freeProgress").style.width="100%"}
 $("freeTotal").textContent=`${Math.floor(freeMins/60)}h ${freeMins%60}m total free today`;
 renderTodayAgenda(now);
}
function renderTodayAgenda(now=bdNow()){
 const list=todayClasses(now),live=currentClass(now);
 if(!list.length){$("todayAgenda").innerHTML=`<div class="empty-agenda">${DAYS.includes(now.weekday)?"No classes scheduled today. Your day is open.":"No regular classes today. The weekly routine runs Sunday to Thursday."}</div>`;return}
 $("todayAgenda").innerHTML=list.map(c=>{const state=live===c?"In progress":mins(c.end)<=now.minutes?"Completed":mins(c.start)>now.minutes?"Upcoming":"Scheduled";const col=COLORS[c.code]||{dot:"#9aa6b4"};return `<div class="agenda-row"><div class="agenda-time">${esc(c.start)}<br>to ${esc(c.end)}</div><div class="agenda-line" style="--agenda-dot:${col.dot}"></div><div class="agenda-info"><b>${esc(c.subject)}</b><small>${esc(c.code)} · ${esc(c.room)}</small></div><span class="agenda-status ${state==="In progress"?"current":state==="Completed"?"done":""}">${state}</span></div>`}).join("");
}
function renderConflicts(){const list=conflictScan(),summary=$("conflictNumber").parentElement;summary.classList.toggle("has-conflicts",list.length>0);$("conflictNumber").textContent=list.length;$("conflictTitle").textContent=list.length?"Overlapping classes found":"No conflicts detected";$("conflictDescription").textContent=list.length?"Review the overlapping entries below.":"Your class times do not overlap."; $("conflictList").innerHTML=list.map(x=>`<div>⚠ ${esc(x.day)}: ${esc(x.a.code)} (${esc(x.a.start)}–${esc(x.a.end)}) overlaps ${esc(x.b.code)} (${esc(x.b.start)}–${esc(x.b.end)}).</div>`).join("");}
function renderTasks(){const done=tasks.filter(t=>t.done).length;$("taskCount").textContent=`${tasks.length-done} active · ${done} done`;if(!tasks.length){$("taskList").innerHTML='<div class="empty-tasks">No tasks yet. Add an assignment or study reminder.</div>';return}$("taskList").innerHTML=tasks.map((t,i)=>`<div class="task-item ${t.done?"done":""}"><input type="checkbox" data-task-check="${i}" ${t.done?"checked":""}><span>${esc(t.text)}</span><small>${t.due?esc(t.due):"No due date"}</small><button class="task-delete" data-task-delete="${i}" aria-label="Delete task">×</button></div>`).join("")}
function renderLegend(){$("legend").innerHTML=Object.entries(COLORS).map(([code,c])=>`<span class="legend-item"><i style="background:${c.dot}"></i>${esc(code)}</span>`).join("")}
function slotIndex(t){const n=mins(t),starts=[480,530,580,630,680,730,780,830,880,930,980];return starts.indexOf(n)}
function endSlotIndex(t){const n=mins(t),ends=[530,580,630,680,730,780,830,880,930,980,1030];return ends.indexOf(n)}
function renderSchedule(){const grid=$("schedule");grid.innerHTML="";const first=document.createElement("div");first.className="schedule-head";first.textContent="DAY / TIME";grid.append(first);SLOTS.forEach(t=>{const e=document.createElement("div");e.className="schedule-head";e.textContent=t;grid.append(e)});DAYS.forEach((day,di)=>{const label=document.createElement("div");label.className="day-label";label.style.gridRow=di+2;label.style.gridColumn=1;label.textContent=day.toUpperCase();grid.append(label);for(let s=0;s<11;s++){const cell=document.createElement("div");cell.className="slot-cell";cell.style.gridRow=di+2;cell.style.gridColumn=s+2;grid.append(cell)}classes.filter(c=>c.day===day).forEach(c=>{const start=slotIndex(c.start),end=endSlotIndex(c.end);if(start<0||end<start)return;const col=COLORS[c.code]||{bg:"#eef1f5",border:"#d5dce6"};const block=document.createElement("button");block.type="button";block.className="class-block";block.style.gridRow=di+2;block.style.gridColumn=`${start+2} / ${end+3}`;block.style.setProperty("--block-bg",col.bg);block.style.setProperty("--block-border",col.border);block.title=`${c.day} · ${c.start}–${c.end} · ${c.subject}`;block.innerHTML=`<span class="code">${esc(c.code)}</span><span class="subject">${esc(c.subject)}</span><span class="room">${esc(c.room)}</span><span class="teacher">${esc(c.teachers)}</span>`;block.onclick=()=>openModal(c);grid.append(block)})})}
function renderDetails(){const q=$("searchInput").value.trim().toLowerCase(),day=$("dayFilter").value,subject=$("subjectFilter").value;const rows=classes.map((c,i)=>({...c,_i:i})).filter(c=>(!day||c.day===day)&&(!subject||c.code===subject)&&(!q||[c.day,c.start,c.end,c.duration,c.code,c.subject,c.room,c.teachers].join(" ").toLowerCase().includes(q)));$("detailsBody").innerHTML=rows.map(c=>`<tr><td>${esc(c.day)}</td><td>${esc(c.start)}</td><td>${esc(c.end)}</td><td>${esc(c.duration)} min</td><td><span class="code-pill">${esc(c.code)}</span></td><td><span class="subject-name">${esc(c.subject)}</span></td><td class="room-cell">${esc(c.room)}</td><td class="teacher-cell">${esc(c.teachers)}</td><td><button class="row-action" data-edit="${c._i}">Edit</button><button class="row-action delete" data-delete="${c._i}">×</button></td></tr>`).join("")||'<tr><td colspan="9" style="text-align:center;padding:28px">No matching class entries.</td></tr>';$("resultCount").textContent=`Showing ${rows.length} of ${classes.length} classes`}
function renderSubjects(){$("subjectsBody").innerHTML=SUBJECTS.map(s=>{const c=COLORS[s.code];return `<tr><td><span class="code-pill" style="background:${c.bg}">${esc(s.code)}</span></td><td>${esc(s.subject)}</td><td>${esc(s.location)}</td><td>${esc(s.teachers)}</td></tr>`}).join("");$("subjectGrid").innerHTML=SUBJECTS.map(s=>{const c=COLORS[s.code];return `<div class="subject-mini" style="--sub-bg:${c.bg};--sub-border:${c.border}"><b>${esc(s.code)}</b><span>${esc(s.subject)}</span></div>`}).join("")}
function render(){renderLegend();renderSchedule();renderDetails();renderSubjects();renderConflicts();renderTasks();validate()}
function addChat(text,who){const node=document.createElement("div");node.className=`chat-message ${who}`;if(who==="bot"){const a=document.createElement("span");a.className="chat-avatar";a.textContent="✦";node.append(a)}const p=document.createElement("p");p.textContent=text;node.append(p);$("chatLog").append(node);$("chatLog").scrollTop=$("chatLog").scrollHeight}
function dayFromQuestion(q){const pairs=[["sunday",/sunday|রবিবার/],["monday",/monday|সোমবার/],["tuesday",/tuesday|মঙ্গলবার/],["wednesday",/wednesday|বুধবার/],["thursday",/thursday|বৃহস্পতিবার/]];for(const [d,r] of pairs)if(r.test(q))return d[0].toUpperCase()+d.slice(1);if(/today|আজকে|আজকের|আজ\b/.test(q))return bdNow().weekday;if(/tomorrow|আগামীকাল/.test(q)){const p=bdNow();return Object.keys(DAY_INDEX).find(k=>DAY_INDEX[k]===(DAY_INDEX[p.weekday]+1)%7)}return null}
function answerQuestion(raw){const q=raw.toLowerCase().trim(),bang=/[\u0980-\u09FF]/.test(raw),today=bdNow(),day=dayFromQuestion(q),list=day?classes.filter(c=>c.day===day).sort((a,b)=>mins(a.start)-mins(b.start)):null,live=currentClass(today),next=upcomingClass(today);
 const subject=classes.find(c=>q.includes(c.code.toLowerCase())||q.includes(c.subject.toLowerCase())||Object.values(COLORS).some(x=>q.includes(x.name.toLowerCase())&&x.name===c.subject));
 if(/conflict|overlap|সংঘর্ষ|ওভারল্যাপ/.test(q)){const cs=conflictScan();return cs.length?`⚠ ${cs.length}টি overlapping class পাওয়া গেছে:\n`+cs.map(x=>`${x.day}: ${x.a.code} এবং ${x.b.code}`).join("\n"):(bang?"কোনো ক্লাসের সময় একে অপরের সঙ্গে overlap করছে না।":"No class-time conflicts detected. Your timetable is clear.")}
 if(/teacher|শিক্ষক|স্যার|ম্যাম|কে নেবে|কে নিবে/.test(q)){const target=subject||SUBJECTS.find(s=>q.includes(s.subject.toLowerCase())||q.includes(s.code.toLowerCase()));if(target){const s=SUBJECTS.find(x=>x.code===target.code)||target;return `${s.subject} (${s.code})\nTeacher(s): ${s.teachers}`}return bang?"কোন Subject-এর শিক্ষক জানতে চাও? Subject name বা course code লিখো.":"Which subject's teacher do you want to know? Enter a subject or course code."}
 if(/room|কোন রুম|রুম|কোথায়|কোথায়/.test(q)){if(subject){const s=SUBJECTS.find(x=>x.code===subject.code);return `${subject.subject} (${subject.code})\nRoom: ${s?.location||subject.room}`}return bang?"কোন Subject-এর room জানতে চাও?":"Which subject's room are you looking for?"}
 if(/how many|কয়টা|কতগুলো|কতটি|ক্লাস আছে|classes today/.test(q)&&day){return `${day}: ${list.length} ${bang?"টি ক্লাস":"classes"}.\n`+(list.length?list.map(c=>`${c.start}–${c.end} · ${c.code} · ${c.subject}`).join("\n"):(bang?"কোনো ক্লাস নেই।":"No classes scheduled."))}
 if(/how many|কয়টা|কতগুলো|কতটি|classes today|আজকে|আজকের/.test(q)){const a=todayClasses(today);return a.length?`${bang?"আজ":"Today"} (${today.weekday}): ${a.length} ${bang?"টি ক্লাস":"classes"}.\n`+a.map(c=>`${c.start}–${c.end} · ${c.code} · ${c.subject}`).join("\n"):(bang?"আজ কোনো ক্লাস নেই।":"No classes scheduled today.")}
 if(/next|পরের|পরবর্তী|কখন ক্লাস|ক্লাস কখন/.test(q)){return next?`${bang?"পরবর্তী ক্লাস":"Next class"}: ${next.subject} (${next.code})\n${next.day} · ${next.start}–${next.end}\n${bang?"রুম":"Room"}: ${next.room}`:(bang?"কোনো পরবর্তী ক্লাস নেই।":"No upcoming class found.")}
 if(/live|এখন ক্লাস|ক্লাস চলছে|এখন কি/.test(q)){return live?`${bang?"এখন ক্লাস চলছে":"Class in progress"}: ${live.subject} (${live.code})\n${live.start}–${live.end} · ${live.room}`:(bang?"এই মুহূর্তে কোনো ক্লাস চলছে না।":"No class is in progress right now.")}
 if(/free|ফ্রি|অবসর|খালি সময়|খালি সময়/.test(q)){const a=todayClasses(today),g=freeWindows(today.weekday),n=a.find(c=>mins(c.start)>today.minutes);if(n)return `${bang?"তুমি এখন ফ্রি":"You are currently free"} until ${n.start}.\n${bang?"পরবর্তী ক্লাস":"Next class"}: ${n.subject} (${n.code})`;return a.length? (bang?"আজকের ক্লাস শেষ। এখন বাকি দিন ফ্রি।":"Your scheduled classes are finished. You are free for the rest of today."):(bang?"আজ তোমার কোনো ক্লাস নেই।":"You have no classes scheduled today.")}
 if(day){return list.length?`${day} · ${list.length} ${bang?"টি ক্লাস":"classes"}\n`+list.map(c=>`${c.start}–${c.end} · ${c.code} · ${c.subject} · ${c.room}`).join("\n"):`${day}: ${bang?"কোনো ক্লাস নেই।":"No classes scheduled."}`}
 if(subject){const s=SUBJECTS.find(x=>x.code===subject.code);return `${subject.subject} (${subject.code})\n${bang?"শিক্ষক":"Teacher(s)"}: ${s?.teachers||subject.teachers}\n${bang?"রুম":"Room"}: ${s?.location||subject.room}`}
 if(/week|সপ্তাহ|মোট ক্লাস/.test(q)){return `${bang?"সাপ্তাহিক মোট ক্লাস":"Weekly total"}: ${classes.length}\n${DAYS.map(d=>`${d}: ${classes.filter(c=>c.day===d).length}`).join("\n")}`}
 return bang?"আমি আজকের ক্লাস, পরবর্তী ক্লাস, শিক্ষক, রুম, ফ্রি টাইম, নির্দিষ্ট দিনের রুটিন এবং class conflict সম্পর্কে উত্তর দিতে পারি। যেমন: “বুধবার কয়টা ক্লাস?”":"I can answer questions about today's classes, next class, teachers, rooms, free time, a specific day, and class conflicts. Try: “Who teaches Math?”";
}
function openModal(c=null){$("modalBackdrop").classList.add("open");$("modalTitle").textContent=c?"Edit class entry":"Add class entry";$("entryId").value=c?classes.indexOf(c):"";$("fDay").value=c?.day||"Sunday";$("fCode").value=c?.code||"";$("fSubject").value=c?.subject||"";$("fStart").value=c?to24(c.start):"08:00";$("fEnd").value=c?to24(c.end):"08:50";$("fDuration").value=c?`${c.duration} min`:"50 min";$("fRoom").value=c?.room||"";$("fTeachers").value=c?.teachers||""}
function closeModal(){$("modalBackdrop").classList.remove("open")}
function csvCell(v){return `"${String(v??"").replace(/"/g,'""')}"`}
function downloadCSV(name,rows){const blob=new Blob(["\ufeff"+rows.map(r=>r.map(csvCell).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();URL.revokeObjectURL(a.href)}
function exportDetails(){downloadCSV("AUST_Architecture_Class_Details.csv",[["Day","Start Time","End Time","Duration","Course Code","Course / Subject","Room","Teacher(s)"],...classes.map(c=>[c.day,c.start,c.end,`${c.duration} min`,c.code,c.subject,c.room,c.teachers])])}
function exportSubjects(){downloadCSV("AUST_Architecture_Subjects_Teachers.csv",[["Course Code","Subject","Room / Location","Teacher(s)"],...SUBJECTS.map(s=>[s.code,s.subject,s.location,s.teachers])])}
function maybeNotify(){if(!("Notification"in window)||Notification.permission!=="granted")return;const next=upcomingClass();if(!next||next.offset!==0)return;const minsLeft=Math.ceil((next.at.getTime()-Date.now())/60000);if(minsLeft<=10&&minsLeft>0){const key=`${bdNow().year}-${bdNow().month}-${bdNow().day}-${next.code}-${next.start}`;if(lastReminderKey!==key){new Notification("Class starting soon",{body:`${next.subject} (${next.code}) starts in ${minsLeft} minute(s). Room: ${next.room}`});lastReminderKey=key;localStorage.setItem(NOTIFY_STORE,key)}}}
function updateNotificationButton(){const enabled="Notification"in window&&Notification.permission==="granted";$("notificationDot").classList.toggle("enabled",enabled);$("notificationBtn").title=enabled?"Class reminders enabled":"Enable class reminders"}
function init(){
 document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>switchTab(b.dataset.tab)));
 document.querySelectorAll("[data-jump]").forEach(b=>b.addEventListener("click",()=>switchTab(b.dataset.jump)));
 $("menuBtn").onclick=()=>$("sidebar").classList.toggle("open");$("sidebarClose").onclick=()=>$("sidebar").classList.remove("open");
 $("addBtn").onclick=()=>openModal();$("printBtn").onclick=()=>{switchTab("weekly");window.print()};$("printCalendar").onclick=()=>window.print();$("todayFocus").onclick=()=>{const day=bdNow().weekday;if(DAYS.includes(day)){const idx=DAYS.indexOf(day);const label=document.querySelectorAll(".day-label")[idx];label?.scrollIntoView({behavior:"smooth",block:"center",inline:"center"})}else notifyToast("No regular classes today.")};
 $("searchInput").oninput=renderDetails;$("dayFilter").onchange=renderDetails;$("subjectFilter").onchange=renderDetails;$("resetFilters").onclick=()=>{$("searchInput").value="";$("dayFilter").value="";$("subjectFilter").value="";renderDetails()};
 $("detailsBody").onclick=e=>{const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");if(edit)openModal(classes[+edit.dataset.edit]);if(del){const i=+del.dataset.delete;if(confirm("Delete this class entry?")){classes.splice(i,1);save();render();renderLive();notifyToast("Class entry deleted.")}}};
 $("fStart").onchange=$("fEnd").onchange=()=>{const d=duration(from24($("fStart").value),from24($("fEnd").value));$("fDuration").value=d>0?`${d} min`:"Invalid time range"};
 $("classForm").onsubmit=e=>{e.preventDefault();const start=from24($("fStart").value),end=from24($("fEnd").value),dur=duration(start,end);if(!Number.isFinite(dur)||dur<=0){notifyToast("End time must be later than start time.");return}const c={day:$("fDay").value,start,end,duration:dur,code:$("fCode").value.trim(),subject:$("fSubject").value.trim(),room:$("fRoom").value.trim(),teachers:$("fTeachers").value.trim()};const idx=$("entryId").value,editing=idx!=="",others=classes.filter((x,i)=>!editing||i!==Number(idx));const conflict=others.find(x=>x.day===c.day&&mins(c.start)<mins(x.end)&&mins(x.start)<mins(c.end));if(conflict){notifyToast(`Conflict: overlaps ${conflict.code} (${conflict.start}–${conflict.end}).`);return}if(idx!=="")classes[+idx]=c;else classes.push(c);save();closeModal();render();renderLive();notifyToast("Class entry saved. No time conflict.")};
 $("closeModal").onclick=$("cancelModal").onclick=closeModal;$("modalBackdrop").onclick=e=>{if(e.target===$("modalBackdrop"))closeModal()};
 $("exportCsv").onclick=exportDetails;$("exportSubjects").onclick=exportSubjects;$("restoreData").onclick=()=>{if(confirm("Restore the exact original 13 class entries? Your current local edits will be replaced.")){classes=structuredClone(ORIGINAL);save();render();renderLive();notifyToast("Original timetable restored.")}};
 $("chatForm").onsubmit=e=>{e.preventDefault();const q=$("chatInput").value.trim();if(!q)return;addChat(q,"user");addChat(answerQuestion(q),"bot");$("chatInput").value=""};
 document.querySelectorAll("[data-question]").forEach(b=>b.onclick=()=>{const q=b.dataset.question;addChat(q,"user");addChat(answerQuestion(q),"bot")});
 $("taskForm").onsubmit=e=>{e.preventDefault();const text=$("taskInput").value.trim();if(!text)return;tasks.unshift({text,due:$("taskDate").value,done:false});saveTasks();renderTasks();$("taskInput").value="";$("taskDate").value="";notifyToast("Reminder added.")};
 $("taskList").onclick=e=>{const c=e.target.closest("[data-task-check]"),d=e.target.closest("[data-task-delete]");if(c){tasks[+c.dataset.taskCheck].done=c.checked;saveTasks();renderTasks()}if(d){tasks.splice(+d.dataset.taskDelete,1);saveTasks();renderTasks()}};
 $("notificationBtn").onclick=async()=>{if(!("Notification"in window)){notifyToast("This browser does not support notifications.");return}const p=await Notification.requestPermission();updateNotificationButton();notifyToast(p==="granted"?"Class reminders enabled while this page is open.": "Notification permission was not granted.")};
 render();updateClock();renderLive();updateNotificationButton();setInterval(()=>{updateClock();renderLive();maybeNotify()},1000);
}
init();
})();