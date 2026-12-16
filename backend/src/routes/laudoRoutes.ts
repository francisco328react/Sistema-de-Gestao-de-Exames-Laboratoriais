import { Router } from "express";
import { downloadLaudo, getLaudos } from "../controllers/laudoController";
import {authorize} from "../middlewares/authorize";
import {authenticate} from "../middlewares/authMiddleware";

const router = Router();
const equipe = authorize("ADMIN", "MEDICO");

router.post("/laudo/pdf", authenticate, equipe, downloadLaudo);
router.get("/laudos", authenticate, equipe, getLaudos);

export default router;