function readingPage(selection) {
  const chapterReadings = readings[chapter.number] || [];
  const firstUnread = chapterReadings.findIndex(entry=>entry.sections.some(section=>!progress.reading[section.id]));
  const requested = Number.parseInt(selection,10);
  const index = Number.isInteger(requested) && requested>=1 && requested<=chapterReadings.length
    ? requested-1 : Math.max(0,firstUnread);
  const reading = chapterReadings[index];
  const previousChapter = chapterLibrary.find(entry=>entry.number===chapter.number-1);
  const nextChapter = chapterLibrary.find(entry=>entry.number===chapter.number+1);
  screen.innerHTML = `<div class="page-title">
      <span class="eyebrow">Kappale ${chapter.number} · Reading</span>
      <h1 lang="fi">${escapeText(reading.title)}</h1>
      <p>Read the Finnish first. Open the English translation or grammar hints when you need them.</p>
    </div>
    <div class="reader">
      ${chapterReadings.length>1?`<nav class="reader-passages" aria-label="Chapter readings">${chapterReadings.map((entry,i)=>
        `<a href="#read/${i+1}" class="filter-button" lang="fi" ${i===index?'aria-current="page"':""}>${escapeText(entry.title)}</a>`
      ).join("")}</nav>`:""}
      <p class="reader-source"><i>Suomen mestari 1</i> · Gehring and Heinzmann · 2nd edition · Printed ${reading.pages.includes("–")?"pages":"page"} ${reading.pages}</p>
      <div class="reader-options actions">
        <button class="button outline" data-action="reading-hints" aria-pressed="false">Show all hints</button>
        <button class="button outline" data-action="reading-translations" aria-pressed="false">Show all English</button>
        <span class="progress-copy" id="reading-count"></span>
      </div>
      ${reading.sections.map(section=>readingSection(section)).join("")}
      <nav class="reader-next" aria-label="Continue reading">
        ${index>0?`<a class="text-link" href="#read/${index}">Previous reading</a>`
          :previousChapter?`<a class="text-link" href="${chapterLink(previousChapter.number,"read")}">Kappale ${previousChapter.number}</a>`:""}
        ${index+1<chapterReadings.length?`<a class="button" href="#read/${index+2}">Next reading</a>`
          :nextChapter?`<a class="button" href="${chapterLink(nextChapter.number,"read")}">Read Kappale ${nextChapter.number}</a>`
          :'<a class="button" href="#study">Review the study guide</a>'}
      </nav>
    </div>`;
  refreshReadingCount();
}

function readingSection(section) {
  const finnish = section.paragraphs.map(line=>line.text).join(" ");
  const marked = Boolean(progress.reading[section.id]);
  return `<section class="panel reading-section">
    <h2 lang="fi">${escapeText(section.heading)}</h2>
    <div class="reader-body">${section.paragraphs.map(line=>{
      const safe = escapeText(line.text);
      return `<div class="reader-paragraph">${line.speaker
        ?`<p class="reader-dialogue" lang="fi"><strong>${escapeText(line.speaker)}</strong><span>${safe}</span></p>`
        :`<p lang="fi">${safe}</p>`}
        <details class="paragraph-translation">
          <summary><span class="translation-closed">Show English</span><span class="translation-open">Hide English</span></summary>
          <p lang="en">${escapeText(line.english)}</p>
        </details></div>`;
    }).join("")}</div>
    <button class="audio" data-action="read-aloud" data-word="${escapeText(finnish)}">Hear this section</button>
    <details class="reading-details reading-hints">
      <summary>Words and grammar hints</summary>
      <dl>${section.hints.map(([term,meaning])=>
        `<dt lang="fi">${escapeText(term)}</dt><dd>${escapeText(meaning)}</dd>`
      ).join("")}</dl>
    </details>
    <div class="reading-check">
      <h3>Check your understanding</h3>
      <p lang="fi">${escapeText(section.question)}</p>
      <details class="reading-details"><summary>Show answer</summary><p>${escapeText(section.answer)}</p></details>
    </div>
    <button class="button outline reading-mark" data-action="reading-mark" data-id="${section.id}" aria-pressed="${marked}">${marked?"Undo mark as read":"Mark section as read"}</button>
  </section>`;
}

function chapterReadingSections(entry) {
  return readings[entry.number].flatMap(reading=>reading.sections);
}

function readingStats(sections,record=progress) {
  return {
    done:sections.filter(section=>record.reading?.[section.id]===true).length,
    total:sections.length
  };
}

function refreshReadingCount() {
  const {done,total} = readingStats(chapterReadingSections(chapter));
  screen.querySelector("#reading-count").textContent = `${done} of ${total} sections read`;
}

function handleReadingAction(action,button) {
  if (action==="reading-mark") {
    const id = button.dataset.id;
    const marked = !progress.reading[id];
    if (marked) progress.reading[id]=true;
    else delete progress.reading[id];
    saveProgress();
    button.setAttribute("aria-pressed",String(marked));
    button.textContent=marked?"Undo mark as read":"Mark section as read";
    refreshReadingCount();
    announce(marked?"Section marked as read.":"Section marked as unread.");
    return;
  }
  const hints = action==="reading-hints";
  const panels = Array.from(screen.querySelectorAll(hints?".reading-hints":".paragraph-translation"));
  const expanded = panels.some(details=>!details.open);
  panels.forEach(details=> { details.open=expanded; });
  button.setAttribute("aria-pressed",String(expanded));
  button.textContent = `${expanded?"Hide":"Show"} all ${hints?"hints":"English"}`;
}

function readingProgressPanel() {
  const {done,total} = readingStats(chapterReadingSections(chapter));
  return `<section class="panel review-note">
    <h2>Reading progress</h2>
    <p>${done} of ${total} sections read. Use “Mark section as read” as you finish each section.</p>
    <div class="reading-progress-meter">${meter(done,total,"Reading progress")}</div>
    <ul class="reading-progress-list">${readings[chapter.number].map((reading,index)=>{
      const part = readingStats(reading.sections);
      return `<li><a class="text-link" href="#read/${index+1}" lang="fi">${escapeText(reading.title)}</a>
        <span>${part.done}/${part.total}</span></li>`;
    }).join("")}</ul>
    <a class="button outline" href="#read">Continue reading</a>
  </section>`;
}
