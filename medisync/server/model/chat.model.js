const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema({
  userId: { type: String, required: true }, // You can use Firebase UID or email
  sender: { type: String, enum: ["user", "hammy", "consultant"], required: true },
  text: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  context: { type: String, enum: ["hammy", "consultant"], required: true }
});

module.exports = mongoose.model("Chat", chatSchema);