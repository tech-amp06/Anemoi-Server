import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('auth', authRoutes);

app.get('/', (req, res) => {
  res.json({ message: "Anemoi Server Online. Awaiting requests." });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Anemoi Server running on port ${PORT}`);
})