import express from 'express';
import { getPhasesController } from './controllers/get-phases';

const app = express();

app.use(express.json());

app.get('/api/courses', getPhasesController);

export default app;
