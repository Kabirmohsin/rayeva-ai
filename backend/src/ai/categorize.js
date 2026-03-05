const Groq = require('groq-sdk');

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const categorizeProduct = async (name, description) => {
  const prompt = `
You are a sustainable product catalog assistant.
Given a product name and description, return ONLY valid JSON, no extra text, no markdown:
{
  "primary_category": "<one of: Electronics | Home & Kitchen | Personal Care | Food & Beverage | Clothing | Office>",
  "sub_category": "<specific sub-category>",
  "seo_tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "sustainability_filters": ["<any of: plastic-free | compostable | vegan | recycled | biodegradable | zero-waste>"]
}

Product Name: ${name}
Description: ${description}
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

module.exports = categorizeProduct;