import express, { Request, Response, Application } from 'express';
import dotenv from 'dotenv';
import { globalErrorMiddleware } from './middleware/globalErrorMiddleware';
import userRouter from "./modules/user/router"
import categoryRouter from "./modules/category/router"
import productRouter from "./modules/product/router"
import cors from 'cors';
dotenv.config();

const ENDPOINTBASE = "/api/v1";

const app: Application = express();


app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Cookie', "token"],
    exposedHeaders: ['Set-Cookie']
}))

const PORT: number = 3001;

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!');
})
app.use(`${ENDPOINTBASE}/users`, userRouter)
app.use(`${ENDPOINTBASE}/categories`, categoryRouter)
app.use(`${ENDPOINTBASE}/products`, productRouter)

app.use(globalErrorMiddleware)

app.listen(process.env.PORT || PORT, () => {
    console.log(`Example app listening on port ${process.env.PORT}`);
})