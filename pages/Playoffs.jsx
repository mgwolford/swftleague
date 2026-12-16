import { useState } from "react";
import "../styles/Playoffs.css";

const playoffSeasons = [2020, 2021, 2022, 2023, 2024, 2025];

export default function Playoffs() {
  const [selectedSeason, setSelectedSeason] = useState(2025);

  return (
    <main className="playoffs-page">
      <header className="playoffs-header">
        <p className="playoffs-eyebrow">Super Wacky Fun Times</p>
        <h1>Playoff History</h1>
        <p className="playoffs-intro">
          Relive every postseason, from the opening matchup to the league
          champion.
        </p>
      </header>

      <section className="playoffs-records-note">
        <h2>All-Time Playoff Records</h2>
        <p>
          Manager playoff records, appearances, and championships will be
          summarized here once the season results are added.
        </p>
      </section>

      <nav className="playoffs-seasons" aria-label="Choose a playoff season">
        {playoffSeasons.map((season) => (
          <button
            key={season}
            type="button"
            className={`playoffs-season${
              selectedSeason === season ? " is-selected" : ""
            }`}
            aria-pressed={selectedSeason === season}
            onClick={() => setSelectedSeason(season)}
          >
            {season}
          </button>
        ))}
      </nav>

      <section className="playoffs-season-content" aria-live="polite">
        <div className="playoffs-season-heading">
          <div>
            <p className="playoffs-eyebrow">Season</p>
            <h2>{selectedSeason} Playoffs</h2>
          </div>
          <span className="playoffs-status">Results coming soon</span>
        </div>

        <div className="playoffs-empty-state">
          <div className="playoffs-trophy" aria-hidden="true">🏆</div>
          <h3>Let the postseason story unfold</h3>
          <p>
            Matchups, scores, and the champion for {selectedSeason} will appear
            here.
          </p>
        </div>
      </section>

      
    </main>
  );
}
