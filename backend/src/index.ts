import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sequelize } from './utils/database.js';
import projectsRouter from './routes/projects.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json());

app.use('/api/projects', projectsRouter);

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.use(errorHandler);

async function startServer() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    app.listen(port, () => {
      console.log(`Backend listening on http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Unable to start server', error);
  }
}

startServer();
