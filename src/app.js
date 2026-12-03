import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import routes from './routes/routes.js';

const app = express();
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json());
app.use(express.static(path.join(currentDirectory, '../public')));
app.use('/', routes);

export default app;