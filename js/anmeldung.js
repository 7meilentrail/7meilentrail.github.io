// Use the direct link when opening the file locally or if RaceResult is unavailable.
if (location.protocol !== "file:") {
  const loader = document.createElement("script");
  loader.src = "https://my.raceresult.com/RRPublish/load.js?lang=de";
  loader.addEventListener("load", showParticipants);
  document.body.appendChild(loader);
}

function showParticipants() {
  const list = document.getElementById("divRRPublish");
  const link = document.getElementById("rrFallback");
  const observer = new MutationObserver(() => {
    if (list.querySelector("table, iframe")) {
      link.hidden = true;
      observer.disconnect();
    }
  });
  observer.observe(list, { childList: true, subtree: true });

  // 2026 participant list. The 2027 registration uses a different event ID.
  const participants = new RRPublish(list, 370042, "participants");
  participants.ShowTimerLogo = true;
  participants.ShowInfoText = false;
}
