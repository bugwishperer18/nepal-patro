// Runs after the website's own scripts, and only in the Android app.
(() => {
  if (window.nepalPatroCheckDay) return;
  const app = window.NepalPatroApp;
  const root = document.documentElement;

  // A WebView has no share sheet and cannot save a file from a page, so the app does both.
  Object.defineProperty(navigator, "share", { value: async ({ text = "", url = "" }) => app.share(text, url), configurable: true });
  window.downloadTextFile = (name, text, type = "text/plain") => app.save(name, text, type);

  const words = { en: "Add widgets to your home screen", ne: "होम स्क्रिनमा विजेट राख्नुहोस्" };
  const buttons = [".month-panel", ".site-footer .wrap"].map((place) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "secondary-button";
    button.addEventListener("click", () => app.widgets());
    document.querySelector(place)?.append(button);
    return button;
  });

  const tell = () => {
    const language = localStorage.getItem("nepalPatro:language") || "en";
    buttons.forEach((button) => { button.textContent = words[language] || words.en; });
    app.looks(language, localStorage.getItem("nepalPatro:theme"), root.dataset.theme === "dark");
  };
  new MutationObserver(tell).observe(root, { attributes: true, attributeFilter: ["lang", "data-theme"] });
  tell();

  // The new day needs a reload, which would lose a note that is being written. That waits until its window closes.
  const writing = () => !modalBackdrop.hidden && noteBox.value.trim() !== (localStorage.getItem(`note:${activeDay}`) || "");
  let day = getNepalDateKey();
  window.nepalPatroCheckDay = () => {
    if (day === getNepalDateKey() || writing()) return;
    day = getNepalDateKey();
    location.reload();
  };
  new MutationObserver(() => { if (modalBackdrop.hidden) nepalPatroCheckDay(); }).observe(modalBackdrop, { attributes: true, attributeFilter: ["hidden"] });
})();
