import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { apiRouter } from './routes/api.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

// Enable CORS
app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Parsers
app.use(express.json());

// Routes
app.use('/api', apiRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    uptime: process.argv.slice(2),
    database: mongoose.connection.readyState === 1 ? 'MONGODB_CONNECTED' : 'LOCAL_FALLBACK_ACTIVE',
    version: 'SUMIT OS API v1.0'
  });
});

// Database connection & Server bootstrap
async function bootstrap() {
  if (MONGODB_URI) {
    console.log("Connecting to MongoDB Atlas...");
    try {
      await mongoose.connect(MONGODB_URI);
      console.log("● DATABASE CONNECTION SUCCESSFUL");
    } catch (error: any) {
      console.error("✕ DATABASE CONNECTION FAILED. Entering local fallback mode.", error.message);
    }
  } else {
    console.log("▲ MONGODB_URI not specified. Running in LOCAL FALLBACK MODE (using local JSON storage).");
  }

  app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`  SUMIT OS BACKEND SERVICE RUNNING`);
    console.log(`  PORT: ${PORT}`);
    console.log(`  STATUS: ACTIVE`);
    console.log(`=========================================`);
  });
}

bootstrap();
