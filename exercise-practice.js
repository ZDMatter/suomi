const extraWorkKey = "moi-finnish-extra-exercises-v1";
let extraWork;

function textbookWork(group) {
  if (group!=="extra") return progress.exerciseWork;
  if (!extraWork) {
    extraWork = {};
    try {
      const raw = localStorage.getItem(extraWorkKey);
      if (raw) extraWork=cleanExerciseWork(JSON.parse(raw),"extra");
    } catch { /* An invalid backup does not block practice. */ }
  }
  return extraWork;
}

function cleanExerciseWork(input,group) {
  const work = {};
  for (const {number,auto} of exerciseCatalog[group] || []) {
    const entry = input?.[number];
    if (!entry || !Number.isFinite(entry.updated)) continue;
    const answers = {};
    for (const [label] of auto || []) {
      if (typeof entry.answers?.[label]==="string") answers[label]=entry.answers[label].slice(0,300);
    }
    work[number] = {
      answers,
      draft:typeof entry.draft==="string"?entry.draft.slice(0,3500):"",
      checked:entry.checked===true,
      review:["matched","retry"].includes(entry.review)?entry.review:"",
      complete:entry.complete===true,
      updated:entry.updated
    };
  }
  return work;
}

function mergeExerciseWork(current,incoming) {
  for (const [number,entry] of Object.entries(incoming)) {
    if (!current[number] || entry.updated>current[number].updated) current[number]=entry;
  }
}

function persistExerciseWork(group) {
  if (group!=="extra") {
    saveProgress();
    return;
  }
  try { localStorage.setItem(extraWorkKey,JSON.stringify(textbookWork("extra"))); }
  catch { announce("Extra exercise progress could not be saved in this browser."); }
}

function exerciseWorkStats(group,work) {
  const entries = exerciseCatalog[group] || [];
  const result = {total:entries.length,started:0,complete:0,checked:0,retry:0};
  for (const {number} of entries) {
    const item = work?.[number];
    if (!item) continue;
    if (hasExerciseAnswer(item) || item.checked || item.complete) result.started++;
    if (item.checked) result.checked++;
    if (item.review==="retry") result.retry++;
    if (item.complete) result.complete++;
  }
  return result;
}

function hasExerciseAnswer(work) {
  return Boolean(work?.draft?.trim() || Object.values(work?.answers || {}).some(answer=>answer.trim()));
}

function exerciseProgressPanel() {
  const chapterWork = exerciseWorkStats(chapter.number,progress.exerciseWork);
  const extra = exerciseWorkStats("extra",textbookWork("extra"));
  const items = exerciseCatalog[chapter.number];
  const next = items.find(item=>progress.exerciseWork[item.number]?.review==="retry")
    || items.find(item=>!progress.exerciseWork[item.number]?.complete) || items[0];
  return `<section class="panel review-note textbook-progress">
    <h2>Textbook exercise progress</h2>
    <p>${chapterWork.complete} of ${chapterWork.total} complete · ${chapterWork.started} started · ${chapterWork.checked} checked${chapterWork.retry?` · ${chapterWork.retry} to retry`:""}</p>
    <div class="reading-progress-meter">${meter(chapterWork.complete,chapterWork.total,"Chapter exercise completion")}</div>
    <div class="actions">
      <a class="button outline" href="${exerciseLink(next)}">Continue exercises</a>
      <a class="text-link" href="#exercises/290">Extra exercises (${extra.complete}/${extra.total})</a>
    </div>
  </section>`;
}

function exerciseLink(item,page=item.page) {
  return `#exercises/${page}/${item.number}`;
}

