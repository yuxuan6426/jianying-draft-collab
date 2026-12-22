"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?x.source.section+" · "+x.source.page:pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
const jd=window.PRODUCT_DATA, jy=jd.fixture;
const jySound=$("jyMedia"),jySong=$("jyOriginal"),jyScrub=$("jyScrub");
const jyTracks={
 mix:["lesson/import/mix.wav","参考混音","Full mix","同时听测试音和配乐，留意测试音刚停下时的音乐音量。","Listen to the tone and music together. Notice the level just after the tone stops."],
 activity:["lesson/import/stems/dialogue.wav","测试音","Tone","三次发声分别在 0.75–2.25、2.50–3.50 和 8.00–9.50 秒。","The three tones run from 0.75–2.25, 2.50–3.50 and 8.00–9.50 seconds."],
 bgm:["lesson/import/stems/bgm.wav","避让后配乐","Ducked music","短停顿里音乐保持低音量，长间隔中恢复。第二次避让从 7.70 秒开始。","Music stays low across the short pause and returns in the longer gap. The next dip starts at 7.70 seconds."],
 original:["lesson/opening.wav","原曲片段","Original","听未处理的前四小节，再切到避让后配乐，对照两次变化。","Hear the first four bars of the score. Switch to ducked music to compare both dips."]
};
let jyChoice="mix",jyPending=null,jyTicket=0,jyFrame,jyLastError=false;
const jyLines=[],jyKeys=[...document.querySelectorAll("[data-stem]")];
const jyMax=Math.max(...Object.values(jy.peak_amplitude).flat());
function jySvg(parent,node,attrs){
 const el=document.createElementNS("http://www.w3.org/2000/svg",node);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));
 parent.append(el);
 return el;
}
for(const button of jyKeys){
 const name=button.dataset.stem,svg=button.querySelector("svg");
 const d=jy.peak_amplitude[name].map((v,i)=>{
   const h=Math.round(29*Math.sqrt(v/jyMax)*100)/100;
   return "M"+(i*4+2)+" "+(31-h).toFixed(2)+"v"+(2*h).toFixed(2);
 }).join("");
 jySvg(svg,"path",{stroke:"currentColor","stroke-width":2,d,fill:"none"});
 jyLines.push(jySvg(svg,"line",{stroke:"#fff","stroke-width":2,x1:0,x2:0,y1:0,y2:62}));
 button.onclick=()=>jySwitch(name,jyPosition(),true);
}
function jyLabels(){
 const tr=jyTracks[jyChoice];
 msg("jyTrack",t(tr[1],tr[2]));msg("jyDescription",t(tr[3],tr[4]));
 msg("jyPlay",jySound.paused?t("▶ 播放","▶ Play"):t("Ⅱ 暂停","Ⅱ Pause"));
 msg("jyError",jyLastError?t("音频未能播放，请检查网络或重新点播放。","Audio unavailable. Check the connection or press Play to retry."):"");
 for(const button of jyKeys)toggle(button,button.dataset.stem===jyChoice);
}
function jyPosition(){return jyPending??jySound.currentTime}
function jyUpdate(){
 const at=jyPosition(),x=at*80;
 jyScrub.value=Math.round(at*1000);
 const label=at.toFixed(2).padStart(5,"0")+" / 12.00 s";
 msg("jyTime",label);
 jyScrub.setAttribute("aria-valuetext",label);
 for(const line of jyLines){
   line.setAttribute("x1",x);line.setAttribute("x2",x);
 }
}
function jyAnimate(){
 cancelAnimationFrame(jyFrame);
 jyUpdate();
 if(!jySound.paused&&!jySound.ended)jyFrame=requestAnimationFrame(jyAnimate);
}
function jyFail(err){
 if(err?.name==="AbortError")return;
 jyLastError=true;jyLabels();
}
function jySeek(time){
 jyPending=Math.min(12,Math.max(0,time));
 if(jySound.readyState>=1){
   jySound.currentTime=jyPending;
   jyPending=null;
 }
 jyUpdate();
}
function jySwitch(name,time,start){
 const ticket=++jyTicket;
 jySong.pause();jyLastError=false;
 if(name!==jyChoice||jySound.error){
   jySound.pause();jyChoice=name;
   jySound.src=jyTracks[name][0];
   jySound.load();
 }
 jySeek(time>=12&&start?0:time);
 if(start)jySound.play().catch(err=>{if(ticket===jyTicket)jyFail(err)});
 jyLabels();
}
jySound.onloadedmetadata=()=>{if(jyPending!==null)jySeek(jyPending)};
jySound.onplay=()=>{jySong.pause();jyLabels();jyAnimate()};
jySound.onpause=jySound.onended=()=>{jyLabels();jyAnimate()};
jySound.onseeked=jyUpdate;
jySound.onerror=jySong.onerror=jyFail;
jySong.onplay=()=>jySound.pause();
$("jyPlay").onclick=()=>jySound.paused?jySwitch(jyChoice,jyPosition(),true):jySound.pause();
jyScrub.oninput=()=>jySeek(Number(jyScrub.value)/1000);
jySound.volume=jySong.volume=Number($("jyVolume").value)/100;
$("jyVolume").oninput=()=>{jySound.volume=Number($("jyVolume").value)/100};
for(const btn of document.querySelectorAll("[data-audition]")){
 btn.onclick=()=>jySwitch("bgm",Number(btn.dataset.audition),true);
}
for(const btn of document.querySelectorAll("[data-bars]")){
 btn.onclick=()=>{
   jySound.pause();jyLastError=false;jyLabels();
   if(jySong.error)jySong.load();
   jySong.currentTime=Number(btn.dataset.bars);
   jySong.play().catch(jyFail);
 };
}
const jyPartNames=[
 ["钢琴主题","Piano melody"],["钢琴伴奏","Piano bed"],
 ["马林巴","Marimba"],["弦乐","Strings"]
];
const jyPartLabels=jd.tracks.map(([key,notes])=>{
 const div=add($("jyParts"),"div","","jy-part");
 const title=add(div,"b","");
 const svg=jySvg(div,"svg",{viewBox:"0 0 960 76",preserveAspectRatio:"none","aria-hidden":"true"});
 for(const [on,duration,pitch] of notes){
   jySvg(svg,"rect",{x:on*20,width:duration*20,y:(78-pitch)*1.8,height:5,fill:"currentColor"});
 }
 return title;
});
const jyChordLabel=add($("jyChords"),"b",""),jyHarm=add($("jyChords"),"div","");
for(const name of jd.chords)add(jyHarm,"span",name);

