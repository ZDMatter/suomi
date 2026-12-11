(() => {
  "use strict";

  const key = "moi-finnish-display-v1";
  const defaults = {theme:"light",size:"default"};
  const themes = {light:"#f3f7fc",dark:"#0b1727"};
  const sizes = ["small","default","large","extra-large"];
  const root = document.documentElement;
  const chromeColor = document.querySelector('meta[name="theme-color"]');
  let preferences = {...defaults};

  function fromStorage(raw) {
    try {
      const saved = JSON.parse(raw);
      return {
        theme:Object.hasOwn(themes,saved?.theme)?saved.theme:defaults.theme,
        size:sizes.includes(saved?.size)?saved.size:defaults.size
      };
    } catch {
      return {...defaults};
    }
  }

  function apply() {
    root.dataset.theme = preferences.theme;
    root.dataset.textSize = preferences.size;
    chromeColor?.setAttribute("content",themes[preferences.theme]);
  }

  try { preferences=fromStorage(localStorage.getItem(key)); }
  catch { /* Display controls also work for the current page without storage. */ }
  apply();

  document.addEventListener("DOMContentLoaded",()=>{
    const theme = document.querySelector("#display-theme");
    const size = document.querySelector("#display-size");
    if (!theme || !size) return;

    function syncControls() {
      theme.value=preferences.theme;
      size.value=preferences.size;
    }

    function changeDisplay() {
      preferences={theme:theme.value,size:size.value};
      apply();
      try { localStorage.setItem(key,JSON.stringify(preferences)); }
      catch { /* The applied choice is still available for the current page. */ }
    }

    syncControls();
    theme.addEventListener("change",changeDisplay);
    size.addEventListener("change",changeDisplay);
    window.addEventListener("storage",event=>{
      if (event.key!==key) return;
      preferences=fromStorage(event.newValue);
      apply();
      syncControls();
    });
  },{once:true});
})();