function renderExerciseWorkspace(group,item) {
  const work = textbookWork(group);
  const state = work[item.number];
  const items = exerciseCatalog[group];
  const previous = items.find(entry=>entry.number===item.number-1);
  const next = items.find(entry=>entry.number===item.number+1);
  const inputs = item.auto?.map(([label])=>`<label class="exercise-answer-field">
    <span>${escapeText(label)}</span><input data-exercise-answer="${escapeText(label)}" maxlength="300" value="${escapeText(state?.answers?.[label] || "")}" spellcheck="false">
  </label>`).join("");
  const title = `Harjoitus ${item.number}`;
  const sectionPages = Array.from({length:item.end-item.page+1},(_,index)=>item.page+index);
  return `<section class="panel exercise-workspace" id="exercise-workspace" data-group="${group}" data-number="${item.number}">
    <div class="section-head exercise-workspace-heading">
      <h2 lang="fi">${title}</h2>
      <span class="progress-copy" id="exercise-work-status">${exerciseWorkStatus(state)}</span>
    </div>
    ${item.topic?`<p lang="fi" class="exercise-topic">${escapeText(item.topic)}</p>`:""}
    <p>Read the printed task, then answer here. Your work saves on this device.</p>
    <div class="actions exercise-switch">
      <label>Jump to exercise <select id="exercise-number">
        ${items.map(entry=>`<option value="${exerciseLink(entry)}" ${entry===item?"selected":""}>Harjoitus ${entry.number} · page ${entry.page}</option>`).join("")}
      </select></label>
      <a class="text-link" href="#exercise-sheet" data-scroll-to-exercise="true">See textbook prompt</a>
      ${sectionPages.length>1?`<div class="actions">${sectionPages.map(page=>`<a class="text-link" href="${exerciseLink(item,page)}">Page ${page}</a>`).join("")}</div>`:""}
    </div>
    ${inputs?`<fieldset class="exercise-answer-fields"><legend>Your numbered answers</legend>
      <p class="exercise-answer-instructions">Enter what goes in each blank. Separate multiple answers in one item with commas.</p>${inputs}</fieldset>`:""}
    <label class="exercise-draft-label">${inputs?"Other answers or notes":item.kind==="speaking"?"Your reply or speaking notes":"Your answers"}
      <textarea id="exercise-draft" data-exercise-draft maxlength="3500" rows="${inputs?3:6}" spellcheck="false"
        placeholder="${item.kind==="speaking"?"Plan or type what you said.":"Use one line for each answer. Include the letter or number from the book."}">${escapeText(state?.draft || "")}</textarea>
    </label>
    <details class="reading-details exercise-hint">
      <summary>Show hint</summary>
      <p>${escapeText(item.hint || exerciseHint(group,item.kind,item.topic))}</p>
      ${group!=="extra"?'<a class="text-link" href="#study">Review this chapter’s grammar</a>':""}
    </details>
    <div class="actions exercise-actions">
      <button class="button" data-action="work-check">Check my answers</button>
      <button class="button outline" data-action="work-complete" aria-pressed="${Boolean(state?.complete)}">${state?.complete?"Mark incomplete":"Mark complete"}</button>
    </div>
    <div id="exercise-feedback" aria-live="polite">${state?.checked?renderExerciseCheck(item,state):""}</div>
    <div class="actions exercise-step">
      ${previous?`<a class="text-link" href="${exerciseLink(previous)}">Previous exercise</a>`:""}
      ${next?`<a class="text-link" href="${exerciseLink(next)}">Next exercise</a>`:""}
      <a class="text-link" href="#progress">See progress</a>
    </div>
  </section>`;
}

function exerciseWorkStatus(state) {
  if (state?.review==="retry") return "Try again";
  if (state?.complete) return "Complete";
  if (state?.checked) return "Checked";
  return hasExerciseAnswer(state)?"Draft saved":"Ready";
}

