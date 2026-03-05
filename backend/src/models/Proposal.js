const mongoose = require('mongoose');

const proposalSchema = new mongoose.Schema({
  company: String,
  industry: String,
  headcount: Number,
  budget: Number,
  recommended_products: [
    {
      name: String,
      category: String,
      unit_price: Number,
      quantity: Number,
      subtotal: Number
    }
  ],
  budget_allocation: {
    total: Number,
    spent: Number,
    remaining: Number
  },
  impact_summary: String,
  prompt_log: {
    prompt_sent: String,
    ai_response_raw: String
  },
  created_at: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Proposal', proposalSchema);