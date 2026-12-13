"use strict";

const screen = document.querySelector("#screen");
const notice = document.querySelector("#notice");
const chapterNumber = Number(new URLSearchParams(location.search).get("chapter")) || 1;
const chapter = chapterLibrary.find(entry=>entry.number===chapterNumber) || chapterLibrary[0];
const {lessons, deck, questions} = chapter;
const progressKey = number=> number===1 ? "moi-finnish-progress-v1" : `moi-finnish-progress-v1-chapter-${number}`;
const storageKey = progressKey(chapter.number);
let progress = {chapter:chapter.number,items:{},pronunciation:{},reading:{},exerciseWork:{}};
let session;
let noticeTimer;
let study = {tab:"Grammar", category:"Sanasto", query:"", card:0, flipped:false};

function parseProgress(raw, entry=chapter) {
  const data = JSON.parse(raw);
  if (!data || !data.items || typeof data.items !== "object" || (data.chapter ?? 1)!==entry.number) {
    throw new Error("Invalid progress backup for this chapter");
  }
  const items = {};
  const ids = [
    ...entry.questions.map(item=>item.id),
    ...audioExercises(entry).flatMap(item=>[item.listenId,item.speakId])
  ];
  for (const id of ids) {
    const item = data.items[id];
    if (item && Number.isSafeInteger(item.tries) && item.tries > 0 &&
      Number.isSafeInteger(item.correct) && item.correct >= 0 && item.correct <= item.tries &&
      typeof item.missed === "boolean" && Number.isFinite(item.updated)) items[id] = item;
  }
  const pronunciation = {};
  for (const item of audioExercises(entry)) {
    const score = parseSpeakingScore(data.pronunciation?.[item.speakId]);
    if (score) pronunciation[item.speakId]=score;
  }
  const reading = {};
  for (const section of chapterReadingSections(entry)) {
    if (data.reading?.[section.id]===true) reading[section.id]=true;
  }
  const exerciseWork = cleanExerciseWork(data.exerciseWork,entry.number);
  return {chapter:entry.number,items,pronunciation,reading,exerciseWork};
}

try {
  const saved = localStorage.getItem(storageKey);
  if (saved) progress = parseProgress(saved);
} catch { announce("Saved progress could not be loaded."); }

function announce(message) {
  notice.textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(()=> { notice.textContent = ""; }, 4200);
}

function saveProgress() {
  try { localStorage.setItem(storageKey, JSON.stringify(progress)); }
  catch { announce("This browser could not save your progress. You can download a backup."); }
}

function recordAnswer(id,correct) {
  const previous = progress.items[id] || {tries:0,correct:0};
  progress.items[id] = {tries:previous.tries+1,correct:previous.correct+Number(correct),missed:!correct,updated:Date.now()};
  saveProgress();
}

