const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  primary_category: String,
  sub_category: String,
  seo_tags: [String],
  sustainability_filters: [String],
  prompt_log: {
    prompt_sent: String,
    ai_response_raw: String,
  },
  created_at: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Product', productSchema);