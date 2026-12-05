import express from 'express';

// The parent dashboard is currently an explicit browser-local preview.
// Parent authentication and Supabase-backed endpoints will be added after the pages.
const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '16kb' }));
app.get('/api/health', (_request, response) => response.json({ status: 'ok', mode: 'dashboard-preview', databaseConnected: false }));
app.use('/api', (_request, response) => response.status(404).json({ error: 'This endpoint is not implemented in the dashboard preview.' }));
const port = Number(process.env.PORT || 3001);
app.listen(port, () => console.log(`LittleBloom Express development API listening on port ${port}`));
