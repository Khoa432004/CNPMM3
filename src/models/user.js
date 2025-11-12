import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  firstName: {
    type: String
  },
  lastName: {
    type: String
  },
  address: {
    type: String
  },
  phoneNumber: {
    type: String
  },
  gender: {
    type: Boolean,
    default: false // false = Male, true = Female
  },
  image: {
    type: String
  },
  roleId: {
    type: String
  },
  positionId: {
    type: String
  }
}, {
  timestamps: true // tự động tạo createdAt và updatedAt
});

const User = mongoose.model('User', userSchema);

module.exports = User;
