import express from 'express';
import mongoose from 'mongoose';
const app = express();
const port = Number(process.env.PORT ?? 8000);
const mongoUri = process.env.MONGO_URI ?? 'mongodb://127.0.0.1:27017/octofit_db';
app.use(express.json());
mongoose
    .connect(mongoUri)
    .then(() => {
    console.log(`MongoDB connected: ${mongoUri}`);
})
    .catch((error) => {
    console.error('MongoDB connection error:', error);
});
app.get('/', (_req, res) => {
    res.json({ status: 'ok', message: 'OctoFit Tracker API is running' });
});
app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
export default app;
