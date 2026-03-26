import Charity from "../models/Charity.js";
import User from "../models/User.js";

// Get all charities
export const getCharities = async (req, res) => {
  const charities = await Charity.find();
  res.json(charities);
};

// Select charity
export const selectCharity = async (req, res) => {
  try {
    const { charityId, percentage } = req.body;

    const percent = Number(percentage);

    if (percentage < 10) {
      return res.status(400).json({ msg: "Minimum 10% required" });
    }

    const user = await User.findById(req.user);

    user.charity = {
      charityId,
      percentage: percent
    };

    await user.save();

    res.json({ message: "Charity selected successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
