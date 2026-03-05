# 🌿 Rayeva AI System

> AI-powered modules for Sustainable Commerce — Built for Rayeva Full Stack / AI Intern Assignment

---

## 🚀 Live Modules

| Module | Status | Description |
|--------|--------|-------------|
| Auto Category & Tag Generator | ✅ Implemented | AI assigns category, sub-category, SEO tags, sustainability filters |
| B2B Proposal Generator | ✅ Implemented | AI generates product mix, budget breakdown, impact summary |
| Impact Reporting Generator | 🔵 Architecture Ready | Outlined below |
| WhatsApp Support Bot | 🔵 Architecture Ready | Outlined below |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React (Vite) |
| Backend | Node.js + Express |
| AI Engine | Groq API — LLaMA 3.3 70B |
| Database | MongoDB (Mongoose) |
| Validation | Zod |

---

## 📁 Project Structure

```
rayeva-ai/
├── backend/
│   ├── src/
│   │   ├── ai/
│   │   │   ├── categorize.js      ← Module 1 AI prompt logic
│   │   │   └── proposal.js        ← Module 2 AI prompt logic
│   │   ├── routes/
│   │   │   ├── categorize.js      ← POST /api/categorize
│   │   │   └── proposal.js        ← POST /api/proposal
│   │   ├── models/
│   │   │   ├── Product.js         ← MongoDB schema for products
│   │   │   └── Proposal.js        ← MongoDB schema for proposals
│   │   ├── middleware/
│   │   │   └── db.js              ← MongoDB connection
│   │   └── index.js               ← Express server entry point
│   └── .env
│
└── frontend/
    └── src/
        ├── pages/
        │   ├── CategoryPage.jsx
        │   └── ProposalPage.jsx
        └── App.jsx
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/rayeva-ai.git
cd rayeva-ai
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
```

Start backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`
Backend runs at: `http://localhost:5000`

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/categorize` | Generate category, tags, sustainability filters |
| POST | `/api/proposal` | Generate B2B product proposal |

### Module 1 — Request Body
```json
{
  "name": "Bamboo Toothbrush",
  "description": "A biodegradable toothbrush made from natural bamboo..."
}
```

### Module 1 — Response
```json
{
  "success": true,
  "data": {
    "primary_category": "Personal Care",
    "sub_category": "Oral Care",
    "seo_tags": ["bamboo", "eco-friendly", "biodegradable", "plastic-free", "natural"],
    "sustainability_filters": ["biodegradable", "plastic-free"],
    "prompt_log": { "prompt_sent": "...", "ai_response_raw": "..." }
  }
}
```

### Module 2 — Request Body
```json
{
  "company": "GreenTech Solutions",
  "industry": "Technology",
  "headcount": 50,
  "budget": 1000
}
```

### Module 2 — Response
```json
{
  "success": true,
  "data": {
    "recommended_products": [...],
    "budget_allocation": { "total": 1000, "spent": 900, "remaining": 100 },
    "impact_summary": "...",
    "prompt_log": { "prompt_sent": "...", "ai_response_raw": "..." }
  }
}
```

---

## 🧠 AI Prompt Design Explanation

### Core Principles
1. **JSON-only output** — Every prompt explicitly instructs the model to return only valid JSON with no extra text or markdown
2. **Low temperature (0.3)** — Ensures consistent, deterministic outputs for business use
3. **Business constraints in prompt** — Budget limits, predefined category lists are injected directly into the prompt
4. **Prompt + response logging** — Every AI call stores the full prompt sent and raw response in MongoDB for auditability

### Module 1 Prompt Strategy
- Predefined category list is hardcoded in prompt to prevent hallucination
- Sustainability filters are constrained to a known set: `plastic-free | compostable | vegan | recycled | biodegradable | zero-waste`
- Model is instructed to return 5–10 SEO tags relevant to sustainable commerce

### Module 2 Prompt Strategy
- Budget constraint is injected numerically: `Total spent must NOT exceed budget of $X`
- Company context (industry + headcount) guides product relevance
- Model returns structured product array with unit prices, quantities, and subtotals
- Impact summary is generated as part of the same API call — no second request needed

---

## 🏗️ Module 3 & 4 — Architecture Outline

### Module 3: AI Impact Reporting Generator

**Flow:**
```
Order placed → Order saved in MongoDB
     ↓
Impact calculation (logic-based):
  - Plastic saved = quantity × avg_plastic_per_unit (grams)
  - Carbon avoided = plastic_saved × 6 (kg CO2 per kg plastic)
  - Local sourcing = count of local supplier products
     ↓
AI generates human-readable impact statement
     ↓
Impact report stored with order in MongoDB
```

**Key Fields:**
```json
{
  "plastic_saved_grams": 450,
  "carbon_avoided_kg": 2.7,
  "local_sourcing_percentage": 60,
  "impact_statement": "This order prevented 450g of plastic..."
}
```

---

### Module 4: AI WhatsApp Support Bot

**Flow:**
```
User sends WhatsApp message
     ↓
Twilio Webhook → POST /api/whatsapp
     ↓
AI detects intent:
  - "order status" → query MongoDB orders table
  - "return policy" → return predefined policy text
  - "refund / complaint" → escalate + log as high priority
     ↓
AI generates natural language reply
     ↓
Twilio sends reply back to user
     ↓
Full conversation logged in MongoDB
```

**Intent Categories:**
- `ORDER_STATUS` — Real DB lookup
- `RETURN_POLICY` — Static response
- `REFUND_REQUEST` — Escalation flag + human notification
- `GENERAL_QUERY` — AI freeform response

---

## 📊 Evaluation Criteria Coverage

| Criteria | How It's Met |
|----------|-------------|
| Structured AI Outputs | JSON-only prompts, Zod validation, MongoDB storage |
| Business Logic Grounding | Budget constraints, predefined categories, real DB data |
| Clean Architecture | `/ai` for prompts, `/routes` for endpoints, `/models` for DB — fully separated |
| Practical Usefulness | Live form inputs, real AI responses, stored results |
| Creativity & Reasoning | Sustainability filters, impact summaries, B2B context awareness |