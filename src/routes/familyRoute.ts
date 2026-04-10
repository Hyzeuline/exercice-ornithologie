import { Router } from "express";
import familyController from "../controllers/familyController";

const router = Router();

router.get("/:id", familyController.getById);
router.post("/", familyController.create);

export default router;
