"use strict";

const fs = require("fs");
const path = require("path");
const os = require("os");
const { execFileSync } = require("child_process");

const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, "data");
const EMBED_DIR = path.join(ROOT, "google_sites_embeds");

const LEVELS = [
  { key: "easy", label: "Easy Level", setCount: 15, badgeColor: "#15803d", badgeBg: "#dcfce7" },
  { key: "medium", label: "Medium Level", setCount: 5, badgeColor: "#1d4ed8", badgeBg: "#dbeafe" },
  { key: "hard", label: "Hard Level", setCount: 5, badgeColor: "#c2410c", badgeBg: "#ffedd5" },
  { key: "very_hard", label: "Very Hard Level", setCount: 5, badgeColor: "#b91c1c", badgeBg: "#fee2e2" }
];

function normalizeQuestion(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[\s\u00a0]+/g, " ")
    .replace(/[।.,?!;:'"()\[\]{}\-–—/\\]/g, "")
    .trim();
}

function checkSyntax(jsCode, label) {
  const tmpFile = path.join(os.tmpdir(), "uptgt_chk_" + Date.now() + "_" + Math.random().toString(36).slice(2) + ".js");
  fs.writeFileSync(tmpFile, jsCode, "utf8");
  try {
    execFileSync(process.execPath, ["--check", tmpFile], { stdio: "pipe" });
  } catch (err) {
    throw new Error("Syntax check failed for " + label + ": " + (err.stderr ? err.stderr.toString() : err.message));
  } finally {
    if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
  }
}

const COMPACT_CSS = `:root{--primary:#1a4b8c;--primary-dark:#103260;--primary-light:#e8f0fe;--accent:#0f766e;--bg:#f1f5f9;--card:#fff;--text:#0f172a;--muted:#475569;--border:#cbd5e1;--green:#16a34a;--green-bg:#dcfce7;--red:#dc2626;--red-bg:#fee2e2;--purple:#7c3aed;--amber-bg:#fef3c7;--gray-bg:#e2e8f0}
*{box-sizing:border-box}
body{margin:0;padding:0;background:var(--bg);color:var(--text);font-family:'Noto Sans Devanagari','Nirmala UI','Segoe UI',system-ui,sans-serif;line-height:1.55;-webkit-font-smoothing:antialiased}
.app-shell{max-width:1180px;margin:0 auto;padding:12px}
.hidden{display:none!important}
.exam-header{background:linear-gradient(135deg,var(--primary-dark),var(--primary));color:#fff;border-radius:10px;padding:14px 18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;box-shadow:0 2px 8px rgba(15,23,42,.12);margin-bottom:12px}
.exam-title-wrap h1{margin:0;font-size:1.12rem;font-weight:700;display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.exam-title-wrap p{margin:3px 0 0;font-size:.84rem;color:#dbeafe}
.lvl-badge{font-size:.76rem;font-weight:700;padding:3px 10px;border-radius:999px;display:inline-block}
.header-meta{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.candidate-pill{background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.28);padding:6px 12px;border-radius:999px;font-size:.84rem;font-weight:600}
.timer-box{background:#fff;color:var(--primary-dark);padding:6px 14px;border-radius:8px;font-weight:700;font-size:1rem;display:inline-flex;align-items:center;gap:6px;box-shadow:0 1px 4px rgba(0,0,0,.14)}
.timer-box.warning{background:var(--amber-bg);color:#92400e;border:1px solid #f59e0b}
.timer-box.danger{background:var(--red-bg);color:#991b1b;border:1px solid var(--red);animation:pulseTimer 1s infinite}
@keyframes pulseTimer{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}
.btn{border:none;border-radius:7px;padding:9px 14px;font-size:.88rem;font-weight:600;cursor:pointer;font-family:inherit;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:background-color .15s,transform .1s,opacity .15s}
.btn:active{transform:translateY(1px)}
.btn:disabled{opacity:.5;cursor:not-allowed;transform:none}
.btn-primary{background:var(--primary);color:#fff}.btn-primary:hover:not(:disabled){background:var(--primary-dark)}
.btn-success{background:var(--green);color:#fff}.btn-success:hover:not(:disabled){background:#15803d}
.btn-purple{background:var(--purple);color:#fff}.btn-purple:hover:not(:disabled){background:#6d28d9}
.btn-danger{background:var(--red);color:#fff}.btn-danger:hover:not(:disabled){background:#b91c1c}
.btn-outline{background:#fff;color:var(--text);border:1px solid var(--border)}.btn-outline:hover:not(:disabled){background:#f8fafc;border-color:#94a3b8}
.card{background:var(--card);border:1px solid var(--border);border-radius:10px;padding:18px;box-shadow:0 1px 4px rgba(15,23,42,.05)}
.intro-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:12px 0 18px}
.stat-tile{background:var(--primary-light);border:1px solid #bfdbfe;border-radius:8px;padding:11px;text-align:center}
.stat-tile .stat-val{font-size:1.2rem;font-weight:800;color:var(--primary-dark)}
.stat-tile .stat-lbl{font-size:.79rem;color:var(--muted);margin-top:2px}
.two-col-intro{display:grid;grid-template-columns:1.15fr .85fr;gap:16px;margin-bottom:16px}
.section-heading{font-size:1rem;font-weight:700;color:var(--primary-dark);margin:0 0 10px;padding-bottom:6px;border-bottom:2px solid var(--primary-light)}
.inst-list{margin:0;padding-left:18px;font-size:.89rem;color:#1e293b}
.inst-list li{margin-bottom:7px}
.legend-list{display:flex;flex-direction:column;gap:9px;font-size:.85rem}
.legend-item{display:flex;align-items:center;gap:10px}
.q-badge{width:32px;height:30px;border-radius:5px;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:.82rem;flex-shrink:0;position:relative;border:1px solid transparent}
.st-not-visited{background:var(--gray-bg);color:#334155;border-color:#cbd5e1}
.st-not-answered{background:var(--red);color:#fff;border-radius:5px 5px 12px 12px}
.st-answered{background:var(--green);color:#fff;border-radius:12px 12px 5px 5px}
.st-marked{background:var(--purple);color:#fff;border-radius:50%}
.st-answered-marked{background:var(--purple);color:#fff;border-radius:50%}
.st-answered-marked::after{content:"✓";position:absolute;bottom:-3px;right:-3px;width:14px;height:14px;background:var(--green);color:#fff;border:1.5px solid #fff;border-radius:50%;font-size:9px;line-height:11px;text-align:center;font-weight:800}
.start-box{background:#f8fafc;border:1px solid var(--border);border-radius:8px;padding:14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}
.name-input-group{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.name-input-group label{font-size:.89rem;font-weight:600}
.name-input-group input{padding:8px 12px;border:1px solid var(--border);border-radius:6px;font-size:.9rem;font-family:inherit;min-width:210px}
.agree-label{display:flex;align-items:flex-start;gap:8px;font-size:.89rem;font-weight:600;cursor:pointer;margin:8px 0}
.agree-label input{margin-top:4px;width:17px;height:17px;cursor:pointer}
.unit-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
.unit-tab{background:#fff;border:1px solid var(--border);color:var(--muted);padding:7px 13px;border-radius:7px;font-size:.84rem;font-weight:600;cursor:pointer;font-family:inherit}
.unit-tab.active{background:var(--primary);color:#fff;border-color:var(--primary)}
.cbt-workspace{display:grid;grid-template-columns:1fr 310px;gap:14px;align-items:start}
.question-panel{background:var(--card);border:1px solid var(--border);border-radius:10px;overflow:hidden;box-shadow:0 1px 4px rgba(15,23,42,.05)}
.q-topbar{background:#f8fafc;border-bottom:1px solid var(--border);padding:11px 16px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px}
.q-number-badge{font-weight:700;font-size:.97rem;color:var(--primary-dark)}
.q-unit-tag{background:var(--primary-light);color:var(--primary-dark);padding:3px 9px;border-radius:999px;font-size:.77rem;font-weight:600}
.q-marks-tag{font-size:.79rem;font-weight:700;color:var(--accent);background:#ccfbf1;padding:3px 9px;border-radius:999px}
.q-body{padding:18px 18px 10px}
.q-text{font-size:1.02rem;font-weight:600;color:var(--text);margin:0 0 16px;white-space:pre-line}
.options-list{display:flex;flex-direction:column;gap:10px}
.option-card{border:1.5px solid var(--border);border-radius:8px;padding:11px 14px;display:flex;align-items:flex-start;gap:10px;cursor:pointer;transition:border-color .15s,background-color .15s;background:#fff}
.option-card:hover{border-color:var(--primary);background:#f8fafc}
.option-card.selected{border-color:var(--primary);background:var(--primary-light)}
.option-card input[type=radio]{margin-top:4px;width:17px;height:17px;accent-color:var(--primary);cursor:pointer;flex-shrink:0}
.option-label-key{font-weight:700;color:var(--primary-dark);min-width:26px}
.q-actions{background:#f8fafc;border-top:1px solid var(--border);padding:12px 16px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-top:14px}
.q-actions-left,.q-actions-right{display:flex;flex-wrap:wrap;gap:8px}
.palette-panel{background:var(--card);border:1px solid var(--border);border-radius:10px;padding:14px;box-shadow:0 1px 4px rgba(15,23,42,.05)}
.palette-title{font-size:.94rem;font-weight:700;color:var(--primary-dark);margin:0 0 10px;padding-bottom:6px;border-bottom:1px solid var(--border)}
.palette-counts{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:12px;font-size:.77rem}
.p-count-box{display:flex;align-items:center;gap:6px;background:#f8fafc;padding:5px 7px;border-radius:6px;border:1px solid #e2e8f0}
.p-count-num{width:22px;height:22px;font-size:.74rem}
.palette-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:14px}
.p-btn{height:36px;width:100%;cursor:pointer;font-family:inherit;transition:transform .1s}
.p-btn:hover{transform:translateY(-1px)}
.p-btn.current-q{outline:2.5px solid #0f172a;outline-offset:2px}
.result-hero{display:grid;grid-template-columns:1.1fr 1.9fr;gap:16px;margin-bottom:16px}
.score-box{background:linear-gradient(145deg,var(--primary-dark),var(--primary));color:#fff;border-radius:10px;padding:20px;text-align:center;display:flex;flex-direction:column;justify-content:center}
.score-big{font-size:2.4rem;font-weight:800;line-height:1.1}
.score-sub{font-size:.9rem;color:#dbeafe;margin-top:4px}
.remark-pill{display:inline-block;margin:12px auto 0;padding:5px 12px;border-radius:999px;font-size:.84rem;font-weight:700;background:rgba(255,255,255,.2);color:#fff}
.metrics-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.metric-card{border:1px solid var(--border);border-radius:8px;padding:11px;background:#fff;text-align:center}
.metric-val{font-size:1.3rem;font-weight:800}
.metric-lbl{font-size:.79rem;color:var(--muted)}
.unit-table{width:100%;border-collapse:collapse;font-size:.86rem;margin-top:8px}
.unit-table th,.unit-table td{border:1px solid var(--border);padding:8px 10px;text-align:center}
.unit-table th{background:#f8fafc;color:var(--primary-dark);font-weight:700}
.unit-table td:first-child,.unit-table th:first-child{text-align:left}
.review-toolbar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin:14px 0 12px}
.filter-pills{display:flex;flex-wrap:wrap;gap:8px}
.filter-pill{border:1px solid var(--border);background:#fff;color:var(--text);border-radius:999px;padding:6px 14px;font-size:.84rem;font-weight:600;cursor:pointer;font-family:inherit}
.filter-pill.active{background:var(--primary);color:#fff;border-color:var(--primary)}
.review-card{background:#fff;border:1px solid var(--border);border-radius:10px;padding:15px;margin-bottom:12px}
.review-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}
.rev-q-text{font-weight:700;margin-bottom:8px;white-space:pre-line}
.status-chip{padding:3px 10px;border-radius:999px;font-size:.77rem;font-weight:700}
.chip-correct{background:var(--green-bg);color:#166534}
.chip-wrong{background:var(--red-bg);color:#991b1b}
.chip-skip{background:var(--gray-bg);color:#334155}
.rev-options{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}
.rev-opt{border:1px solid var(--border);border-radius:6px;padding:8px 10px;font-size:.87rem;background:#fff}
.rev-opt.is-correct{background:var(--green-bg);border-color:var(--green);color:#14532d;font-weight:600}
.rev-opt.is-wrong{background:var(--red-bg);border-color:var(--red);color:#7f1d1d;font-weight:600}
.exp-box{background:#f8fafc;border-left:4px solid var(--primary);padding:10px 12px;border-radius:0 6px 6px 0;font-size:.87rem;color:#1e293b;white-space:pre-line}
.modal-backdrop{position:fixed;inset:0;background:rgba(15,23,42,.58);display:flex;align-items:center;justify-content:center;padding:16px;z-index:1000}
.modal-box{background:#fff;border-radius:12px;max-width:460px;width:100%;padding:20px;box-shadow:0 12px 32px rgba(15,23,42,.25)}
.modal-box h3{margin:0 0 10px;font-size:1.08rem;color:var(--primary-dark)}
.modal-stats{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0 16px;font-size:.87rem}
.modal-stat-row{background:#f8fafc;border:1px solid var(--border);border-radius:6px;padding:8px 10px}
.modal-actions{display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap}
@media(max-width:860px){.intro-grid{grid-template-columns:repeat(2,1fr)}.two-col-intro,.cbt-workspace,.result-hero,.rev-options{grid-template-columns:1fr}}
@media(max-width:520px){.metrics-grid{grid-template-columns:repeat(2,1fr)}.q-actions{flex-direction:column;align-items:stretch}.q-actions-left,.q-actions-right{width:100%}.q-actions .btn{flex:1}}
@media print{body{background:#fff}.no-print{display:none!important}.card,.review-card{box-shadow:none;break-inside:avoid}}`;

function buildStandaloneHtml(setObj, levelMeta) {
  const escapedTitle = setObj.title.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const jsPayload = JSON.stringify(setObj.questions);

  const inlineJs = `(function(){
"use strict";
var UNIT_NAMES={1:"इकाई 1: समसामयिक घटनाएँ",2:"इकाई 2: इतिहास, संविधान, अर्थव्यवस्था व भूगोल",3:"इकाई 3: सामान्य विज्ञान, स्वास्थ्य, ICT व शिक्षा तकनीक"};
var OPT_KEYS=["A","B","C","D"];
var TOTAL_SECONDS=30*60;
var QUESTIONS=${jsPayload};
var state={candidateName:"अभ्यर्थी",currentIdx:0,answers:[],visited:[],marked:[],secondsLeft:TOTAL_SECONDS,timerId:null,submitted:false,timeUp:false,filter:"all"};
var el=function(id){return document.getElementById(id)};
var screenIntro=el("screenIntro"),screenExam=el("screenExam"),screenResult=el("screenResult"),hdrCandidate=el("hdrCandidate"),hdrTimer=el("hdrTimer"),hdrSubmitBtn=el("hdrSubmitBtn"),candidateNameInput=el("candidateNameInput"),agreeCheckbox=el("agreeCheckbox"),startExamBtn=el("startExamBtn"),unitTabs=el("unitTabs"),qNumberBadge=el("qNumberBadge"),qUnitTag=el("qUnitTag"),qText=el("qText"),optionsContainer=el("optionsContainer"),prevBtn=el("prevBtn"),clearBtn=el("clearBtn"),markNextBtn=el("markNextBtn"),saveNextBtn=el("saveNextBtn"),cntAnswered=el("cntAnswered"),cntNotAnswered=el("cntNotAnswered"),cntMarked=el("cntMarked"),cntNotVisited=el("cntNotVisited"),paletteGrid=el("paletteGrid"),paletteSubmitBtn=el("paletteSubmitBtn"),submitModal=el("submitModal"),modAnswered=el("modAnswered"),modUnattempted=el("modUnattempted"),modMarked=el("modMarked"),modTimeLeft=el("modTimeLeft"),cancelSubmitBtn=el("cancelSubmitBtn"),confirmSubmitBtn=el("confirmSubmitBtn"),timeUpBanner=el("timeUpBanner"),resCandidateLine=el("resCandidateLine"),resScoreBig=el("resScoreBig"),resPercentSub=el("resPercentSub"),resRemarkPill=el("resRemarkPill"),mCorrect=el("mCorrect"),mWrong=el("mWrong"),mSkipped=el("mSkipped"),mAttempted=el("mAttempted"),mAccuracy=el("mAccuracy"),mTimeTaken=el("mTimeTaken"),unitResultBody=el("unitResultBody"),filterPills=el("filterPills"),solutionsContainer=el("solutionsContainer"),printResultBtn=el("printResultBtn"),retakeBtn=el("retakeBtn");
function pad2(n){return n<10?"0"+n:String(n)}
function formatTime(s){var x=Math.max(0,s);return pad2(Math.floor(x/60))+":"+pad2(x%60)}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}
function resetState(){var n=QUESTIONS.length;state.currentIdx=0;state.answers=new Array(n);state.visited=new Array(n);state.marked=new Array(n);for(var i=0;i<n;i++){state.answers[i]=null;state.visited[i]=false;state.marked[i]=false}state.secondsLeft=TOTAL_SECONDS;state.submitted=false;state.timeUp=false;state.filter="all";if(state.timerId!==null){clearInterval(state.timerId);state.timerId=null}}
function stCls(i){if(!state.visited[i])return"st-not-visited";var a=state.answers[i]!==null,m=state.marked[i];if(a&&m)return"st-answered-marked";if(m)return"st-marked";if(a)return"st-answered";return"st-not-answered"}
function renderPalette(){var a=0,na=0,m=0,nv=0,html="";for(var i=0;i<QUESTIONS.length;i++){var hasA=state.answers[i]!==null,isM=state.marked[i],isV=state.visited[i];if(!isV)nv++;else if(hasA&&!isM)a++;else if(isM)m++;else na++;html+='<button type="button" class="q-badge p-btn '+stCls(i)+(i===state.currentIdx?" current-q":"")+'" data-qidx="'+i+'">'+(i+1)+"</button>"}cntAnswered.textContent=a;cntNotAnswered.textContent=na;cntMarked.textContent=m;cntNotVisited.textContent=nv;paletteGrid.innerHTML=html}
function renderQuestion(){var idx=state.currentIdx;state.visited[idx]=true;var item=QUESTIONS[idx];qNumberBadge.textContent="प्रश्न "+(idx+1)+" / "+QUESTIONS.length;qUnitTag.textContent=UNIT_NAMES[item.unit];qText.textContent=(idx+1)+". "+item.q;var btns=unitTabs.querySelectorAll(".unit-tab");for(var t=0;t<btns.length;t++){btns[t].classList.toggle("active",Number(btns[t].getAttribute("data-unit"))===item.unit)}var sel=state.answers[idx],oh="";for(var i=0;i<item.opts.length;i++){var isS=sel===i;oh+='<label class="option-card'+(isS?" selected":"")+'"><input type="radio" name="cbtOption" value="'+i+'"'+(isS?" checked":"")+'><span class="option-label-key">('+OPT_KEYS[i]+")</span><span>"+esc(item.opts[i])+"</span></label>"}optionsContainer.innerHTML=oh;prevBtn.disabled=idx===0;saveNextBtn.textContent=idx===QUESTIONS.length-1?"सहेजें (Save Last)":"सहेजें व अगला (Save & Next) ▶";renderPalette()}
function updateTimer(){hdrTimer.textContent="⏱ "+formatTime(state.secondsLeft);hdrTimer.classList.remove("warning","danger");if(state.secondsLeft<=120)hdrTimer.classList.add("danger");else if(state.secondsLeft<=300)hdrTimer.classList.add("warning")}
function startTimer(){updateTimer();state.timerId=setInterval(function(){state.secondsLeft--;if(state.secondsLeft<=0){state.secondsLeft=0;updateTimer();clearInterval(state.timerId);state.timerId=null;state.timeUp=true;finalizeExam();return}updateTimer()},1000)}
function openSubmitModal(){var a=0,m=0;for(var i=0;i<QUESTIONS.length;i++){if(state.answers[i]!==null)a++;if(state.marked[i])m++}modAnswered.textContent=a;modUnattempted.textContent=QUESTIONS.length-a;modMarked.textContent=m;modTimeLeft.textContent=formatTime(state.secondsLeft);submitModal.classList.remove("hidden")}
function closeSubmitModal(){submitModal.classList.add("hidden")}
function finalizeExam(){if(state.submitted)return;state.submitted=true;closeSubmitModal();if(state.timerId!==null){clearInterval(state.timerId);state.timerId=null}screenExam.classList.add("hidden");hdrTimer.classList.add("hidden");hdrSubmitBtn.classList.add("hidden");screenResult.classList.remove("hidden");timeUpBanner.classList.toggle("hidden",!state.timeUp);renderResults();window.scrollTo({top:0,behavior:"smooth"})}
function renderResults(){var c=0,w=0,sk=0,us={1:{name:"इकाई 1: समसामयिक घटनाएँ",total:0,correct:0,wrong:0,skipped:0},2:{name:"इकाई 2: इतिहास, संविधान, अर्थव्यवस्था व भूगोल",total:0,correct:0,wrong:0,skipped:0},3:{name:"इकाई 3: विज्ञान, स्वास्थ्य, ICT व शिक्षा तकनीक",total:0,correct:0,wrong:0,skipped:0}};for(var i=0;i<QUESTIONS.length;i++){var it=QUESTIONS[i],ua=state.answers[i],st=us[it.unit];st.total++;if(ua===null){sk++;st.skipped++}else if(ua===it.ans){c++;st.correct++}else{w++;st.wrong++}}var sc=c*3-w,mx=QUESTIONS.length*3,pct=((sc/mx)*100).toFixed(1),att=c+w,acc=att>0?((c/att)*100).toFixed(1):"0.0",tu=formatTime(TOTAL_SECONDS-state.secondsLeft);resCandidateLine.textContent="अभ्यर्थी: "+state.candidateName+" | ${escapedTitle}";resScoreBig.textContent=sc+" / "+mx;resPercentSub.textContent="प्रतिशत: "+pct+"% | समय लिया: "+tu;resRemarkPill.textContent=sc>=70?"🌟 उत्कृष्ट प्रदर्शन (Top Scorer ज़ोन)":(sc>=55?"👍 अच्छी तैयारी (थोड़ा और अभ्यास करें)":"📘 और रिवीजन की आवश्यकता है");mCorrect.textContent=c;mWrong.textContent=w;mSkipped.textContent=sk;mAttempted.textContent=att+" / "+QUESTIONS.length;mAccuracy.textContent=acc+"%";mTimeTaken.textContent=tu;var th="";for(var u=1;u<=3;u++){var s=us[u],usc=s.correct*3-s.wrong;th+="<tr><td>"+s.name+"</td><td>"+s.total+'</td><td style="color:var(--green);font-weight:700;">'+s.correct+'</td><td style="color:var(--red);font-weight:700;">'+s.wrong+"</td><td>"+s.skipped+"</td><td><strong>"+usc+" / "+(s.total*3)+"</strong></td></tr>"}unitResultBody.innerHTML=th;var ps=filterPills.querySelectorAll(".filter-pill");for(var p=0;p<ps.length;p++){var f=ps[p].getAttribute("data-filter");if(f==="all")ps[p].textContent="सभी ("+QUESTIONS.length+")";if(f==="correct")ps[p].textContent="सही ("+c+")";if(f==="wrong")ps[p].textContent="गलत ("+w+")";if(f==="skip")ps[p].textContent="छोड़े गए ("+sk+")"}renderSolutions()}
function renderSolutions(){var html="",shown=0;for(var i=0;i<QUESTIONS.length;i++){var it=QUESTIONS[i],ua=state.answers[i],st=ua===null?"skip":(ua===it.ans?"correct":"wrong");if(state.filter!=="all"&&state.filter!==st)continue;shown++;var cc=st==="correct"?"chip-correct":(st==="wrong"?"chip-wrong":"chip-skip"),ct=st==="correct"?"सही उत्तर (+3)":(st==="wrong"?"गलत उत्तर (−1)":"छोड़ा गया (0)");html+='<div class="review-card"><div class="review-head"><span class="q-unit-tag">'+UNIT_NAMES[it.unit]+'</span><span class="status-chip '+cc+'">'+ct+'</span></div><div class="rev-q-text">'+(i+1)+". "+esc(it.q)+'</div><div class="rev-options">';for(var k=0;k<it.opts.length;k++){var oc="rev-opt",tg="";if(k===it.ans){oc+=" is-correct";tg=" ✓ [सही]"}else if(ua===k&&ua!==it.ans){oc+=" is-wrong";tg=" ✗ [आपका]"}html+='<div class="'+oc+'"><strong>('+OPT_KEYS[k]+")</strong> "+esc(it.opts[k])+tg+"</div>"}html+='</div><div class="exp-box"><strong>व्याख्या:</strong> '+esc(it.exp)+"</div></div>"}solutionsContainer.innerHTML=shown?html:'<p style="text-align:center;color:var(--muted);padding:20px;">इस श्रेणी में कोई प्रश्न नहीं है।</p>'}
agreeCheckbox.addEventListener("change",function(){startExamBtn.disabled=!agreeCheckbox.checked});
startExamBtn.addEventListener("click",function(){resetState();var rn=candidateNameInput.value.trim();state.candidateName=rn?rn:"अभ्यर्थी";hdrCandidate.textContent="अभ्यर्थी: "+state.candidateName;hdrCandidate.classList.remove("hidden");hdrTimer.classList.remove("hidden");hdrSubmitBtn.classList.remove("hidden");screenIntro.classList.add("hidden");screenResult.classList.add("hidden");screenExam.classList.remove("hidden");renderQuestion();startTimer();window.scrollTo({top:0,behavior:"smooth"})});
optionsContainer.addEventListener("change",function(e){if(e.target&&e.target.name==="cbtOption"){state.answers[state.currentIdx]=Number(e.target.value);var cs=optionsContainer.querySelectorAll(".option-card");for(var i=0;i<cs.length;i++)cs[i].classList.toggle("selected",i===state.answers[state.currentIdx]);renderPalette()}});
prevBtn.addEventListener("click",function(){if(state.currentIdx>0){state.currentIdx--;renderQuestion()}});
clearBtn.addEventListener("click",function(){state.answers[state.currentIdx]=null;state.marked[state.currentIdx]=false;renderQuestion()});
markNextBtn.addEventListener("click",function(){state.marked[state.currentIdx]=true;if(state.currentIdx<QUESTIONS.length-1)state.currentIdx++;renderQuestion()});
saveNextBtn.addEventListener("click",function(){if(state.answers[state.currentIdx]!==null)state.marked[state.currentIdx]=false;if(state.currentIdx<QUESTIONS.length-1)state.currentIdx++;renderQuestion()});
paletteGrid.addEventListener("click",function(e){var b=e.target.closest("[data-qidx]");if(b){state.currentIdx=Number(b.getAttribute("data-qidx"));renderQuestion()}});
unitTabs.addEventListener("click",function(e){var t=e.target.closest("[data-unit]");if(!t)return;var u=Number(t.getAttribute("data-unit"));for(var i=0;i<QUESTIONS.length;i++){if(QUESTIONS[i].unit===u){state.currentIdx=i;renderQuestion();break}}});
hdrSubmitBtn.addEventListener("click",openSubmitModal);
paletteSubmitBtn.addEventListener("click",openSubmitModal);
cancelSubmitBtn.addEventListener("click",closeSubmitModal);
confirmSubmitBtn.addEventListener("click",finalizeExam);
filterPills.addEventListener("click",function(e){var p=e.target.closest("[data-filter]");if(!p)return;state.filter=p.getAttribute("data-filter");var a=filterPills.querySelectorAll(".filter-pill");for(var i=0;i<a.length;i++)a[i].classList.toggle("active",a[i]===p);renderSolutions()});
printResultBtn.addEventListener("click",function(){window.print()});
retakeBtn.addEventListener("click",function(){resetState();screenResult.classList.add("hidden");hdrCandidate.classList.add("hidden");hdrTimer.classList.add("hidden");hdrSubmitBtn.classList.add("hidden");screenIntro.classList.remove("hidden");agreeCheckbox.checked=false;startExamBtn.disabled=true;window.scrollTo({top:0,behavior:"smooth"})});
})();`;

  checkSyntax(inlineJs, `${setObj.level}_set_${setObj.setNumber}.html`);

  return `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>UP TGT 2026 — ${escapedTitle}</title>
<style>${COMPACT_CSS}</style>
</head>
<body>
<div class="app-shell">
<header class="exam-header">
<div class="exam-title-wrap">
<h1>UP TGT 2026 (Advt. 07/2026) — ${escapedTitle} <span class="lvl-badge" style="background:${levelMeta.badgeBg};color:${levelMeta.badgeColor}">${levelMeta.label}</span></h1>
<p>उत्तर प्रदेश शिक्षा सेवा चयन आयोग (UPESSC) GS &amp; GK ऑनलाइन CBT अभ्यास परीक्षा</p>
</div>
<div class="header-meta">
<span id="hdrCandidate" class="candidate-pill hidden">अभ्यर्थी: अतिथि</span>
<span id="hdrTimer" class="timer-box hidden">⏱ 30:00</span>
<button id="hdrSubmitBtn" type="button" class="btn btn-danger hidden no-print">Submit Test</button>
</div>
</header>
<section id="screenIntro" class="card">
<div class="intro-grid">
<div class="stat-tile"><div class="stat-val">30 प्रश्न</div><div class="stat-lbl">कुल बहुविकल्पीय प्रश्न</div></div>
<div class="stat-tile"><div class="stat-val">90 अंक</div><div class="stat-lbl">अधिकतम अंक</div></div>
<div class="stat-tile"><div class="stat-val">30 मिनट</div><div class="stat-lbl">सुझाया गया समय</div></div>
<div class="stat-tile"><div class="stat-val">+3 / −1</div><div class="stat-lbl">1/3 Negative Marking</div></div>
</div>
<div class="two-col-intro">
<div>
<h2 class="section-heading">परीक्षा के महत्वपूर्ण निर्देश (Instructions)</h2>
<ul class="inst-list">
<li><strong>सिलेबस विभाजन:</strong> इकाई 1: समसामयिक घटनाएँ (1–8), इकाई 2: इतिहास/संविधान/अर्थव्यवस्था/भूगोल (9–20), इकाई 3: विज्ञान/स्वास्थ्य/ICT व शिक्षा तकनीक (21–30)।</li>
<li><strong>मार्किंग नियम:</strong> सही उत्तर पर <strong>+3 अंक</strong> और गलत उत्तर पर <strong>−1 अंक</strong> काटा जाएगा। अनुत्तरित प्रश्न के 0 अंक होंगे।</li>
<li><strong>समीक्षा नियम:</strong> उत्तर चुनकर <em>"Mark for Review &amp; Next"</em> करने पर वह मूल्यांकन में गिना जाएगा।</li>
<li><strong>ऑटो-सबमिट:</strong> 30:00 मिनट पूरे होने पर परीक्षा स्वतः सबमिट होकर विस्तृत व्याख्या दिखाएगी।</li>
</ul>
</div>
<div>
<h2 class="section-heading">प्रश्न पैलेट संकेत (CBT Color Legend)</h2>
<div class="legend-list">
<div class="legend-item"><span class="q-badge st-not-visited">1</span><span><strong>Not Visited:</strong> प्रश्न अभी नहीं देखा है।</span></div>
<div class="legend-item"><span class="q-badge st-not-answered">2</span><span><strong>Not Answered:</strong> देखा है पर उत्तर नहीं दिया।</span></div>
<div class="legend-item"><span class="q-badge st-answered">3</span><span><strong>Answered:</strong> उत्तर सहेज दिया है।</span></div>
<div class="legend-item"><span class="q-badge st-marked">4</span><span><strong>Marked for Review:</strong> बिना उत्तर समीक्षा चिह्नित।</span></div>
<div class="legend-item"><span class="q-badge st-answered-marked">5</span><span><strong>Answered &amp; Marked:</strong> उत्तर सहित समीक्षा चिह्नित (मान्य)।</span></div>
</div>
</div>
</div>
<div class="start-box">
<div class="name-input-group"><label for="candidateNameInput">अभ्यर्थी का नाम (वैकल्पिक):</label><input id="candidateNameInput" type="text" maxlength="40" placeholder="अपना नाम लिखें"></div>
<div><label class="agree-label"><input id="agreeCheckbox" type="checkbox"><span>मैंने सभी निर्देश व निगेटिव मार्किंग (+3 / −1) के नियम पढ़ लिए हैं।</span></label></div>
<button id="startExamBtn" type="button" class="btn btn-success" disabled>परीक्षा शुरू करें (Start CBT Test) ▶</button>
</div>
</section>
<section id="screenExam" class="hidden">
<div class="unit-tabs" id="unitTabs">
<button type="button" class="unit-tab active" data-unit="1">इकाई 1: समसामयिक (1–8)</button>
<button type="button" class="unit-tab" data-unit="2">इकाई 2: इतिहास/संविधान/भूगोल (9–20)</button>
<button type="button" class="unit-tab" data-unit="3">इकाई 3: विज्ञान/स्वास्थ्य/ICT (21–30)</button>
</div>
<div class="cbt-workspace">
<div class="question-panel">
<div class="q-topbar">
<div><span id="qNumberBadge" class="q-number-badge">प्रश्न 1 / 30</span> <span id="qUnitTag" class="q-unit-tag">इकाई 1</span></div>
<span class="q-marks-tag">सही: +3.0 | गलत: −1.0</span>
</div>
<div class="q-body"><p id="qText" class="q-text"></p><div id="optionsContainer" class="options-list"></div></div>
<div class="q-actions">
<div class="q-actions-left"><button id="prevBtn" type="button" class="btn btn-outline">◀ पिछला</button><button id="clearBtn" type="button" class="btn btn-outline">उत्तर हटाएँ</button></div>
<div class="q-actions-right"><button id="markNextBtn" type="button" class="btn btn-purple">समीक्षा चिह्नित व अगला</button><button id="saveNextBtn" type="button" class="btn btn-primary">सहेजें व अगला ▶</button></div>
</div>
</div>
<aside class="palette-panel">
<h3 class="palette-title">प्रश्न पैलेट (Question Palette)</h3>
<div class="palette-counts">
<div class="p-count-box"><span id="cntAnswered" class="q-badge st-answered p-count-num">0</span><span>Answered</span></div>
<div class="p-count-box"><span id="cntNotAnswered" class="q-badge st-not-answered p-count-num">0</span><span>Not Ans</span></div>
<div class="p-count-box"><span id="cntMarked" class="q-badge st-marked p-count-num">0</span><span>Review</span></div>
<div class="p-count-box"><span id="cntNotVisited" class="q-badge st-not-visited p-count-num">30</span><span>Not Visited</span></div>
</div>
<div id="paletteGrid" class="palette-grid"></div>
<button id="paletteSubmitBtn" type="button" class="btn btn-danger" style="width:100%">परीक्षा सबमिट करें (Submit)</button>
</aside>
</div>
</section>
<section id="screenResult" class="hidden">
<div id="timeUpBanner" class="card hidden" style="background:var(--amber-bg);border-color:#f59e0b;margin-bottom:12px;padding:12px 16px"><strong>⏱ समय समाप्त!</strong> 30 मिनट पूरे होने पर परीक्षा स्वतः सबमिट हो गई है।</div>
<div class="result-hero">
<div class="score-box">
<div id="resCandidateLine" style="font-size:.89rem;color:#dbeafe;margin-bottom:6px"></div>
<div id="resScoreBig" class="score-big">0 / 90</div>
<div id="resPercentSub" class="score-sub">प्रतिशत: 0.0% | समय: 00:00</div>
<div id="resRemarkPill" class="remark-pill">परिणाम विश्लेषण</div>
</div>
<div class="card">
<div class="metrics-grid">
<div class="metric-card"><div id="mCorrect" class="metric-val" style="color:var(--green)">0</div><div class="metric-lbl">सही (+3)</div></div>
<div class="metric-card"><div id="mWrong" class="metric-val" style="color:var(--red)">0</div><div class="metric-lbl">गलत (−1)</div></div>
<div class="metric-card"><div id="mSkipped" class="metric-val" style="color:var(--muted)">0</div><div class="metric-lbl">छोड़े (0)</div></div>
<div class="metric-card"><div id="mAttempted" class="metric-val" style="color:var(--primary)">0 / 30</div><div class="metric-lbl">प्रयास</div></div>
<div class="metric-card"><div id="mAccuracy" class="metric-val" style="color:var(--accent)">0%</div><div class="metric-lbl">सटीकता</div></div>
<div class="metric-card"><div id="mTimeTaken" class="metric-val" style="color:var(--purple)">00:00</div><div class="metric-lbl">समय लिया</div></div>
</div>
<table class="unit-table"><thead><tr><th>सिलेबस इकाई</th><th>प्रश्न</th><th>सही</th><th>गलत</th><th>छोड़े</th><th>प्राप्त अंक</th></tr></thead><tbody id="unitResultBody"></tbody></table>
</div>
</div>
<div class="card">
<div class="review-toolbar">
<div class="filter-pills no-print" id="filterPills">
<button type="button" class="filter-pill active" data-filter="all">सभी (30)</button>
<button type="button" class="filter-pill" data-filter="correct">सही</button>
<button type="button" class="filter-pill" data-filter="wrong">गलत</button>
<button type="button" class="filter-pill" data-filter="skip">छोड़े गए</button>
</div>
<div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap">
<button id="printResultBtn" type="button" class="btn btn-outline">🖨 प्रिंट / PDF</button>
<button id="retakeBtn" type="button" class="btn btn-primary">↻ पुनः परीक्षा दें</button>
</div>
</div>
<div id="solutionsContainer"></div>
</div>
</section>
</div>
<div id="submitModal" class="modal-backdrop hidden">
<div class="modal-box">
<h3>क्या आप परीक्षा सबमिट करना चाहते हैं?</h3>
<p style="margin:0;font-size:.89rem;color:var(--muted)">सबमिट करने के बाद उत्तर बदले नहीं जा सकेंगे:</p>
<div class="modal-stats">
<div class="modal-stat-row"><strong>उत्तर दिए गए:</strong> <span id="modAnswered">0</span></div>
<div class="modal-stat-row"><strong>अनुत्तरित / छोड़े:</strong> <span id="modUnattempted">0</span></div>
<div class="modal-stat-row"><strong>समीक्षा चिह्नित:</strong> <span id="modMarked">0</span></div>
<div class="modal-stat-row"><strong>शेष समय:</strong> <span id="modTimeLeft">30:00</span></div>
</div>
<div class="modal-actions">
<button id="cancelSubmitBtn" type="button" class="btn btn-outline">परीक्षा जारी रखें</button>
<button id="confirmSubmitBtn" type="button" class="btn btn-danger">अंतिम सबमिट करें</button>
</div>
</div>
</div>
<script>${inlineJs}</script>
</body>
</html>`;
}

function main() {
  if (!fs.existsSync(EMBED_DIR)) {
    fs.mkdirSync(EMBED_DIR, { recursive: true });
  }

  let totalSets = 0;
  let totalQuestions = 0;
  let invalidItems = 0;
  const seenQuestions = new Map();
  const duplicates = [];

  let minEmbedBytes = Infinity;
  let maxEmbedBytes = 0;
  let maxEmbedChars = 0;

  for (const lvl of LEVELS) {
    const levelSets = [];

    for (let s = 1; s <= lvl.setCount; s++) {
      const jsonFile = `${lvl.key}_set${s}.json`;
      const jsonPath = path.join(DATA_DIR, jsonFile);
      if (!fs.existsSync(jsonPath)) {
        throw new Error("Missing JSON file: " + jsonPath);
      }

      const raw = fs.readFileSync(jsonPath, "utf8");
      const setObj = JSON.parse(raw);

      if (setObj.level !== lvl.key || setObj.setNumber !== s || !Array.isArray(setObj.questions) || setObj.questions.length !== 30) {
        throw new Error(`Invalid metadata or question count in ${jsonFile}`);
      }

      const unitCounts = { 1: 0, 2: 0, 3: 0 };
      setObj.questions.forEach((q, idx) => {
        totalQuestions++;
        if (q.id !== idx + 1) invalidItems++;
        if (![1, 2, 3].includes(q.unit)) invalidItems++;
        else unitCounts[q.unit]++;
        if (typeof q.q !== "string" || !q.q.trim()) invalidItems++;
        if (!Array.isArray(q.opts) || q.opts.length !== 4) {
          invalidItems++;
        } else {
          const cleanOpts = q.opts.map(o => String(o || "").trim());
          if (cleanOpts.some(o => !o) || new Set(cleanOpts).size !== 4) invalidItems++;
        }
        if (typeof q.ans !== "number" || !Number.isInteger(q.ans) || q.ans < 0 || q.ans > 3) invalidItems++;
        if (typeof q.exp !== "string" || !q.exp.trim()) invalidItems++;

        const norm = normalizeQuestion(q.q);
        if (seenQuestions.has(norm)) {
          duplicates.push({
            first: seenQuestions.get(norm),
            second: `${jsonFile} Q${q.id}`,
            text: q.q.slice(0, 90)
          });
        } else {
          seenQuestions.set(norm, `${jsonFile} Q${q.id}`);
        }
      });

      if (unitCounts[1] !== 8 || unitCounts[2] !== 12 || unitCounts[3] !== 10) {
        throw new Error(`Invalid unit distribution in ${jsonFile}: ${JSON.stringify(unitCounts)}`);
      }

      levelSets.push(setObj);
      totalSets++;

      // Write standalone Google Sites embed file
      const embedName = `${lvl.key}_set_${s}.html`;
      const embedPath = path.join(EMBED_DIR, embedName);
      const embedHtml = buildStandaloneHtml(setObj, lvl);
      fs.writeFileSync(embedPath, embedHtml, "utf8");

      const bytes = Buffer.byteLength(embedHtml, "utf8");
      if (bytes < minEmbedBytes) minEmbedBytes = bytes;
      if (bytes > maxEmbedBytes) maxEmbedBytes = bytes;
      if (embedHtml.length > maxEmbedChars) maxEmbedChars = embedHtml.length;
    }

    // Write JS bundle for index.html (works cleanly on file:///)
    const bundleName = `${lvl.key}_sets.js`;
    const bundlePath = path.join(DATA_DIR, bundleName);
    const bundleCode = `window.UP_TGT_BANK = window.UP_TGT_BANK || {};\nwindow.UP_TGT_BANK[${JSON.stringify(lvl.key)}] = ${JSON.stringify(levelSets)};\n`;
    fs.writeFileSync(bundlePath, bundleCode, "utf8");
    checkSyntax(bundleCode, bundleName);
  }

  console.log("TotalSets=" + totalSets);
  console.log("TotalQuestions=" + totalQuestions);
  console.log("InvalidItems=" + invalidItems);
  console.log("DuplicateQuestions=" + duplicates.length);
  console.log("EmbedBytesMin=" + minEmbedBytes + " Max=" + maxEmbedBytes + " MaxChars=" + maxEmbedChars);
  console.log("AllSyntaxChecks=PASS");

  if (duplicates.length > 0) {
    console.error("DUPLICATES FOUND:");
    for (const d of duplicates) {
      console.error(` - ${d.first} <==> ${d.second}: ${d.text}`);
    }
    process.exit(2);
  }

  if (totalSets !== 30 || totalQuestions !== 900 || invalidItems !== 0) {
    process.exit(1);
  }
}

main();
