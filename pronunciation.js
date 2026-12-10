const finnishNumberWords = ["nolla","yksi","kaksi","kolme","neljä","viisi","kuusi","seitsemän","kahdeksan","yhdeksän","kymmenen"];

function pronunciationWords(value) {
  const tokens = value.normalize("NFC").match(/[\p{L}\p{M}\p{N}]+(?:[’'-][\p{L}\p{M}\p{N}]+)*/gu) || [];
  return tokens.slice(0,80).map(word=>({
    word,
    key:/^(?:[0-9]|10)$/.test(word)?finnishNumberWords[Number(word)]:word.toLocaleLowerCase("fi")
  }));
}

function comparePronunciation(sentence,transcript) {
  const expected = pronunciationWords(sentence);
  const heard = pronunciationWords(transcript);
  // Prefer alignments with more matched words when two alignments need
  // the same number of edits. Each edit costs more than all possible matches.
  const edit = 1+Math.min(expected.length,heard.length);
  const table = Array.from({length:expected.length+1},(_,i)=>[i*edit,...Array(heard.length).fill(0)]);
  for (let j=0;j<=heard.length;j++) table[0][j]=j*edit;
  for (let i=1;i<=expected.length;i++) {
    for (let j=1;j<=heard.length;j++) {
      const same = expected[i-1].key===heard[j-1].key;
      table[i][j]=Math.min(table[i-1][j-1]+(same?-1:edit),table[i-1][j]+edit,table[i][j-1]+edit);
    }
  }

  const words = [];
  let matched=0;
  let i=expected.length;
  let j=heard.length;
  while (i || j) {
    const a = expected[i-1];
    const b = heard[j-1];
    const same = Boolean(a && b && a.key===b.key);
    if (a && b && table[i][j]===table[i-1][j-1]+(same?-1:edit)) {
      words.push({expected:a.word,heard:b.word,status:same?"matched":"different"});
      matched+=Number(same);
      i--; j--;
    } else if (a && table[i][j]===table[i-1][j]+edit) {
      words.push({expected:a.word,status:"missing"});
      i--;
    } else {
      words.push({heard:b.word,status:"extra"});
      j--;
    }
  }
  return {
    words:words.reverse(), matched, total:expected.length,
    score:words.length?Math.round(100*matched/words.length):0
  };
}

function parseSpeakingScore(value) {
  if (!value || !Number.isSafeInteger(value.attempts) || value.attempts<1 ||
      !Number.isInteger(value.best) || value.best<0 || value.best>100 ||
      !Number.isInteger(value.latest) || value.latest<0 || value.latest>value.best ||
      !Number.isFinite(value.updated)) return null;
  return {attempts:value.attempts,best:value.best,latest:value.latest,updated:value.updated};
}

function mergeSpeakingScores(current,incoming) {
  if (!current) return incoming;
  const latest = current.updated>=incoming.updated?current:incoming;
  return {
    attempts:Math.max(current.attempts,incoming.attempts),
    best:Math.max(current.best,incoming.best),
    latest:latest.latest,updated:latest.updated
  };
}

function speakingSummary(entry,record) {
  const scores = audioExercises(entry).map(item=>record.pronunciation?.[item.speakId]).filter(Boolean);
  const bestTotal = scores.reduce((total,score)=>total+score.best,0);
  return {
    scored:scores.length,
    average:scores.length?Math.round(bestTotal/scores.length):null,
    attempts:scores.reduce((total,score)=>total+score.attempts,0)
  };
}

let recognition;
let recognitionTimer;
let pronunciationResult;
let pronunciationMessage = "";
let pronunciationPhase = "";

const recognitionErrors = {
  "not-allowed":"Allow microphone and speech recognition access in your browser settings, then try again.",
  "service-not-allowed":"Speech recognition is blocked here. Try the same page in your phone’s main browser.",
  "audio-capture":"The browser couldn’t access your microphone. Check that it’s enabled and try again.",
  "no-speech":"No speech was detected. Wait for “Listening…” before you start, then say the full sentence.",
  "network":"The browser’s speech service couldn’t connect. Check your connection and try again.",
  "language-not-supported":"Finnish speech recognition isn’t available in this browser. You can still record and compare your voice."
};

function recognitionConstructor() {
  return window.SpeechRecognition || window.webkitSpeechRecognition;
}

function resetPronunciation() {
  const active = recognition;
  recognition = null;
  clearTimeout(recognitionTimer);
  pronunciationResult = null;
  pronunciationMessage = "";
  pronunciationPhase = "";
  if (active) {
    try { active.abort(); } catch { /* The browser may have already closed the stream. */ }
  }
}

function pronunciationPanel(item) {
  const score = progress.pronunciation[item.speakId];
  const live = Boolean(recognition);
  const supported = Boolean(recognitionConstructor());
  const result = pronunciationResult;
  const status = {
    starting:"Starting the microphone…",
    listening:"Listening… Say the Finnish sentence now.",
    processing:"Checking what you said…"
  }[pronunciationPhase] || pronunciationMessage;
  let feedback = "";
  if (result) {
    const {assessment,transcript} = result;
    const correct = assessment.words.filter(word=>word.status==="matched");
    const retry = assessment.words.filter(word=>word.status==="different" || word.status==="missing");
    const extra = assessment.words.filter(word=>word.status==="extra");
    const tags = (words,key)=>words.map(word=>`<span lang="fi">${escapeText(word[key])}</span>`).join("");
    feedback = `<div class="pronunciation-feedback" role="status">
      <h3>${assessment.score}% word match</h3>
      <p>The browser heard <strong lang="fi">${escapeText(transcript)}</strong></p>
      <div class="feedback-words">
        <div><strong>Matched</strong><div class="word-chips matched">${correct.length?tags(correct,"expected"):"No words matched yet."}</div></div>
        <div><strong>Try again</strong><div class="word-chips retry">${retry.length?retry.map(word=>
          `<span><b lang="fi">${escapeText(word.expected)}</b>${word.heard?` · heard <i lang="fi">${escapeText(word.heard)}</i>`:" · missed"}</span>`
        ).join(""):"All target words matched."}</div></div>
        ${extra.length?`<div><strong>Extra words heard</strong><div class="word-chips retry">${tags(extra,"heard")}</div></div>`:""}
      </div>
      <p class="pronunciation-tip"><strong>Practice tip.</strong> ${escapeText(item.tip)}</p>
    </div>`;
  }
  return `<section class="pronunciation-panel" aria-label="Pronunciation feedback">
    <h3>Pronunciation check</h3>
    <p>Say the whole sentence. Your score reflects the words the browser recognizes.</p>
    ${supported
      ?`<p class="recognition-privacy">Your browser may use an online speech service. The app saves only your scores.</p>
        <div class="actions"><button class="button outline" data-action="audio-assess" ${pronunciationPhase==="processing"?"disabled":""}>${live?"Finish speaking":result?"Check again":"Check my pronunciation"}</button>
        ${score?`<span class="progress-copy">Best ${score.best}%</span>`:""}</div>`
      :'<p>Speech recognition is unavailable here. Open the app in your phone’s main browser, or record yourself below and compare with the example.</p>'}
    <p role="status" aria-live="polite">${status}</p>
    ${feedback}
  </section>`;
}

function updatePronunciationPanel(item,focus=false) {
  const panel = screen.querySelector("#pronunciation-area");
  if (!panel) return;
  panel.innerHTML = pronunciationPanel(item);
  if (focus) panel.querySelector('[data-action="audio-assess"]')?.focus({preventScroll:true});
}

function checkPronunciation(item) {
  if (recognition) {
    pronunciationPhase = "processing";
    updatePronunciationPanel(item);
    try { recognition.stop(); } catch { failRecognition(recognition,item,"No speech was detected. Try again."); }
    return;
  }
  if (microphone?.state==="recording" || microphonePending) {
    announce("Finish your practice recording before starting a pronunciation check.");
    return;
  }
  const Recognizer = recognitionConstructor();
  if (!Recognizer) return;
  modelPlayer?.pause();
  const player = screen.querySelector(".audio-recording audio");
  player?.pause();
  if (window.speechSynthesis) window.speechSynthesis.cancel();

  let active;
  try { active = new Recognizer(); }
  catch { failRecognition(null,item,"Speech recognition couldn’t start in this browser."); return; }
  recognition = active;
  pronunciationPhase = "starting";
  pronunciationMessage = "";
  pronunciationResult = null;
  active.lang = "fi-FI";
  active.interimResults = false;
  active.continuous = false;
  active.maxAlternatives = 1;
  active.onstart = ()=>{
    if (recognition!==active || pronunciationPhase!=="starting") return;
    pronunciationPhase = "listening";
    updatePronunciationPanel(item,true);
  };
  active.onresult = event=>{
    if (recognition!==active) return;
    const transcript = Array.from(event.results)
      .filter(entry=>entry.isFinal!==false)
      .map(entry=>entry[0]?.transcript || "").join(" ").trim();
    if (!pronunciationWords(transcript).length) return;
    const assessment = comparePronunciation(item.finnish,transcript);
    const previous = progress.pronunciation[item.speakId];
    progress.pronunciation[item.speakId] = {
      attempts:(previous?.attempts ?? 0)+1,
      best:Math.max(previous?.best ?? 0,assessment.score),
      latest:assessment.score,updated:Date.now()
    };
    pronunciationResult = {assessment,transcript};
    pronunciationPhase = "";
    pronunciationMessage = "";
    recognition = null;
    clearTimeout(recognitionTimer);
    saveProgress();
    updatePronunciationPanel(item,true);
  };
  active.onerror = event=>failRecognition(active,item,recognitionErrors[event.error] || "Speech recognition stopped. Try again.");
  active.onnomatch = ()=>failRecognition(active,item,"The browser couldn’t recognize that attempt. Try again with the slow model first.");
  active.onend = ()=>failRecognition(active,item,recognitionErrors["no-speech"]);
  updatePronunciationPanel(item,true);
  try {
    active.start();
    recognitionTimer = setTimeout(()=>{
      failRecognition(active,item,"The check timed out. Try the sentence again.");
      try { active.abort(); } catch { /* The connection may have closed first. */ }
    },20000);
  } catch { failRecognition(active,item,"Speech recognition couldn’t start. Try your phone’s main browser."); }
}

function failRecognition(active,item,message) {
  if (recognition!==active) return;
  recognition = null;
  clearTimeout(recognitionTimer);
  pronunciationPhase = "";
  pronunciationMessage = message;
  updatePronunciationPanel(item,true);
}
