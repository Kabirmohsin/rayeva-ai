const Groq = require('groq-sdk');

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const generateProposal = async (company, industry, headcount, budget) => {
  const prompt = `
You are a B2B sustainable procurement specialist.
Generate a product proposal and return ONLY valid JSON, no extra text, no markdown:
{
  "recommended_products": [
    {
      "name": "<product name>",
      "category": "<category>",
      "unit_price": <number>,
      "quantity": <number>,
      "subtotal": <unit_price * quantity>
    }
  ],
  "budget_allocation": {
    "total": <same as budget>,
    "spent": <sum of all subtotals>,
    "remaining": <total - spent>
  },
  "impact_summary": "<2-3 lines about sustainability impact of this product mix>"
}

Rules:
- Recommend 3-5 sustainable products
- Total spent must NOT exceed budget of ${budget}
- Products must suit the industry and team size
- All prices in USD

Company: ${company}
Industry: ${industry}
Team Size: ${headcount}
Budget: $${budget}
  `;

  const response = await client.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.3
  });

  const raw = response.choices[0].message.content;
  const parsed = JSON.parse(raw);

  return { parsed, prompt, raw };
};

module.exports = generateProposal;