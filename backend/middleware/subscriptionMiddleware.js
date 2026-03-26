import User from "../models/User.js";

export const checkActiveSubscription = async (req, res, next) => {
  const user = await User.findById(req.user);

  if (!user.subscription || new Date() > new Date(user.subscription.expiryDate)) {
    return res.status(403).json({ msg: "Subscription required" });
  }

  next();
};