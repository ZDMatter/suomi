let audioRound;
let modelPlayer;
let microphone;
let microphonePending = false;
let microphoneRequest;
let recordingURL;
let recordingTimer;

function audioProgress(entry, record) {
  const exercises = audioExercises(entry);
  return {
    total:exercises.length,
    listening:exercises.filter(item=>record.items[item.listenId]?.correct>0).length,
    speaking:exercises.filter(item=>record.items[item.speakId]?.correct>0).length
  };
}

function startAudioRound(mode) {
  clearAudio();
  const exercises = audioExercises(chapter);
  const key = mode==="listen"?"listenId":"speakId";
  const ready = exercises.filter(item=>{
    const mark = progress.items[item[key]];
    return !mark?.correct || mark.missed;
  });
  const queue = [...mix(ready),...mix(exercises.filter(item=>!ready.includes(item)))];
  const cards = queue.map(item=>({
    ...item, choices:mix(exercises.map(option=>option.english))
  }));
  audioRound = {mode,cards,index:0,points:0,selected:null,heard:false};
}

function renderAudioRound(mode) {
  if (!audioRound || audioRound.mode!==mode) startAudioRound(mode);
  const {cards,index,points,selected,heard} = audioRound;
  const item = cards[index];
  const listening = mode==="listen";
  const title = listening?"Finnish listening":"Finnish speaking";
  if (!item) {
    screen.innerHTML = heading("Round complete!", listening
      ? `You recognized ${points} of ${cards.length} sentences.`
      : `You practiced saying ${points} Finnish sentences.`)+
      `<div class="panel actions">
        <button class="button" data-action="audio-again">Practice again</button>
        <a class="button outline" href="#audio/${listening?"speak":"listen"}">${listening?"Try speaking":"Try listening"}</a>
        <a class="text-link" href="#progress">See progress</a>
      </div>`;
    return;
  }
  const checked = selected!==null;
  const options = item.choices.map((choice,i)=>{
    const state = checked ? choice===item.english?"correct":choice===selected?"wrong":"" : "";
    return `<button class="answer ${state}" data-action="audio-answer" data-index="${i}" ${checked || !heard?"disabled":""}>${escapeText(choice)}</button>`;
  }).join("");
  const playback = `<div class="actions">
      <button class="button" data-action="audio-slow">Play slowly</button>
      <button class="button outline" data-action="audio-normal">Normal speed</button>
    </div>`;
  screen.innerHTML = heading(title,listening
    ?"Start with slow audio, then pick the meaning of the Finnish sentence."
    :"Play the slow example, repeat aloud, then try it at normal speed.")+
    `<section class="panel focus-panel audio-panel">
      <span class="progress-copy">Sentence ${index+1} of ${cards.length}</span>
      ${meter(index+Number(checked),cards.length,"Audio round progress")}
      ${listening
        ?`<h2 class="question" tabindex="-1">What did you hear?</h2>${playback}
          <div class="answers" aria-label="Meanings">${options}</div>
          ${checked?`<div class="feedback" role="status"><strong>${selected===item.english?"Correct!":"Here’s what you heard"}</strong><p lang="fi">${escapeText(item.finnish)}</p><p>${escapeText(item.english)}</p></div>
          <button class="button" data-action="audio-next">${index+1===cards.length?"See results":"Next sentence"}</button>`:""}`
        :`<h2 class="question" tabindex="-1" lang="fi">${escapeText(item.finnish)}</h2><p>${escapeText(item.english)}</p>
          ${playback}
          <div id="pronunciation-area">${pronunciationPanel(item)}</div>
          <div class="audio-recording">
            <p>Say the sentence aloud. You can record yourself and compare with the example. Your recording stays here until you leave this sentence.</p>
            <div class="actions">
              <button class="button outline" data-action="audio-record" ${microphonePending?"disabled":""}>${microphone?.state==="recording"?"Stop recording":microphonePending?"Waiting for microphone…":"Record myself"}</button>
              ${recordingURL?`<audio controls src="${escapeText(recordingURL)}" aria-label="Your recording"></audio>`:""}
            </div>
          </div>
          <button class="button" data-action="audio-complete" ${heard?"":"disabled"}>${index+1===cards.length?"I said it · Finish":"I said it · Next"}</button>`}
      <p class="audio-credit">Finnish model voice: <a href="https://huggingface.co/rhasspy/piper-voices/blob/main/fi/fi_FI/harri/medium/MODEL_CARD" target="_blank" rel="noopener">Piper Harri</a></p>
    </section>`;
}

