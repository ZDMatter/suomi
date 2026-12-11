const exerciseRanges = [
  [18,27],[40,55],[68,85],[99,113],[126,145],[158,183],[198,219],[235,253],[268,289]
];
const extraExerciseRange = [290,309];
const solutionRange = [329,341];
let exerciseTrack = "";
let exercisePlaybackRate = .75;

function exercisePage(selection,itemSelection) {
  const currentRange = exerciseRanges[chapter.number-1];
  const inRange = (page,[first,last])=>Number.isInteger(page) && page>=first && page<=last;
  const requested = Number(selection);
  const solutions = inRange(requested,solutionRange);
  const extra = inRange(requested,extraExerciseRange);
  const [first,last] = solutions?solutionRange:extra?extraExerciseRange:currentRange;
  const page = inRange(requested,[first,last])?requested:first;
  const group = extra?"extra":String(chapter.number);
  const itemsOnPage = solutions?[]:exerciseCatalog[group].filter(item=>page>=item.page && page<=item.end);
  const item = itemsOnPage.find(entry=>entry.number===Number(itemSelection)) || itemsOnPage[0];
  const file = `exercises/page-${page}.jpg`;
  const title = solutions?"Harjoitusten ratkaisut":extra?"Lisäharjoitukset":"Harjoitukset";
  const tracks = solutions || extra?[]:textbookExerciseAudio[chapter.number] || [];
  const relatedTrack = item && tracks.find(track=>new RegExp(`^Harjoitus ${item.number}(?:\\s|$)`).test(track.label));
  const selected = tracks.some(track=>track.file===exerciseTrack)?exerciseTrack:relatedTrack?.file || "";
  const nextHref = page<last?(item && page<item.end?exerciseLink(item,page+1):`#exercises/${page+1}`)
    :solutions?"#exercises"
    :extra?"#exercises/329"
    :chapter.number<chapterLibrary.length?chapterLink(chapter.number+1,"exercises"):"#exercises/290";
  const nextLabel = page<last?"Next page"
    :solutions?"Chapter exercises"
    :extra?"Answer key"
    :chapter.number<chapterLibrary.length?`Kappale ${chapter.number+1} exercises`:"Extra exercises";

  screen.innerHTML = `<div class="page-title">
    <span class="eyebrow">Kappale ${chapter.number} · Exercises</span>
    <h1 lang="fi">${title}</h1>
    <p>${solutions?"Check your work against the textbook’s answer key."
      :extra?"Extra practice from the end of the textbook."
      :"Choose a textbook exercise, answer it in the app, and check your work."}</p>
  </div>
  <div class="exercise-reader">
    <nav class="reader-passages" aria-label="Exercise sections">
      <a href="#exercises" ${!extra&&!solutions?'aria-current="page"':""}>Chapter exercises</a>
      <a href="#exercises/290" ${extra?'aria-current="page"':""}>Extra exercises</a>
      <a href="#exercises/329" ${solutions?'aria-current="page"':""}>Answer key</a>
    </nav>
    <nav class="exercise-navigation" aria-label="Exercise pages">
      ${page>first?`<a class="text-link" href="#exercises/${page-1}">Previous page</a>`:""}
      <label>Printed page
        <select id="exercise-page-number" aria-label="Printed exercise page">
          ${Array.from({length:last-first+1},(_,index)=>{
            const number = first+index;
            return `<option value="${number}" ${number===page?"selected":""}>${number}</option>`;
          }).join("")}
        </select>
      </label>
      <a class="button" href="${nextHref}">${nextLabel}</a>
    </nav>
    ${tracks.length?`<details class="panel exercise-listening" ${selected?"open":""}>
      <summary>Textbook listening tracks</summary>
      <div class="filters">
        <label>Exercise audio <select id="exercise-track">
          <option value="">Choose an exercise</option>
          ${tracks.map(track=>`<option value="${escapeText(track.file)}" ${track.file===selected?"selected":""}>${escapeText(track.label)}</option>`).join("")}
        </select></label>
        <label>Speed <select id="exercise-speed">
          <option value=".75" ${exercisePlaybackRate===.75?"selected":""}>Slow</option>
          <option value="1" ${exercisePlaybackRate===1?"selected":""}>Normal</option>
        </select></label>
      </div>
      <audio id="exercise-player" controls preload="none" ${selected?`src="${escapeText(selected)}"`:"hidden"} aria-label="Textbook exercise recording"></audio>
    </details>`:""}
    <div class="exercise-layout ${item?"exercise-layout-active":""}">
    ${item?renderExerciseWorkspace(group,item):""}
    <figure class="panel exercise-sheet" id="exercise-sheet" tabindex="-1">
      <figcaption>Suomen mestari 1 · 2nd edition · Printed page ${page}
        <a class="text-link" href="${file}" target="_blank" rel="noopener">Open full size</a>
      </figcaption>
      <img src="${file}" alt="Scanned ${solutions?"answer key":"exercise"} page ${page} from Suomen mestari 1, second edition" width="1025" height="1450" decoding="async">
    </figure>
    </div>
    <div class="actions exercise-footer">
      ${page>first?`<a class="text-link" href="#exercises/${page-1}">Previous page</a>`:""}
      <a class="button" href="${nextHref}">${nextLabel}</a>
    </div>
  </div>`;
  if (selected) changeExerciseSpeed(exercisePlaybackRate);
}

function selectExerciseAudio(file) {
  const player = screen.querySelector("#exercise-player");
  const tracks = textbookExerciseAudio[chapter.number] || [];
  exerciseTrack = tracks.some(track=>track.file===file)?file:"";
  player.pause();
  player.hidden = !exerciseTrack;
  if (exerciseTrack) {
    player.src = exerciseTrack;
    changeExerciseSpeed(exercisePlaybackRate);
  } else {
    player.removeAttribute("src");
    player.load();
  }
}

function changeExerciseSpeed(value) {
  exercisePlaybackRate = Number(value)===1?1:.75;
  const player = screen.querySelector("#exercise-player");
  player.defaultPlaybackRate = exercisePlaybackRate;
  player.playbackRate = exercisePlaybackRate;
}
