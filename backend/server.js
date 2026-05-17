import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

import { connectDB } from './database/db.js';
import contactRoute from './route/contactRoute.js';

dotenv.config({ quiet: true });

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "DELETE", "PUT"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.use("/api/contacts", contactRoute);

 connectDB();

app.listen(PORT, () => {
    console.log(` Server is running on port ${PORT}`);
});