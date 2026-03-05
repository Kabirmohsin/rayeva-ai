const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./middleware/db');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get('/', (req, res) => {
  res.json({ message: 'Rayeva AI Backend Running ✅' });
});

// YE LINE HAI? ← check karo
const categorizeRoute = require('./routes/categorize');
app.use('/api/categorize', categorizeRoute);

const proposalRoute = require('./routes/proposal');
app.use('/api/proposal', proposalRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});