function exerciseHint(group,kind,topic="") {
  const topics = {
    1:"Look at the subject before choosing an olla form. For suffixes, find a, o, u or ä, ö, y in the word. If it only has e or i, use the front-vowel ending.",
    2:"Find the base verb and the subject first. After en, et or ei, check the shorter negative verb form. Look for -ko or -kö in yes/no questions.",
    3:"Look at the ending. Genitive -n often shows ownership, and plural -t usually marks more than one. Time words can help you follow the weather or schedule.",
    4:"Look for a quantity, a negative sentence, or a verb that takes the partitive. Compare minulla on and minulla ei ole before filling a possession sentence.",
    5:"Find the time or routine word first. Then choose a verb stem and person ending. When two verbs go together, check whether the second can stay in its dictionary form.",
    6:"Ask missä (where), mistä (from where), or mihin (to where). That tells you which direction the place ending needs to express.",
    7:"Find the noun’s stem before adding an ending. Words like eilen often point to a past verb. For a place, check whether the sentence describes position or movement.",
    8:"For dates, put the day before the month. If a word like vieressä follows a noun, check its genitive. For an unspecified amount of food or drink, try the partitive.",
    9:"Find the verb, then decide if the object is completed, ongoing, or negative. Kenelle points to the recipient, and keneltä points to the sender.",
    extra:"Read the chapter numbers printed beside the activity. Compare a worked example from those chapters, then apply the same pattern to one item at a time."
  };
  if (kind==="listening") return "Read the prompts and notice what you need to hear. Play the matching track slowly once for the general meaning. Replay it for names, numbers, or endings.";
  if (kind==="pronunciation") return "Listen to one pair at a time. Stretch a double vowel or consonant a little longer and keep the single sound short. Try the pair again at normal speed.";
  if (/vokaaliharmonia/i.test(topic)) return "Look for a, o, or u to choose the back-vowel ending. Use the front-vowel ending when the word has ä, ö, or y, or only e and i.";
  if (/partitiivi|partitiivin/i.test(topic)) return "Start with the dictionary form. Is the noun after a number, a negative sentence, or a quantity word? Check the textbook model for the partitive ending.";
  if (/genetiivi|kenen|kanssa/i.test(topic)) return "Ask whose or with whom. Find the word stem, then add the genitive -n before a word such as kanssa.";
  if (kind==="speaking") return "Say a short answer first. Then expand it with a time, place, or reason. Read your reply aloud and check that it fits the prompt.";
  if (kind==="matching") return "Read both lists first. Match the clearest pairs, then use the grammar and meaning to eliminate options for the remaining items.";
  if (kind==="reading") return "Read the question before the text. Find the person, time, or place it asks about, and check the sentence around that clue.";
  if (kind==="writing") return "Use the first example to identify the pattern. Check the subject, verb form, and endings before writing your answer. "+topics[group];
  return topics[group];
}

function normalizeExerciseAnswer(value) {
  return value.normalize("NFC").toLocaleLowerCase("fi-FI").trim()
    .replace(/[’‘]/g,"'").replace(/[\u2012-\u2015]/g,"-").replace(/\s*,\s*/g,", ").replace(/\s+/g," ")
    .replace(/^[\s“"«]+|[\s.,!?;:“”"»]+$/g,"");
}

function gradeExercise(item,state) {
  return (item.auto || []).map(([label,answers])=>{
    const entered = state.answers[label] || "";
    const normalized = normalizeExerciseAnswer(entered);
    return {label,entered,answers,correct:Boolean(normalized) &&
      answers.some(answer=>normalizeExerciseAnswer(answer)===normalized)};
  });
}

