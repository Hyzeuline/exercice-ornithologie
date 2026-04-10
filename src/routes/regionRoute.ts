import { Router } from "express";
import regionController from "../controllers/regionController";

const router = Router();

router.get("/:id", regionController.getById);
router.post("/", regionController.create);
router.post("/:regionId/species/:speciesId", regionController.addSpecies);
router.delete("/:regionId/species/:speciesId", regionController.deleteSpecies);

export default router;
