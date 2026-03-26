import User from "../models/User.js";
import Charity from "../models/Charity.js";

export const getDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.user)
      .populate("charity.charityId");

    const isActive =
      user.subscription &&
      new Date() < new Date(user.subscription.expiryDate);

    res.json({
      name: user.name,
      subscription: {
        type: user.subscription?.type || "inactive",
        active: isActive,
        expiry: user.subscription?.expiryDate
      },
      scores: user.scores,
      charity: user.charity,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};