function renderExerciseCheck(item,state) {
  const checked = gradeExercise(item,state);
  const expectedPage = item.keyPage;
  const autoFeedback = checked.length?`<p><strong>${checked.filter(row=>row.correct).length} of ${checked.length} checked items matched.</strong> Compare the highlighted answers and edit any you want to retry.</p>
    <ul class="exercise-results">${checked.map(row=>`<li class="${row.correct?"answer-match":"answer-retry"}">
      <b>${escapeText(row.label)}.</b> ${row.correct?"Correct":row.entered?"Try again":"Unanswered"}
      ${row.correct?"":`<span lang="fi">${escapeText(row.answers.join(" / "))}</span>`}
    </li>`).join("")}</ul>`:"";
  const comparison = expectedPage
    ?`<details class="reading-details" ${checked.length?"":"open"}><summary>Compare with the printed answer key (page ${expectedPage}${item.keyEnd?`–${item.keyEnd}`:""})</summary>
      <p>Find <strong>Harjoitus ${item.number}</strong> in the relevant chapter or extra exercise section.</p>
      ${Array.from({length:(item.keyEnd || expectedPage)-expectedPage+1},(_,i)=>{
        const page=expectedPage+i;
        return `<a class="text-link" target="_blank" rel="noopener" href="exercises/page-${page}.jpg">Open page ${page} full size</a>
          <img class="exercise-key-image" src="exercises/page-${page}.jpg" alt="Printed textbook answer key, page ${page}" loading="lazy">`;
      }).join("")}
    </details>`
    :`<p>${item.kind==="pronunciation"?"Listen again and compare your vowel or consonant lengths with the model."
      :item.kind==="speaking"?"Check that your reply answers the question and would make sense to a partner. Compare it with the textbook’s example."
      :"Check that each answer follows the instruction and uses the chapter pattern shown in the example."}</p>`;
  return `<section class="feedback exercise-feedback"><h3>${checked.length?"Answer check":expectedPage?"Compare your answers":"Review your work"}</h3>${autoFeedback}${comparison}
    <div class="actions exercise-review-actions">
      <button class="button outline" data-action="work-review-matched" aria-pressed="${state.review==="matched"}">Looks right</button>
      <button class="button outline" data-action="work-review-retry" aria-pressed="${state.review==="retry"}">Try again later</button>
    </div>
  </section>`;
}

function currentExerciseWork() {
  const panel = screen.querySelector("#exercise-workspace");
  if (!panel) return null;
  const {group,number} = panel.dataset;
  const item = exerciseCatalog[group].find(entry=>entry.number===Number(number));
  const work = textbookWork(group);
  const state = work[number] || {answers:{},draft:"",checked:false,review:"",complete:false,updated:0};
  return {group,item,state,work};
}

function saveExerciseDraft(target) {
  const field = target.dataset;
  const context = currentExerciseWork();
  if (!context) return;
  const {group,item,state,work} = context;
  if ("exerciseDraft" in field) state.draft = target.value.slice(0,3500);
  else state.answers[field.exerciseAnswer] = target.value.slice(0,300);
  state.checked = false;
  state.review = "";
  state.updated = Date.now();
  work[item.number]=state;
  persistExerciseWork(group);
  screen.querySelector("#exercise-work-status").textContent = exerciseWorkStatus(state);
  screen.querySelector("#exercise-feedback").innerHTML = "";
}

function handleExerciseWork(action,button) {
  const context = currentExerciseWork();
  if (!context) return;
  const {group,item,state,work} = context;
  if (action==="work-check") {
    if (item.auto?.length && !hasExerciseAnswer(state)) {
      announce("Enter at least one answer to check it.");
      return;
    }
    state.checked = true;
    const result = gradeExercise(item,state);
    if (result.length) state.review=result.every(row=>row.correct)?"matched":"retry";
    screen.querySelector("#exercise-feedback").innerHTML = renderExerciseCheck(item,state);
  } else if (action.startsWith("work-review-")) {
    state.review = action.endsWith("matched")?"matched":"retry";
    screen.querySelector("#exercise-feedback").innerHTML = renderExerciseCheck(item,state);
    screen.querySelector(`[data-action="${action}"]`).focus();
  } else {
    state.complete = !state.complete;
    button.setAttribute("aria-pressed",String(state.complete));
    button.textContent=state.complete?"Mark incomplete":"Mark complete";
  }
  state.updated = Date.now();
  work[item.number]=state;
  persistExerciseWork(group);
  screen.querySelector("#exercise-work-status").textContent = exerciseWorkStatus(state);
}