function stopRecording(discard) {
  clearTimeout(recordingTimer);
  const current = microphone;
  if (!current) return;
  if (discard) current.onstop = null;
  if (current.state!=="inactive") current.stop();
  current.stream.getTracks().forEach(track=>track.stop());
  microphone = null;
}

function clearAudio() {
  resetPronunciation();
  modelPlayer?.pause();
  modelPlayer = null;
  stopRecording(true);
  microphoneRequest = null;
  microphonePending = false;
  if (recordingURL) URL.revokeObjectURL(recordingURL);
  recordingURL = null;
}

async function recordExample() {
  if (microphone?.state==="recording") {
    stopRecording(false);
    return;
  }
  if (microphonePending) return;
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder==="undefined") {
    announce("Recording is unavailable here. You can still say the sentence aloud.");
    return;
  }
  const request = {};
  microphoneRequest = request;
  microphonePending = true;
  modelPlayer?.pause();
  renderAudioRound("speak");
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({audio:true});
    if (microphoneRequest!==request) {
      stream.getTracks().forEach(track=>track.stop());
      return;
    }
    microphone = new MediaRecorder(stream);
    const chunks = [];
    microphone.ondataavailable = ({data})=> { if (data.size) chunks.push(data); };
    microphone.onstop = ()=>{
      if (microphoneRequest!==request || audioRound?.mode!=="speak") return;
      if (recordingURL) URL.revokeObjectURL(recordingURL);
      recordingURL = chunks.length?URL.createObjectURL(new Blob(chunks,{type:chunks[0].type})):null;
      renderAudioRound("speak");
      if (!recordingURL) announce("No recording was captured. Try again or say it aloud.");
    };
    microphone.start();
    microphonePending = false;
    recordingTimer = setTimeout(()=>stopRecording(false),30000);
    renderAudioRound("speak");
    screen.querySelector('[data-action="audio-record"]').focus();
  } catch {
    stream?.getTracks().forEach(track=>track.stop());
    if (microphoneRequest!==request) return;
    microphonePending = false;
    microphone = null;
    renderAudioRound("speak");
    announce("The microphone wasn’t available. Say the sentence aloud to keep practicing.");
  }
}

function playExample(item,slow) {
  modelPlayer?.pause();
  const player = new Audio(item.file);
  modelPlayer = player;
  player.playbackRate = slow ? .75 : 1;
  player.preservesPitch = true;
  player.onended = ()=>{
    if (player!==modelPlayer || audioRound?.cards[audioRound.index]!==item) return;
    if (audioRound.heard) return;
    audioRound.heard = true;
    const selector = audioRound.mode==="speak"?'[data-action="audio-complete"]':'[data-action="audio-answer"]';
    screen.querySelectorAll(selector).forEach(button=>{button.disabled=false;});
  };
  player.play().catch(()=>{
    if (player===modelPlayer) announce("Audio couldn’t play. Reconnect or reload and try again.");
  });
}

function handleAudioAction(action,index) {
  if (!audioRound) return;
  const {mode,cards} = audioRound;
  const item = cards[audioRound.index];
  if (action==="audio-again") {
    startAudioRound(mode);
    renderAudioRound(mode);
    (screen.querySelector(".question")||screen).focus();
    return;
  }
  if (!item) return;
  if (action==="audio-slow" || action==="audio-normal") {
    if (recognition) {
      announce("Finish the pronunciation check before playing the example.");
    } else if (microphone?.state==="recording" || microphonePending) {
      announce("Stop recording before playing the example.");
    } else playExample(item,action==="audio-slow");
  } else if (action==="audio-record" && mode==="speak") {
    if (recognition) announce("Finish the pronunciation check before recording yourself.");
    else void recordExample();
  } else if (action==="audio-assess" && mode==="speak") {
    checkPronunciation(item);
  } else if (action==="audio-answer" && mode==="listen" && audioRound.heard && audioRound.selected===null) {
    const choice = item.choices[Number(index)];
    if (!choice) return;
    audioRound.selected = choice;
    const correct = choice===item.english;
    audioRound.points += Number(correct);
    recordAnswer(item.listenId,correct);
    renderAudioRound(mode);
    screen.querySelector('[data-action="audio-next"]').focus();
  } else if ((action==="audio-next" && mode==="listen" && audioRound.selected!==null) ||
             (action==="audio-complete" && mode==="speak" && audioRound.heard)) {
    if (mode==="speak") {
      recordAnswer(item.speakId,true);
      audioRound.points++;
    }
    clearAudio();
    audioRound.index++;
    audioRound.selected=null;
    audioRound.heard=false;
    renderAudioRound(mode);
    (screen.querySelector(".question")||screen).focus();
  }
}
