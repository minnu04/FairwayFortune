import User from "../models/User.js";

// Subscribe user
export const subscribe = async (req, res) => {
  try {
    const { plan } = req.body; // monthly / yearly

    const user = await User.findById(req.user);

    let expiry = new Date();

    if (plan === "monthly") {
      expiry.setMonth(expiry.getMonth() + 1);
    } else if (plan === "yearly") {
      expiry.setFullYear(expiry.getFullYear() + 1);
    }

    user.subscription = {
      type: plan,
      expiryDate: expiry
    };

    await user.save();

    res.json({ message: "Subscribed successfully", subscription: user.subscription });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Check subscription
export const checkSubscription = async (req, res) => {
  const user = await User.findById(req.user);

  if (!user.subscription || !user.subscription.expiryDate) {
    return res.json({ active: false });
  }

  const isActive = new Date() < new Date(user.subscription.expiryDate);

  res.json({
    active: isActive,
    expiryDate: user.subscription.expiryDate
  });
};