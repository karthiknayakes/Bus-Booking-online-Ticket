const mongoose = require('mongoose');

const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    mobile: { type: String },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    resetToken: { type: String },
    resetExpires: { type: Date }
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);
module.exports = User;
