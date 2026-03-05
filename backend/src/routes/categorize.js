const express = require('express');
const router = express.Router();
const categorizeProduct = require('../ai/categorize');
const Product = require('../models/Product');

router.post('/', async (req, res) => {
  try {
    const { name, description } = req.body;

    // Validation
    if (!name || !description) {
      return res.status(400).json({ error: 'Name and description required' });
    }

    // AI Call
    const { parsed, prompt, raw } = await categorizeProduct(name, description);

    // Save to DB
    const product = await Product.create({
      name,
      description,
      ...parsed,
      prompt_log: {
        prompt_sent: prompt,
        ai_response_raw: raw
      }
    });

    res.json({
      success: true,
      data: product
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;