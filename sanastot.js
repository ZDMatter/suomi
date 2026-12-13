const finnishWordOrder = new Intl.Collator("fi", { sensitivity: "base" });
const englishWordOrder = new Intl.Collator("en", { sensitivity: "base" });
const sanastotFilters = { chapter: "", order: "chapter", query: "" };

function sanastotPage() {
  screen.innerHTML = `<div class="page-title">
    <h1 lang="fi">Sanastot</h1>
    <p>Finnish–English vocabulary from Seija Koski’s Suomen mestari 1 glossary.</p>
  </div>
  <section class="sanastot" aria-label="Finnish–English vocabulary">
    <div class="sanastot-filters">
      <label for="sanastot-chapter">Kappale
        <select id="sanastot-chapter">
          <option value="">All chapters</option>
          <option value="0">Introduction</option>
          ${chapterLibrary.map(({ number, title }) => `<option value="${number}">${number} · ${escapeText(title)}</option>`).join("")}
        </select>
      </label>
      <label for="sanastot-order">Sort by
        <select id="sanastot-order">
          <option value="chapter">Kappale</option>
          <option value="finnish">Finnish A–Ö</option>
          <option value="english">English A–Z</option>
        </select>
      </label>
      <label for="sanastot-query">Find a word
        <input id="sanastot-query" type="search" placeholder="Finnish or English">
      </label>
    </div>
    <p id="sanastot-count" role="status"></p>
    <div class="panel sanastot-results">
      <table class="sanastot-table" aria-label="Vocabulary results">
        <thead><tr><th scope="col">Finnish</th><th scope="col">English</th><th scope="col">Kappale</th></tr></thead>
        <tbody id="sanastot-rows"></tbody>
      </table>
    </div>
  </section>`;

  const picker = screen.querySelector("#sanastot-chapter");
  const sort = screen.querySelector("#sanastot-order");
  const search = screen.querySelector("#sanastot-query");
  const count = screen.querySelector("#sanastot-count");
  const rows = screen.querySelector("#sanastot-rows");
  picker.value = sanastotFilters.chapter;
  sort.value = sanastotFilters.order;
  search.value = sanastotFilters.query;

  function render() {
    const chapter = picker.value;
    const order = sort.value;
    const query = search.value.trim().normalize("NFC").toLowerCase();
    Object.assign(sanastotFilters, { chapter: picker.value, order, query: search.value });

    const matching = sanastotEntries.filter(([number, finnish, english]) =>
      (!chapter || Number(chapter) === number) &&
      (!query || finnish.toLowerCase().includes(query) || english.toLowerCase().includes(query))
    );
    matching.sort((a, b) => {
      if (order === "chapter" && a[0] !== b[0]) return a[0] - b[0];
      if (order === "english") {
        const comparison = englishWordOrder.compare(a[2], b[2]);
        if (comparison) return comparison;
      }
      return finnishWordOrder.compare(a[1], b[1]) || a[0] - b[0] || englishWordOrder.compare(a[2], b[2]);
    });

    count.textContent = `${matching.length} ${matching.length === 1 ? "entry" : "entries"}`;
    rows.innerHTML = matching.length ? matching.map(([number, finnish, english]) =>
      `<tr><th scope="row" lang="fi">${escapeText(finnish)}</th><td>${escapeText(english)}</td><td>${number || "Intro"}</td></tr>`
    ).join("") : '<tr><td colspan="3">No matching words.</td></tr>';
  }

  picker.addEventListener("change", render);
  sort.addEventListener("change", render);
  search.addEventListener("input", render);
  render();
}
