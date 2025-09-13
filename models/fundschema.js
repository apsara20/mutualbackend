const mongoose = require('mongoose');

const fundSchema = new mongoose.Schema({
  schemeCode: { type: Number, required: true, unique: true },
  schemeName: { type: String, required: true },
  isinGrowth: { type: String },
  isinDivReinvestment: { type: String },
  fundHouse: { type: String },
  schemeType: { type: String },
  schemeCategory: { type: String },
  // add other fields you care about
}, { timestamps: true });

module.exports = mongoose.model('Fund', fundSchema);
