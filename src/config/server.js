import express, { json, urlencoded} from 'express';
const app = express();

import {loggerMiddleware} from '../middleware/index.js'
import routes from '../routes/index.js'


app.use('/api', routes)


app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(loggerMiddleware)

export default app;