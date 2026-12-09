const LETTERS=[
{ar:"ا",name:"Alif",zh:"艾利夫",connect:false},{ar:"ب",name:"Ba",zh:"巴",connect:true},
{ar:"ت",name:"Ta",zh:"塔",connect:true},{ar:"ث",name:"Tha",zh:"萨",connect:true},
{ar:"ج",name:"Jim",zh:"吉姆",connect:true},{ar:"ح",name:"Ha",zh:"哈",connect:true},
{ar:"خ",name:"Kha",zh:"哈",connect:true},{ar:"د",name:"Dal",zh:"达勒",connect:false},
{ar:"ذ",name:"Dhal",zh:"扎勒",connect:false},{ar:"ر",name:"Ra",zh:"拉",connect:false},
{ar:"ز",name:"Zay",zh:"扎伊",connect:false},{ar:"س",name:"Sin",zh:"辛",connect:true},
{ar:"ش",name:"Shin",zh:"辛",connect:true},{ar:"ص",name:"Sad",zh:"萨德",connect:true},
{ar:"ض",name:"Dad",zh:"达德",connect:true},{ar:"ط",name:"Ta",zh:"塔",connect:true},
{ar:"ظ",name:"Za",zh:"扎",connect:true},{ar:"ع",name:"Ayn",zh:"艾因",connect:true},
{ar:"غ",name:"Ghayn",zh:"盖因",connect:true},{ar:"ف",name:"Fa",zh:"法",connect:true},
{ar:"ق",name:"Qaf",zh:"卡夫",connect:true},{ar:"ك",name:"Kaf",zh:"卡夫",connect:true},
{ar:"ل",name:"Lam",zh:"拉姆",connect:true},{ar:"م",name:"Mim",zh:"米姆",connect:true},
{ar:"ن",name:"Nun",zh:"努恩",connect:true},{ar:"ه",name:"Ha",zh:"哈",connect:true},
{ar:"و",name:"Waw",zh:"瓦乌",connect:false},{ar:"ي",name:"Ya",zh:"亚",connect:true}
];
const DICTS={
letters:{name:"28个字母",words:LETTERS.map(l=>({ar:l.ar,tr:l.name,zh:l.zh}))},
greet:{name:"问候",words:[
{ar:"مرحبا",tr:"marhaban",zh:"你好"},{ar:"السلام عليكم",tr:"as-salamu alaykum",zh:"愿你平安"},
{ar:"صباح الخير",tr:"sabah al-khayr",zh:"早上好"},{ar:"مساء الخير",tr:"masa al-khayr",zh:"晚上好"},
{ar:"شكرا",tr:"shukran",zh:"谢谢"},{ar:"عفوا",tr:"afwan",zh:"不客气"},
{ar:"نعم",tr:"naam",zh:"是"},{ar:"لا",tr:"la",zh:"不"}
]},
numbers:{name:"数字",words:[
{ar:"واحد",tr:"wahid",zh:"1"},{ar:"اثنان",tr:"ithnan",zh:"2"},{ar:"ثلاثة",tr:"thalatha",zh:"3"},
{ar:"أربعة",tr:"arbaa",zh:"4"},{ar:"خمسة",tr:"khamsa",zh:"5"},{ar:"ستة",tr:"sitta",zh:"6"},
{ar:"سبعة",tr:"sabaa",zh:"7"},{ar:"ثمانية",tr:"thamaniya",zh:"8"},{ar:"تسعة",tr:"tisaa",zh:"9"},
{ar:"عشرة",tr:"ashara",zh:"10"}
]},
weekdays:{name:"星期",words:[
{ar:"الأحد",tr:"al-ahad",zh:"周日"},{ar:"الإثنين",tr:"al-ithnayn",zh:"周一"},
{ar:"الثلاثاء",tr:"ath-thalatha",zh:"周二"},{ar:"الأربعاء",tr:"al-arbi'a",zh:"周三"},
{ar:"الخميس",tr:"al-khamis",zh:"周四"},{ar:"الجمعة",tr:"al-juma",zh:"周五"},
{ar:"السبت",tr:"as-sabt",zh:"周六"}
]}
};
let currentDictKey="letters",queue=[],wordIndex=0,typed="",started=false,correctCount=0,wrongCount=0,totalChars=0,startTime=0,currentWord=null;
const el={wordDisplay:document.getElementById("word-display"),meaning:document.getElementById("meaning"),translit:document.getElementById("translit"),input:document.getElementById("hidden-input")};
function speak(t){try{const u=new SpeechSynthesisUtterance(t);u.lang="ar-SA";u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function loadErrors(){try{return JSON.parse(localStorage.getItem("ar_errors")||"[]")}catch(e){return[]}}
function saveErrors(a){localStorage.setItem("ar_errors",JSON.stringify(a.slice(0,100)))}
function addError(w){const a=loadErrors();if(!a.find(x=>x.ar===w.ar)){a.unshift(w);saveErrors(a)}}
function renderWord(){if(!currentWord)return;const target=currentWord.ar,dictation=document.getElementById("opt-dictation").checked;let html="";for(let i=0;i<target.length;i++){let cls="ch ";if(i<typed.length)cls+=typed[i]===target[i]?"correct":"wrong";else if(i===typed.length)cls+="current";else cls+="pending";html+='<span class="'+cls+'">'+(dictation&&i>=typed.length?"ـ":target[i])+"</span>"}el.wordDisplay.innerHTML=html}
function updateStats(){document.getElementById("stat-correct").textContent=correctCount;document.getElementById("stat-wrong").textContent=wrongCount;document.getElementById("stat-progress").textContent=wordIndex+"/"+queue.length;const mins=(Date.now()-startTime)/60000;document.getElementById("stat-wpm").textContent=mins>0?Math.round((totalChars/5)/mins):0}
function loadWord(){if(wordIndex>=queue.length){el.meaning.textContent="完成！";el.translit.textContent="";el.wordDisplay.innerHTML="";started=false;return}currentWord=queue[wordIndex];typed="";el.meaning.textContent=currentWord.zh||"";el.translit.textContent=currentWord.tr||"";renderWord();if(document.getElementById("opt-sound").checked)speak(currentWord.ar);updateStats()}
function initQueue(){const d=DICTS[currentDictKey];let words=[...d.words];if(document.getElementById("opt-shuffle").checked)words.sort(()=>Math.random()-.5);queue=words;wordIndex=0;correctCount=0;wrongCount=0;totalChars=0;startTime=Date.now();started=true;loadWord()}
function handleInput(char){if(!started&&char)initQueue();if(!currentWord||!started)return;const target=currentWord.ar;if(!/[\u0600-\u06FF\u0750-\u077F\s]/.test(char)&&char!==" ")return;if(char===target[typed.length]){typed+=char;totalChars++;renderWord();if(typed.length===target.length){correctCount++;wordIndex++;setTimeout(loadWord,280)}}else{wrongCount++;addError(currentWord);typed="";renderWord();el.wordDisplay.style.opacity=".4";setTimeout(()=>el.wordDisplay.style.opacity="1",120)}updateStats()}
document.getElementById("btn-start").onclick=()=>{if(!started)initQueue();else{wordIndex++;loadWord()}};
document.getElementById("btn-restart").onclick=()=>initQueue();
document.getElementById("btn-speak").onclick=()=>{if(currentWord)speak(currentWord.ar)};
document.getElementById("opt-dictation").onchange=()=>renderWord();
el.input.addEventListener("input",e=>{const v=e.target.value;e.target.value="";if(v)handleInput(v[v.length-1])});
document.addEventListener("keydown",e=>{if(e.key.length===1){e.preventDefault();handleInput(e.key)}});
const views={type:document.getElementById("type-view"),list:document.getElementById("list-view"),errors:document.getElementById("errors-view")};
document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));t.classList.add("active");Object.values(views).forEach(v=>v.classList.add("hidden"));views[t.dataset.tab].classList.remove("hidden");if(t.dataset.tab==="errors")renderErrors();if(t.dataset.tab==="type")el.input.focus()});
const grid=document.getElementById("letter-grid");
LETTERS.forEach(l=>{const d=document.createElement("div");d.className="letter-card";d.innerHTML='<div class="ar">'+l.ar+'</div><div class="nm">'+l.zh+"</div>";d.onclick=()=>{speak(l.ar);document.getElementById("modal-letter").textContent=l.ar;document.getElementById("modal-name").textContent=l.name+" · "+l.zh;document.getElementById("modal").classList.add("show")};grid.appendChild(d)});
document.getElementById("modal-close").onclick=()=>document.getElementById("modal").classList.remove("show");
document.getElementById("modal").onclick=e=>{if(e.target.id==="modal")e.target.classList.remove("show")};
function renderErrors(){const a=loadErrors();document.getElementById("error-count").textContent="("+a.length+")";const box=document.getElementById("error-list");box.innerHTML="";a.forEach(w=>{const d=document.createElement("div");d.className="dict-item";d.innerHTML='<div style="direction:rtl;font-size:1.3rem;font-family:serif">'+w.ar+'</div><div style="font-size:.8rem;color:var(--muted)">'+(w.zh||"")+"</div>";d.onclick=()=>speak(w.ar);box.appendChild(d)})}
document.getElementById("btn-clear-errors").onclick=()=>{saveErrors([]);renderErrors()};
document.getElementById("btn-practice-errors").onclick=()=>{const a=loadErrors();if(!a.length)return;queue=a;wordIndex=0;correctCount=0;wrongCount=0;totalChars=0;startTime=Date.now();started=true;document.querySelector('[data-tab="type"]').click();loadWord()};
const dictList=document.getElementById("dict-list");
Object.keys(DICTS).forEach(k=>{const d=document.createElement("div");d.className="dict-item";d.textContent=DICTS[k].name+" ("+DICTS[k].words.length+")";d.onclick=()=>{currentDictKey=k;document.getElementById("dict-panel").classList.remove("show");initQueue()};dictList.appendChild(d)});
document.getElementById("btn-dict").onclick=()=>document.getElementById("dict-panel").classList.add("show");
document.getElementById("dict-panel").onclick=e=>{if(e.target.id==="dict-panel")e.target.classList.remove("show")};
const OSK_LETTERS=[["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج"],["ش","س","ي","ب","ل","ا","ت","ن","م","ك","ط"],["ئ","ء","ؤ","ر","لا","ى","ة","و","ز","ظ"],["ذ","د"]];
const OSK_NUMBERS=[["١","٢","٣","٤","٥","٦","٧","٨","٩","٠"],["1","2","3","4","5","6","7","8","9","0"],["؟","!",".","،"],[]];
let oskMode="letters";
function buildOsk(){const rows=oskMode==="letters"?OSK_LETTERS:OSK_NUMBERS;for(let r=0;r<4;r++){const rowEl=document.querySelector('.osk-row[data-row="'+r+'"]');if(!rowEl)continue;rowEl.innerHTML="";(rows[r]||[]).forEach(k=>{const btn=document.createElement("button");btn.type="button";btn.className="osk-key";btn.textContent=k;btn.addEventListener("pointerdown",ev=>{ev.preventDefault();if(k==="لا"){handleInput("ل");handleInput("ا")}else handleInput(k)});rowEl.appendChild(btn)});if(r===3){const space=document.createElement("button");space.type="button";space.className="osk-key space special";space.textContent="空格";space.onpointerdown=ev=>{ev.preventDefault();handleInput(" ")};rowEl.appendChild(space);const skip=document.createElement("button");skip.type="button";skip.className="osk-key wide special";skip.textContent="跳过";skip.onpointerdown=ev=>{ev.preventDefault();if(started){wordIndex++;loadWord()}};rowEl.appendChild(skip)}}}
buildOsk();
document.getElementById("opt-osk").onchange=function(){document.getElementById("osk").style.display=this.checked?"block":"none"};
document.getElementById("osk-mode-letters").onclick=function(){oskMode="letters";this.classList.add("on");document.getElementById("osk-mode-numbers").classList.remove("on");buildOsk()};
document.getElementById("osk-mode-numbers").onclick=function(){oskMode="numbers";this.classList.add("on");document.getElementById("osk-mode-letters").classList.remove("on");buildOsk()};
