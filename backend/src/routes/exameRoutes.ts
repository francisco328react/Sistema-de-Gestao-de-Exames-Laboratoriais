import { Router } from "express";
import { authenticate } from "../middlewares/authMiddleware";
import{ authorize } from "../middlewares/authorize";
import { createExame, getAllExames, updateExame, deleteExame, lancarLaudo, updateLaudoExame } from "../controllers/exameController";

const router = Router();
const equipe = authorize("ADMIN", "MEDICO"); // Example roles that are allowed to access the routes

router.post("/exame", authenticate, equipe, createExame);
router.get("/exame", authenticate, equipe, getAllExames);
router.put("/exame/:id", authenticate, equipe, updateExame);
router.delete("/exame/:id", authenticate, equipe, deleteExame);
router.put("/exame/:id/laudo", authenticate, equipe, lancarLaudo);
router.put("/exame/:id/laudo", authenticate, equipe, updateLaudoExame);

export default router;