const jyEn=["First tone","Short pause","Tone returns"];
const jyRows=jy.cues.map(([a,b,text],i)=>{
 const row=add($("jyCues"),"div","","jy-cue"),top=add(row,"div","");
 const label=add(top,"label",""),count=add(top,"output","");
 count.setAttribute("aria-live","off");
 const play=add(top,"button","▶ "+(a/1000).toFixed(2)+"–"+(b/1000).toFixed(2)+" s");
 play.onclick=()=>jySwitch("mix",a/1000,true);
 const input=add(row,"input","");
 input.id=label.htmlFor="jyCue"+i;
 count.setAttribute("for",input.id);
 input.setAttribute("aria-describedby","jyFeedback");
 input.autocomplete="off";input.maxLength=256;
 input.oninput=()=>{jyEdited=true;jyPreview()};
 return {a,b,text,input,label,count,play};
});
let jyEdited=false;
function jyStamp(ms){
 return "00:00:"+Math.floor(ms/1000).toString().padStart(2,"0")+","+(ms%1000).toString().padStart(3,"0");
}
function jyPreview(){
 const bad=[];
 const srt=jyRows.map(({a,b,input,count},i)=>{
   const value=input.value.trim(),n=Array.from(value).length;
   const invalid=n===0||n>14||/[\x00-\x1f\x7f-\x9f\u2028\u2029\ud800-\udfff]/u.test(value);
   if(invalid)bad.push(i+1);
   count.textContent=n+" / 14";
   input.setAttribute("aria-invalid",String(invalid));
   return (i+1)+"\r\n"+jyStamp(a)+" --> "+jyStamp(b)+"\r\n"+value+"\r\n";
 }).join("\r\n");
 msg("jySrt",srt);
 $("jyFeedback").dataset.warning=String(Boolean(bad.length));
 msg("jyFeedback",bad.length?t("请检查第 "+bad.join("、")+" 条，输入 1 至 14 个可读字符，不含换行。","Check cue "+bad.join(", ")+". Enter 1–14 printable characters on one line."):t("三条时间码已保留。导出时去除首尾空白，使用带 BOM 的 UTF-8。","All three timings retained. Export trims outer spaces and writes UTF-8 with BOM."));
 $("jyExport").disabled=Boolean(bad.length);
 return bad.length?null:srt;
}
function jyRefresh(){
 jyRows.forEach(({input,label,play,text},i)=>{
   label.textContent=t("字幕 ","Cue ")+(i+1);
   play.setAttribute("aria-label",t("从第 "+(i+1)+" 句开始试听","Play from cue "+(i+1)));
   if(!jyEdited)input.value=t(text,jyEn[i]);
 });
 jyPreview();
}
$("jyReset").onclick=()=>{jyEdited=false;jyRefresh()};
$("jyExport").onclick=()=>{
 const srt=jyPreview();if(!srt)return;
 const blob=new Blob(["\ufeff",srt],{type:"text/plain;charset=utf-8"});
 const url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download=t("captions-zh.srt","captions-en.srt");
 document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),10000);
};
$("jyCommands").onclick=()=>take($("jyCode").textContent);
function product(){
 jyRefresh();jyLabels();jyUpdate();
 jyPartLabels.forEach((title,i)=>title.textContent=pair(jyPartNames[i]));
 jyChordLabel.textContent=t("和弦","Chords");
 msg("jyGap",jy.voice_minus_music_db[0].toFixed(2)+" dB");
 msg("jyPeak",jy.true_peak_dbtp.toFixed(2)+" dBTP");
 link($("jyHandbook"),c.repo+"/blob/main/docs/lesson"+t("",".en")+".md",t("查看逐步操作与复算方法 ↗","Step-by-step handoff and reproduction ↗"));
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