function escapeText(value) {
  return String(value).replace(/[&<>"']/g, char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}

function mix(items) {
  const next = [...items];
  for (let i=next.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1));
    [next[i],next[j]] = [next[j],next[i]];
  }
  return next;
}

function counts(items,record=progress) {
  const results = items.map(({id})=>record.items[id]);
  return {
    known:results.filter(item=>item?.correct>0).length,
    tries:results.reduce((sum,item)=>sum+(item?.tries||0),0),
    correct:results.reduce((sum,item)=>sum+(item?.correct||0),0),
    missed:results.filter(item=>item?.missed).length
  };
}

function meter(value,total,label) {
  return `<div class="meter" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${value}"><span style="--fill:${value/total*100}%"></span></div>`;
}

function heading(title, description) {
  return `<div class="page-title"><span class="eyebrow">Kappale ${chapter.number}</span><h1>${title}</h1><p>${description}</p></div>`;
}

function home() {
  const {known,missed} = counts(questions);
  const voice = audioProgress(chapter,progress);
  const cards = lessons.map(lesson=>{
    const items = questions.filter(q=>q.lesson===lesson.id);
    const {known:done} = counts(items);
    return `<a class="lesson-card panel" href="#practice/${lesson.id}">
      <span aria-hidden="true" class="mark" style="--tint:${lesson.tint}">${lesson.icon}</span>
      <div><h3>${lesson.title}</h3><p>${lesson.description}</p></div>
      ${meter(done,items.length,lesson.title)}<p>${done} of ${items.length} learned</p>
    </a>`;
  }).join("");
  screen.innerHTML = `
    <section class="hero ${chapter.number===1?"":"chapter"}">
      <div><span class="eyebrow">Kappale ${chapter.number} · Beginner Finnish</span>
        <h1 lang="fi">${chapter.number===1?"Hei ja<br>tervetuloa!":escapeText(chapter.title)}</h1>
        <p>${chapter.description}</p>
        <div class="actions"><a class="button light" href="#read">Read this chapter</a>
        <a class="button hero-outline" href="#practice/mixed">Start a quick round</a></div>
      </div>
      <div class="art" aria-hidden="true"><span class="spark">✦</span><span class="speech">${chapter.art[0]}</span><span class="speech second">${chapter.art[1]}</span></div>
    </section>
    <section class="daily panel" aria-label="Chapter progress">
      <span class="mark" aria-hidden="true">✦</span>
      <div><h3>${known===questions.length?"Chapter complete!":"Your chapter progress"}</h3><p>${missed?`${missed} to revisit in your review queue.`:known===questions.length?"You’ve answered every question correctly.":"Answer each question correctly to fill your progress bar."}</p></div>
      <a class="progress-copy text-link" href="#progress">${known} / ${questions.length} learned</a>
    </section>
    <div class="section-head"><h2>Listen and speak</h2></div>
    <section class="voice-grid" aria-label="Listening and speaking">
      ${audioLink("listen","Listening","Play a short recording and pick its meaning.",voice.listening,voice.total)}
      ${audioLink("speak","Speaking","Repeat aloud and check which words the browser hears.",voice.speaking,voice.total)}
    </section>
    <div class="section-head"><h2>Practice by topic</h2><a class="text-link" href="#exercises">Textbook exercises</a></div>
    <section class="cards" aria-label="Practice topics">${cards}</section>`;
}

function audioLink(mode,title,description,done,total) {
  return `<a class="panel voice-card" href="#audio/${mode}">
    <span class="mark" aria-hidden="true">${mode==="listen"?"♪":"💬"}</span>
    <div><h3>${title}</h3><p>${description}</p></div>
    <span class="progress-copy">${done} / ${total}</span>
  </a>`;
}

function begin(mode) {
  let bank;
  if (mode==="review") bank = questions.filter(q=>progress.items[q.id]?.missed);
  else if (mode==="mixed") {
    const fresh = questions.filter(q=>!progress.items[q.id]?.correct);
    const learned = questions.filter(q=>progress.items[q.id]?.correct);
    bank = [...mix(fresh),...mix(learned)].slice(0,6);
  } else bank = questions.filter(q=>q.lesson===mode);
  session = {mode, queue:mix(bank).map(q=>({...q, options:mix(q.options)})), index:0, selected:null, points:0, hint:false};
}

function questionHint(question) {
  if (chapter.number!==1) return "Look for the word or ending that fits the English clue. The Study guide has examples for this topic.";
  if (question.lesson==="pronouns") return "Match the English clue to the Finnish subject. Check whether it’s one person or a group.";
  if (question.lesson==="olla") return "Find the subject first. A name uses the same verb form as hän. Two names joined by ja use the same form as he.";
  if (question.lesson==="vowels") return "Look for a, o, u or ä, ö, y. If you see only e and i, use the front-vowel ending. For compounds, check the last part.";
  return `The answer starts with “${question.answer.split(" ")[0].replace(/[.!?,]$/, "")}”.`;
}

function practice(mode) {
  if (!session || session.mode!==mode) begin(mode);
  const {queue,index,selected,points,hint} = session;
  const lesson = lessons.find(item=>item.id===mode);
  const title = lesson?.title || (mode==="review"?"Review missed answers":"Quick round");
  const question = queue[index];
  if (!question) {
    const finished = queue.length>0;
    screen.innerHTML = heading(finished?"Round complete!":"You’re all caught up!",finished
      ?`You got ${points} of ${queue.length} correct in this round.`:"Missed answers appear here after you practice.")+
      `<div class="panel actions">${finished?'<button class="button" data-action="again">Play again</button>':""}
      ${counts(questions).missed && mode!=="review"?'<a class="button outline" href="#practice/review">Review missed answers</a>':""}
      <a class="button outline" href="#progress">See progress</a><a class="text-link" href="#home">Back to home</a></div>`;
    return;
  }
  const answered = selected!==null;
  const answerClass = option=> answered ? option===question.answer?"correct":option===selected?"wrong":"" : "";
  screen.innerHTML = heading(title, "Choose an answer to see why it works.")+
    `<section class="panel focus-panel">
      <span class="progress-copy">Question ${index+1} of ${queue.length}</span>
      ${meter(index+Number(answered),queue.length,"Round progress")}
      <h2 class="question" tabindex="-1" ${question.prompt.startsWith("You ")?"":'lang="fi"'}>${question.prompt}</h2><p>${question.clue}</p>
      <div class="answers" aria-label="Answer choices">${question.options.map((option,i)=>
        `<button class="answer ${answerClass(option)}" data-action="answer" data-index="${i}" lang="fi" ${answered?"disabled":""}>${option}</button>`).join("")}</div>
      ${answered?`<div class="feedback" role="status" id="question-feedback"><strong>${selected===question.answer?"Correct!":`Answer: <span lang="fi">${question.answer}</span>`}</strong><p>${question.why}</p></div>`:hint?`<div class="feedback" role="status"><p>${questionHint(question)}</p></div>`:""}
      <div class="actions">
        <div>${answered?"":`<button class="button outline" data-action="hint" ${hint?"disabled":""}>Show hint</button>`}</div>
        ${answered?`<button class="button" data-action="next" aria-describedby="question-feedback">${index+1===queue.length?"See results":"Next question"}</button>`:""}
      </div>
    </section>`;
}

function reference() {
  if (chapter.notes) return `<div class="reference stack">${chapter.notes.map(([title,body,example,english])=>
    `<section class="panel"><h2>${title}</h2><p>${body}</p><p><b lang="fi">${example}</b> · ${english}</p>
    <button class="audio" data-action="speak" data-word="${escapeText(example)}">Hear example</button></section>`
  ).join("")}</div>`;
  return `<div class="reference stack">
    <section class="panel"><h2>Pronouns and <i lang="fi">olla</i></h2>
      <div class="table-scroll"><table><thead><tr><th>Standard Finnish</th><th>English</th><th>Spoken Finnish</th></tr></thead><tbody>
      ${pronouns.map(([f,e,v,s])=>`<tr><td lang="fi">${f} <b>${v}</b></td><td>${e}</td><td lang="fi">${s}</td></tr>`).join("")}</tbody></table></div>
      <p><b lang="fi">Olen Aino</b> means “I’m Aino.” The verb <i>olen</i> already tells you who is speaking.</p>
      <p><b lang="fi">Minun nimi on Aino</b> means “My name is Aino.” Use <i>on</i> because <i>nimi</i> is the subject. In everyday speech, <i>se</i> and <i>ne</i> can refer to people.</p>
    </section>
    <section class="panel"><h2>Vowel harmony</h2>
      <p><b>a, o, u</b> take <b>-ssa</b>, as in <i lang="fi">talo → talossa</i> (in the house).</p>
      <p><b>ä, ö, y</b> take <b>-ssä</b>, as in <i lang="fi">kylä → kylässä</i> (in the village).</p>
      <p><b>e, i</b> can go with either group. A word with only these two vowels takes <b>-ssä</b>, as in <i lang="fi">Mikkelissä</i>. For a compound word, the last part decides, as in <i lang="fi">suklaajäätelössä</i>.</p>
    </section>
    <section class="panel"><h2>Short and long vowels</h2>
      <p>Hold a doubled vowel longer. Compare <i lang="fi">tuli</i> (fire) and <i lang="fi">tuuli</i> (wind).</p>
      <button class="audio" data-action="speak" data-word="tuli">Hear tuli</button><button class="audio" data-action="speak" data-word="tuuli">Hear tuuli</button>
    </section>
    <section class="panel"><h2>Days, numbers, and spelling</h2>
      <p><i lang="fi">Tänään on keskiviikko</i> means “Today is Wednesday.” <i lang="fi">Kurssi on keskiviikkona</i> means “The class is on Wednesday.” Use the <b>Days</b> deck to practice both forms.</p>
      <p>Use <b>-toista</b> for 11–19 and <b>-kymmentä</b> for the tens. Try <i lang="fi">kaksitoista</i> (12), <i lang="fi">kaksikymmentä</i> (20), and <i lang="fi">kaksikymmentäkaksi</i> (22).</p>
      <p>Ask <i lang="fi">Miten se kirjoitetaan?</i> (“How is it spelled?”) and use the <b>Alphabet</b> deck to practice saying your name letter by letter.</p>
    </section></div>`;
}

function studyPage() {
  screen.innerHTML = heading("Study guide","Read the chapter basics, look up words, or flip through flashcards.")+
    `<div class="filters" aria-label="Study mode">${["Grammar","Word list","Flashcards"].map(tab=>
      `<button class="filter-button" aria-pressed="${study.tab===tab}" data-action="study-tab" data-value="${tab}">${tab}</button>`).join("")}</div>
      ${study.tab==="Grammar"?reference():`
        <div class="filters"><select id="deck" aria-label="Vocabulary category">${Object.keys(deck).map(category=>
          `<option ${study.category===category?"selected":""}>${category}</option>`).join("")}</select>
        ${study.tab==="Word list"?`<input id="word-search" type="search" placeholder="Find a word or phrase" aria-label="Find a word or phrase" value="${escapeText(study.query)}">`:""}</div>
        <div id="study-content"></div>`}`;
  if (study.tab!=="Grammar") studyContent();
}

function studyContent() {
  const area = document.querySelector("#study-content");
  const words = deck[study.category];
  const audioText = ([f,e])=>study.category==="Alphabet"?e:f;
  if (study.tab==="Word list") {
    const query = study.query.trim().toLowerCase().normalize("NFC");
    const rows = words.filter(pair=>pair.some(value=>value.toLowerCase().includes(query)));
    area.innerHTML = rows.length?`<div class="stack">${rows.map(pair=>`<article class="panel word">
      <strong lang="fi">${pair[0]}</strong><p>${pair[1]}</p>
      <button class="audio" data-action="speak" data-word="${escapeText(audioText(pair))}" aria-label="Hear ${escapeText(pair[0])}">Hear it</button></article>`).join("")}</div>`:"<p>No matching words.</p>";
    return;
  }
  const pair = words[study.card];
  area.innerHTML = `<section class="panel flashcard">
    <p>Card ${study.card+1} of ${words.length}</p>
    <strong lang="fi">${pair[0]}</strong>
    <p aria-live="polite">${study.flipped?pair[1]:"Flip to see the meaning."}</p>
  </section><div class="guide-actions">
    <button class="button outline" data-action="card-back">Previous</button>
    <button class="button" data-action="flip">${study.flipped?"Hide answer":"Flip card"}</button>
    <button class="button outline" data-action="card-next">Next</button>
    <button class="audio" data-action="speak" data-word="${escapeText(audioText(pair))}">Hear it</button>
  </div>`;
}

function progressPage() {
  const {known,tries,correct,missed} = counts(questions);
  const voice = audioProgress(chapter,progress);
  const pronunciation = speakingSummary(chapter,progress);
  const stats = [[`${known}/${questions.length}`,"Questions learned"],[tries,"Answers given"],[tries?`${Math.round(correct/tries*100)}%`:"—","Answer accuracy"]];
  screen.innerHTML = heading("Your progress","A question counts as learned after you get it right. Progress is saved on this device.")+
    `<div class="stats">${stats.map(([value,label])=>`<div class="panel"><strong>${value}</strong><span>${label}</span></div>`).join("")}</div>
    ${readingProgressPanel()}
    ${exerciseProgressPanel()}
    <div class="section-head"><h2>Listening and speaking</h2></div>
    <section class="voice-grid review-note" aria-label="Audio exercise progress">
      ${audioLink("listen","Listening","Sentences understood",voice.listening,voice.total)}
      ${audioLink("speak","Speaking","Sentences practiced",voice.speaking,voice.total)}
    </section>
    <section class="panel review-note">
      <h2>Speaking scores</h2>
      ${pronunciation.scored
        ?`<p>${pronunciation.average}% average of your best scores · ${pronunciation.scored} of ${voice.total} sentences scored · ${pronunciation.attempts} ${pronunciation.attempts===1?"attempt":"attempts"}</p>`
        :"<p>Use the pronunciation check in Speaking to get your first score.</p>"}
      <div class="table-scroll"><table class="speaking-scores">
        <thead><tr><th scope="col">Sentence</th><th scope="col">Latest</th><th scope="col">Best</th><th scope="col">Attempts</th></tr></thead>
        <tbody>${audioExercises(chapter).map(item=>{
          const score = progress.pronunciation[item.speakId];
          return `<tr><th scope="row" lang="fi">${escapeText(item.finnish)}</th><td>${score?`${score.latest}%`:"—"}</td>
            <td>${score?`${score.best}%`:"—"}</td><td>${score?.attempts ?? 0}</td></tr>`;
        }).join("")}</tbody>
      </table></div>
      <a class="text-link" href="#audio/speak">Practice speaking</a>
    </section>
    <section class="panel review-note"><h2>Review queue</h2><p>${missed?`${missed} ${missed===1?"answer":"answers"} to try again.`:"After a missed answer, it goes here until you get it right."}</p>
    ${missed?'<a class="button" style="margin-top:12px" href="#practice/review">Start review</a>':""}</section>
    <div class="stack">${lessons.map(lesson=>{
      const items = questions.filter(q=>q.lesson===lesson.id);
      const {known:done} = counts(items);
      return `<div class="panel progress-row"><strong>${lesson.title}</strong><span>${done} of ${items.length}</span>${meter(done,items.length,lesson.title)}</div>`;
    }).join("")}</div>
    <div class="section-head"><h2>Move your progress</h2></div><p class="review-note">Download a backup and import it on another device. Import adds new answers and keeps the higher counts for overlapping questions.</p>
    <div class="actions"><button class="button outline" data-action="export">Download backup</button>
    <button class="button outline" data-action="import">Import backup</button><input type="file" id="backup" accept=".json,application/json" hidden></div>
    <div class="section-head"><h2>All chapters</h2></div>
    <div class="course-list">${chapterLibrary.map(entry=>{
      let record = {items:{},pronunciation:{},reading:{},exerciseWork:{}};
      try {
        const raw = localStorage.getItem(progressKey(entry.number));
        if (raw) record = parseProgress(raw,entry);
      } catch { /* The current chapter reports storage errors when opened. */ }
      const {known: learned} = counts(entry.questions,entry===chapter?progress:record);
      const skills = audioProgress(entry,entry===chapter?progress:record);
      const sounds = speakingSummary(entry,entry===chapter?progress:record);
      const read = readingStats(chapterReadingSections(entry),entry===chapter?progress:record);
      const exercises = exerciseWorkStats(entry.number,(entry===chapter?progress:record).exerciseWork);
      return `<a class="panel" href="${chapterLink(entry.number,"progress")}" ${entry===chapter?'aria-current="page"':""}>
        <strong lang="fi">${entry.number} · ${escapeText(entry.title)}</strong>
        <span class="course-count">Reading ${read.done}/${read.total}</span>
        <span class="course-count">Textbook exercises ${exercises.complete}/${exercises.total}</span>
        <span class="course-count">Quiz ${learned}/${entry.questions.length} · Listening ${skills.listening}/${skills.total} · Speaking ${skills.speaking}/${skills.total}</span>
        ${sounds.scored?`<span class="course-count">Pronunciation ${sounds.average}% best average · ${sounds.scored}/${skills.total} scored</span>`:""}
      </a>`;
    }).join("")}</div>`;
}

function chapterLink(number,page) {
  const next = new URL(location.href);
  if (number===1) next.searchParams.delete("chapter");
  else next.searchParams.set("chapter",number);
  next.hash=page;
  return escapeText(next.href);
}

function route() {
  const [page,mode,item] = (location.hash.slice(1)||"home").split("/");
  document.querySelectorAll(".top nav a").forEach(link=>{
    if (link.hash===`#${page}`) link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  });
  if (page==="read") readingPage(mode);
  else if (page==="exercises") exercisePage(mode,item);
  else if (page==="study") studyPage();
  else if (page==="sanastot") sanastotPage();
  else if (page==="progress") progressPage();
  else if (page==="about") aboutPage();
  else if (page==="audio" && ["listen","speak"].includes(mode)) renderAudioRound(mode);
  else if (page==="practice" && ["mixed","review",...lessons.map(lesson=>lesson.id)].includes(mode)) practice(mode);
  else home();
}

function speak(words,bySentence=false) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    announce("Speech is unavailable in this browser."); return;
  }
  speechSynthesis.cancel();
  const voice = speechSynthesis.getVoices().find(candidate=>candidate.lang.toLowerCase().startsWith("fi"));
  if (!voice) { announce("Add a Finnish speech voice in your device settings to hear the Finnish audio."); return; }
  const speech = words.replaceAll(" / ",". ");
  const segments = bySentence && typeof Intl.Segmenter==="function"
    ? Array.from(new Intl.Segmenter("fi",{granularity:"sentence"}).segment(speech),item=>item.segment)
    : [speech];
  for (const segment of segments) {
    const utterance = new SpeechSynthesisUtterance(segment);
    utterance.lang = "fi-FI";
    utterance.rate = .83;
    utterance.voice = voice;
    utterance.onerror = event=> {
      if (!["canceled","interrupted"].includes(event.error)) announce("Finnish audio could not play on this device.");
    };
    speechSynthesis.speak(utterance);
  }
}

