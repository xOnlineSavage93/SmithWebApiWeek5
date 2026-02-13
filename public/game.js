// public/game.js (BROWSER ONLY)
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("scoreForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const playerName = document.getElementById("playerName").value;

    // TODO: replace this with your real score variable from the game
    const score = window.playerScore ?? 0;

    const res = await fetch("/api/highscores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ playerName, score }),
    });

    console.log("Saved:", await res.json());
  });
});
