import User from "../models/User.js";

// Generate 5 random numbers (1–45)
const generateNumbers = () => {
  const nums = new Set();

  while (nums.size < 5) {
    nums.add(Math.floor(Math.random() * 45) + 1);
  }

  return Array.from(nums);
};

// Run draw
export const runDraw = async (req, res) => {
  try {
    const drawNumbers = generateNumbers();

    const users = await User.find();

    let winners = {
      match5: [],
      match4: [],
      match3: []
    };

    users.forEach(user => {
      const userScores = user.scores.map(s => s.value);

      const matches = drawNumbers.filter(num =>
        userScores.includes(num)
      ).length;

      if (matches === 5) winners.match5.push(user._id);
      else if (matches === 4) winners.match4.push(user._id);
      else if (matches === 3) winners.match3.push(user._id);
    });

    res.json({
      drawNumbers,
      winners
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};