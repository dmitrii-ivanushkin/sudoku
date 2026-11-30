const getPuzzle = async (d) => {
  const res = await fetch("https://youdosudoku.com/api/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.API_KEY,
    },
    body: JSON.stringify({
      difficulty: d,
      solution: true,
      array: false,
    }),
  });

  return res.json();
};

(async () => {
  for (let i = 0; i < 16; i++) {
    let d = "easy";
    let dbD = "Easy";

    if (i < 4) {
      d = "easy";
      dbD = "Easy";
    } else if (i < 8) {
      d = "medium";
      dbD = "Medium";
    } else if (i < 12) {
      d = "hard";
      dbD = "Hard";
    } else if (i < 16) {
      d = "hard";
      dbD = "Extreme";
    }

    const res = await getPuzzle(d);

    console.log(
      `INSERT INTO challenges (id, difficulty, day, clues, solution) VALUES (${i + 1}, "${dbD}", NULL, "${res.puzzle}", "${res.solution}");`,
    );
  }
})();
