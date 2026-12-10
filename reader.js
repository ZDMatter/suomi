function readingPage(selection) {
  const chapterReadings = readings[chapter.number] || [];
  const index = Math.max(0,Math.min(chapterReadings.length-1,Number.parseInt(selection,10)-1 || 0));
  const reading = chapterReadings[index];
  const previousChapter = chapterLibrary.find(entry=>entry.number===chapter.number-1);
  const nextChapter = chapterLibrary.find(entry=>entry.number===chapter.number+1);
  screen.innerHTML = `<div class="page-title">
      <span class="eyebrow">Kappale ${chapter.number} · Reading</span>
      <h1 lang="fi">${escapeText(reading.title)}</h1>
      <p>Read the Finnish first. Open the hints when a word or sentence slows you down.</p>
    </div>
    <div class="reader">
      ${chapterReadings.length>1?`<nav class="reader-passages" aria-label="Chapter readings">${chapterReadings.map((entry,i)=>
        `<a href="#read/${i+1}" class="filter-button" lang="fi" ${i===index?'aria-current="page"':""}>${escapeText(entry.title)}</a>`
      ).join("")}</nav>`:""}
      <p class="reader-source"><i>Suomen mestari 1</i> · Gehring and Heinzmann · 2nd edition · Printed ${reading.pages.includes("–")?"pages":"page"} ${reading.pages}</p>
      <div class="reader-options">
        <button class="button outline" data-action="reading-hints" aria-pressed="false">Show all hints</button>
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
}

function readingSection(section) {
  const finnish = section.paragraphs.map(line=>line.text).join(" ");
  return `<section class="panel reading-section">
    <h2 lang="fi">${escapeText(section.heading)}</h2>
    <div class="reader-body" lang="fi">${section.paragraphs.map(line=>{
      const safe = escapeText(line.text);
      return line.speaker
        ?`<p class="reader-dialogue"><strong>${escapeText(line.speaker)}</strong><span>${safe}</span></p>`
        :`<p>${safe}</p>`;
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
  </section>`;
}

function toggleReadingHints(button) {
  const expanded = button.getAttribute("aria-pressed")!=="true";
  screen.querySelectorAll(".reading-hints").forEach(details=> { details.open=expanded; });
  button.setAttribute("aria-pressed",String(expanded));
  button.textContent = expanded?"Hide all hints":"Show all hints";
}
