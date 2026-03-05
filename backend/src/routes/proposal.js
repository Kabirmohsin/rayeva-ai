const express = require('express');
const router = express.Router();
const generateProposal = require('../ai/proposal');
const Proposal = require('../models/Proposal');

router.post('/', async (req, res) => {
  try {
    const { company, industry, headcount, budget } = req.body;

    // Validation
    if (!company || !industry || !headcount || !budget) {
      return res.status(400).json({ 
        error: 'company, industry, headcount, budget sab required hain' 
      });
    }

    if (budget <= 0) {
      return res.status(400).json({ 
        error: 'Budget 0 se zyada hona chahiye' 
      });
    }

    // AI Call
    const { parsed, prompt, raw } = await generateProposal(
      company, industry, headcount, budget
    );

    // Save to DB
    const proposal = await Proposal.create({
      company,
      industry,
      headcount,
      budget,
      ...parsed,
      prompt_log: {
        prompt_sent: prompt,
        ai_response_raw: raw
      }
    });

    res.json({
      success: true,
      data: proposal
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;