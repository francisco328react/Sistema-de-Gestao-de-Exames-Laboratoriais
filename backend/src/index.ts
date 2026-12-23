import "dotenv/config";
import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import authRoutes from "./routes/authRoutes";
import pacienteRoutes from "./routes/pacienteRoutes";
import medicoRoutes from "./routes/medicoRoutes";
import exameRoutes from "./routes/exameRoutes";
import agendamentoRoutes from "./routes/agendamentoRoutes";
import laudoRoutes from "./routes/laudoRoutes";

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL ?? "http://localhost:5173" }));
app.use(express.json({ limit: "100kb" }));

app.use(authRoutes);
app.use(pacienteRoutes);
app.use(medicoRoutes);
app.use(exameRoutes);
app.use(agendamentoRoutes);
app.use(laudoRoutes);

// Rota inexistente
app.use((req: Request, res: Response) => {
    res.status(404).json({ error: "Rota não encontrada" });
});

// Qualquer erro não tratado
app.use((err: any, req: Request, res: Response, _next: NextFunction) => {
    if(err?.type === "entity.parse.failed") {
        res.status(400).json({ error: "JSON inválido no corpo da requisição" });
        return
    }

    if(err?.type === "entity.too.large") {
        res.status(413).json({ error: "Corpo da requisição muito grande" });
        return
    }

    console.error("Erro não tratado:", err);
    res.status(500).json({ error: "Erro interno do servidor" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
