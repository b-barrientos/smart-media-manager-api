import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Smart Media Manager API is running',
        timestamp: new Date().toISOString()
    });
});

// API routes placeholder
app.get('/api/v1', (req, res) => {
    res.json({
        message: 'Smart Media Manager API v1.0',
        endpoints: {
            health: '/health',
            media: '/api/v1/media (coming soon)',
            users: '/api/v1/users (coming soon)'
        }
    })
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

export default app;