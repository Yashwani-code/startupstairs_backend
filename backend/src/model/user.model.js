// const mongoose = require('mongoose');

// const userSchema = new mongoose.Schema({
    
//   name: { 
//     type: String,
//     required: true, 
//     trim: true,
//     index:true,
//  },
//   email: { 
//     type: String, 
//     required: true, 
//     unique: true, 
//     lowercase: true, 
//     trim: true 
// },
//   password: { 
//     type: String, 
//     required: [true, "Password is required"], 
//     // select: false 
// }, // don't return by default

// refreshtoken:{
//     type:String,
// },
//   role: { type: String, default: 'user' },
//   isVerified: { type: Boolean, default: false },
//   createdAt: { type: Date, default: Date.now }
// });

// module.exports = mongoose.model('User', userSchema);
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false }, // don't return by default
  role: { type: String, default: 'user' },
  isVerified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
