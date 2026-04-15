import express from 'express';
import jwt from 'jsonwebtoken';

const router = express.Router();

const ACCESS_TOKEN_KEY = 'Anemoi server auth routes 8192917'

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  const devUsername = 'dev_username';
  const devPassword = 'dev_password';

  if (username === devUsername && password === devPassword) {
    const token = jwt.sign(
      { username },
      ACCESS_TOKEN_KEY,
      { expiresIn: '1h' }
    );

    res.status(200).json({ message: 'Login successful', token });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

// yet to be implemented
router.post('/signup', () => {});

export default router;