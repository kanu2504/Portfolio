const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const contactRoutes = require('./routes/contactRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio';

// Middleware
app.use(
  cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true
  })
);
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('Portfolio backend is running');
});

app.use('/api/contact', contactRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// Database Connection
console.log('Connecting to MongoDB at:', MONGODB_URI);
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB successfully.'))
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    console.warn('Server will continue running, but contact submissions may not be persisted to MongoDB.');
  });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
