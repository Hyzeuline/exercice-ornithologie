import { Router } from "express";
import specieController from "../controllers/specieController";

const router = Router();

router.get("/", specieController.getAll);
router.post("/", specieController.create);

export default router;
