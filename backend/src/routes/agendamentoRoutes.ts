import { Router } from "express";
import { authenticate } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/authorize";
import { createAgendamento, getAllAgendamentos, getAgendamentoById, updateAgendamento, deleteAgendamento } from "../controllers/agendamentoController";

const router = Router();
const equipe = authorize("ADMIN", "MEDICO"); // Example roles that are allowed to access the routes

router.post("/agendamento", authenticate, equipe, createAgendamento);
router.get("/agendamento", authenticate, equipe, getAllAgendamentos);
router.get("/agendamento/:id", authenticate, equipe, getAgendamentoById);
router.put("/agendamento/:id", authenticate, equipe, updateAgendamento);
router.delete("/agendamento/:id", authenticate, equipe, deleteAgendamento);

export default router;