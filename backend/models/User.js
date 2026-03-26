import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,

 subscription: {
  type: {
    type: String,
    enum: ["monthly", "yearly", "inactive"],
    default: "inactive"
  },
  expiryDate: Date
},

  scores: [
  {
    value: Number,
    date: Date
  }
],
  charity: {
  charityId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Charity"
  },
  isAdmin: {
  type: Boolean,
  default: false
},
  percentage: {
    type: Number,
    default: 10
  }
} });

export default mongoose.model("User", userSchema);