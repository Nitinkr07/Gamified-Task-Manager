function Stats({ xp, streak }) {
  const level = Math.floor(xp / 50);
  const progress = xp % 50;

  let badge = "🔰 Beginner";
  if (level >= 10) badge = "🥇 Gold";
  else if (level >= 5) badge = "🥈 Silver";
  else if (level >= 1) badge = "🥉 Bronze";

  return (
    <div className="card">
      <h2>Level {level}</h2>
      <p>XP: {xp}</p>
      <p>🔥 Streak: {streak}</p>

      <div className="progress-bar">
        <div className="progress" style={{ width: `${(progress / 50) * 100}%` }} />
      </div>

      <h3>{badge}</h3>
    </div>
  );
}

export default Stats;