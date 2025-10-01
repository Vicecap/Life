(function () {
  async function loadFootballWidget(root) {
    const api = root.getAttribute("data-api");
    const date = root.getAttribute("data-date");
    const team = root.getAttribute("data-team");
    const league = root.getAttribute("data-league");

    const url = `${api}?date=${encodeURIComponent(date)}&team=${encodeURIComponent(team)}&league=${encodeURIComponent(league)}`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      // Widget container
      root.innerHTML = `<div class="football-widget-container"></div>`;
      const container = root.querySelector(".football-widget-container");

      if (!data.sofascore || !data.sofascore.events) {
        container.innerHTML = `<p>No matches found for ${team} on ${date}.</p>`;
        return;
      }

      data.sofascore.events.forEach(ev => {
        const matchHTML = `
          <div class="match-widget">
            <div class="header">
              <h2>${ev.tournament.name}</h2>
              <div class="league-info">${ev.season.name} - Round ${ev.roundInfo?.round || "N/A"}</div>
            </div>
            <div class="teams-section">
              <div class="logos-row">
                <img class="team-logo" src="https://api.sofascore.app/api/v1/team/${ev.homeTeam.id}/image" alt="${ev.homeTeam.name}" />
                <div class="vs-text">VS</div>
                <img class="team-logo" src="https://api.sofascore.app/api/v1/team/${ev.awayTeam.id}/image" alt="${ev.awayTeam.name}" />
              </div>
              <div class="names-row">
                <div class="team-name">${ev.homeTeam.name}</div>
                <div class="team-name">${ev.awayTeam.name}</div>
              </div>
              <div class="score-row">
                <span>${ev.homeScore?.current ?? 0}</span>
                <span class="score-separator">-</span>
                <span>${ev.awayScore?.current ?? 0}</span>
              </div>
              <div class="live-info">
                <p class="status-${ev.status.type.toLowerCase()}">${ev.status.description}</p>
                <p>Start: ${new Date(ev.startTimestamp * 1000).toLocaleString()}</p>
              </div>
            </div>
          </div>
        `;
        container.innerHTML += matchHTML;
      });
    } catch (e) {
      root.innerHTML = `<p>Error loading football widget.</p>`;
      console.error(e);
    }
  }

  // Run on all widget roots
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("#football-widget-root").forEach(loadFootballWidget);
  });
})();