if ("speechSynthesis" in window) speechSynthesis.getVoices();

screen.addEventListener("click",event=>{
  if (event.target.closest("[data-scroll-to-exercise]")) {
    event.preventDefault();
    const sheet = screen.querySelector("#exercise-sheet");
    sheet.focus({preventScroll:true});
    sheet.scrollIntoView({block:"start"});
    return;
  }
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const {action,index,value,word} = button.dataset;
  if (action.startsWith("audio-")) { handleAudioAction(action,index); return; }
  if (action.startsWith("work-")) { handleExerciseWork(action,button); return; }
  if (action==="answer" && session.selected===null) {
    const q = session.queue[session.index];
    session.selected = q.options[Number(index)];
    const correct = Number(session.selected===q.answer);
    session.points += correct;
    recordAnswer(q.id,Boolean(correct));
    practice(session.mode);
    screen.querySelector('[data-action="next"]').focus();
  } else if (action==="next" || action==="hint" || action==="again") {
    if (action==="next") { session.index++; session.selected=null; session.hint=false; }
    if (action==="hint") session.hint=true;
    if (action==="again") begin(session.mode);
    practice(session.mode);
    (screen.querySelector(".question")||screen).focus();
  } else if (action==="study-tab") {
    study.tab=value;
    studyPage();
    screen.querySelector('[aria-pressed="true"]').focus();
  } else if (action.startsWith("card-") || action==="flip") {
    const count = deck[study.category].length;
    if (action==="flip") study.flipped=!study.flipped;
    else {
      study.card=(study.card+(action==="card-next"?1:-1)+count)%count;
      study.flipped=false;
    }
    studyContent();
    screen.querySelector(`[data-action="${action}"]`).focus();
  } else if (action==="speak" || action==="read-aloud") speak(word,action==="read-aloud");
  else if (action.startsWith("reading-")) handleReadingAction(action,button);
  else if (action==="export") {
    const backup = {...progress,extraExerciseWork:textbookWork("extra")};
    const href = URL.createObjectURL(new Blob([JSON.stringify(backup,null,2)],{type:"application/json"}));
    const download = Object.assign(document.createElement("a"),{href,download:`moi-finnish-chapter-${chapter.number}-progress.json`});
    download.click();
    setTimeout(()=>URL.revokeObjectURL(href),1000);
  } else if (action==="import") screen.querySelector("#backup").click();
});

