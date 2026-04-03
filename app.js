import express from 'express';
import errorHandler from './middleware/error.js';
import router from './routes/index.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(express.json());

app.use('/api', router);

app.use(errorHandler);

export default app;
