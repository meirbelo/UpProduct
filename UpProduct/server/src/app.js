import express from 'express'
import cors from 'cors';
import swaggerUI from "swagger-ui-express" 
import 'dotenv/config';

import { connectDatabase } from './config/database.js';
import authRouter from './routes/auth.routes.js';
import swaggerSpec from './config/swagger.js';

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(express.json())
app.use(cors({
  origin: process.env.CLIENT_URL
}));

//Swagger 
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerSpec))

//Routes
app.use("/api/v1/auth", authRouter)

//launch server
const startServer = async () => {
    await connectDatabase();

    app.listen(PORT, () => {
        console.log(`App running on http://localhost:${PORT}`);
        console.log(`Swagger available on http://localhost:${PORT}/api-docs`);
    });
};

startServer();