screen.addEventListener("input",event=>{
  if (event.target.id==="word-search") { study.query=event.target.value;studyContent(); }
  else if ("exerciseDraft" in event.target.dataset || "exerciseAnswer" in event.target.dataset) saveExerciseDraft(event.target);
});
screen.addEventListener("change",async event=>{
  if (event.target.id==="deck") {
    study.category=event.target.value; study.card=0; study.flipped=false; studyContent();
  } else if (event.target.id==="exercise-page-number") {
    location.hash=`exercises/${event.target.value}`;
  } else if (event.target.id==="exercise-number") {
    location.hash=event.target.value;
  } else if (event.target.id==="exercise-track") {
    selectExerciseAudio(event.target.value);
  } else if (event.target.id==="exercise-speed") {
    changeExerciseSpeed(event.target.value);
  } else if (event.target.id==="backup" && event.target.files[0]) {
    try {
      const file = event.target.files[0];
      if (file.size>500000) throw new Error("File too large");
      const source = await file.text();
      const backup = parseProgress(source);
      for (const [id,incoming] of Object.entries(backup.items)) {
        const current = progress.items[id] || incoming;
        const latest = current.updated>=incoming.updated?current:incoming;
        progress.items[id]={...latest,tries:Math.max(current.tries,incoming.tries),correct:Math.max(current.correct,incoming.correct)};
      }
      for (const [id,incoming] of Object.entries(backup.pronunciation)) {
        progress.pronunciation[id]=mergeSpeakingScores(progress.pronunciation[id],incoming);
      }
      Object.assign(progress.reading,backup.reading);
      mergeExerciseWork(progress.exerciseWork,backup.exerciseWork);
      mergeExerciseWork(textbookWork("extra"),cleanExerciseWork(JSON.parse(source).extraExerciseWork,"extra"));
      persistExerciseWork("extra");
      saveProgress(); progressPage(); announce("Progress backup imported.");
    } catch { announce(`Choose a valid progress backup for Kappale ${chapter.number}.`); }
  }
});

