document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("scoreForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const playerName = document.getElementById("playerName").value.trim();
    if (!playerName) return;

    // Replace this line with your game's real score variable:
    // Try common ones first:
    const score =
      window.playerScore ??
      window.score ??
      window.currentScore ??
      0;

    const res = await fetch("/api/highscores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ playerName, score })
    });

    const data = await res.json();
    console.log("Saved:", data);
  });
});
