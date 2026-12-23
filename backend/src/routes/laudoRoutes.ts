import { Router } from "express";
import { authenticate } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/authorize";
import { downloadLaudo, getLaudos } from "../controllers/laudoController";

const router = Router();
const equipe = authorize("ADMIN", "MEDICO");

router.get("/exame/:id/laudo/pdf", authenticate, equipe, downloadLaudo);
router.get("/laudos", authenticate, equipe, getLaudos);

export default router;