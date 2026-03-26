import User from "../models/User.js";

export const adminOnly = async (req, res, next) => {
  const user = await User.findById(req.user);

  if (!user || !user.isAdmin) {
    return res.status(403).json({ msg: "Admin access only" });
  }

  next();
};