window.addEventListener("hashchange",()=>{
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  if (!location.hash.startsWith("#practice/")) session=null;
  if (audioRound) { clearAudio(); audioRound=null; }
  route(); window.scrollTo(0,0); screen.focus({preventScroll:true});
});
window.addEventListener("storage",event=>{
  if (event.key!==storageKey || !event.newValue) return;
  try {
    progress=parseProgress(event.newValue);
    if (["","#home","#progress"].includes(location.hash)) route();
  } catch { /* Ignore invalid updates from another tab. */ }
});
const picker = document.querySelector("#chapter-picker");
picker.innerHTML = chapterLibrary.map(entry=>`<option value="${entry.number}" ${entry===chapter?"selected":""}>${entry.number} · ${escapeText(entry.title)}</option>`).join("");
picker.addEventListener("change",()=>{
  const next = new URL(location.href);
  if (picker.value==="1") next.searchParams.delete("chapter");
  else next.searchParams.set("chapter",picker.value);
  const [page] = location.hash.slice(1).split("/");
  next.hash = ["read","exercises","sanastot","about"].includes(page) ? page : "home";
  location.assign(next);
});
document.title = `Moi! Finnish · Kappale ${chapter.number}`;
route();
if ("serviceWorker" in navigator && location.protocol!=="file:") {
  navigator.serviceWorker.register("./sw.js").catch(()=>{});
}
window.addEventListener("pagehide",clearAudio);
