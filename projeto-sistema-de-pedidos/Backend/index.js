import express from 'express';
import cors from 'cors';
import routes from './routes/routes.js';

const app = express();

app.use(express.json());

app.use(cors({
    credentials: true,
    origin: "http://localhost:5173"
}))

app.use("/pedido", routes);

app.listen(5000, () => console.log("Conexão ativa na porta 5000"));