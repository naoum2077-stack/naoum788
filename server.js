import express from 'express';
import fetch from 'node-fetch';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

// Serve static files from the root directory
app.use(express.static(__dirname));

// API endpoint to fetch market data from Twelve Data
app.get('/api/market-data', async (req, res) => {
    const { symbol, interval, apikey } = req.query;

    if (!symbol || !interval || !apikey) {
        return res.status(400).json({ message: 'Missing required query parameters: symbol, interval, apikey' });
    }

    const url = `https://api.twelvedata.com/time_series?symbol=${symbol}&interval=${interval}&apikey=${apikey}&outputsize=100`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            // Forward the error from Twelve Data API
            return res.status(response.status).json(data);
        }

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: `Server error: ${error.message}` });
    }
});

// Serve the main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'advanced-precise-trading-bot.html'));
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
