import { Router } from "express";
import { cadastroMedico, getMedicos, updateMedico, deleteMedico } from "../controllers/medicoController";
import { authenticate } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/authorize";

const router = Router();
const equipe = authorize("ADMIN"); // Example roles that are allowed to access the routes

router.post("/medico", authenticate, equipe, cadastroMedico);
router.get("/medico", authenticate, equipe, getMedicos);
router.put("/medico/:id", authenticate, equipe, updateMedico);
router.delete("/medico/:id", authenticate, equipe, deleteMedico);

export default router;