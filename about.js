const aboutDetails = {
  designer: "D Matter and Rigby L",
  contactEmail: ""
  
};

function aboutPage() {
  const { designer, contactEmail } = aboutDetails;
  const contactLink = "mailto:" + encodeURIComponent(contactEmail).replace("%40", "@");
  screen.innerHTML = `<div class="page-title">
    <h1>About Moi! Finnish</h1>
  </div>
  <section class="panel about-panel" aria-labelledby="about-purpose">
    <h2 id="about-purpose">Purpose</h2>
    <p>Moi! Finnish helps beginners practice Finnish at their own pace. The nine chapters include readings with English translations, grammar, vocabulary, listening, speaking, and interactive exercises. Lessons, recordings, and exercises are available offline after activation.</p>
    ${designer ? `<div><h2>Designer</h2><p>${escapeText(designer)}</p></div>` : ""}
    ${contactEmail ? `<div><h2>Contact</h2><p><a href="${contactLink}">${escapeText(contactEmail)}</a></p></div>` : ""}
  </section>`;
}
