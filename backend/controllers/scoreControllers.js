import User from "../models/User.js";

// Add score
export const addScore = async (req, res) => {
  try {
    const { value } = req.body;

    if (value < 1 || value > 45) {
      return res.status(400).json({ msg: "Score must be between 1 and 45" });
    }

    const user = await User.findById(req.user);

    // Add new score
    user.scores.push({
      value,
      date: new Date()
    });

    // Keep only last 5 scores
    if (user.scores.length > 5) {
      user.scores.shift(); // remove oldest
    }

    await user.save();

    res.json(user.scores);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get scores
export const getScores = async (req, res) => {
  const user = await User.findById(req.user);

  // latest first
  const sorted = user.scores.sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  res.json(sorted);
};