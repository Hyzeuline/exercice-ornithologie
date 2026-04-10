import { Request, Response } from "express";
import specieService from "../services/specieService";

const getAll = async (req: Request, res: Response) => {
  const species = await specieService.getAllSpecies();

  if (!species) {
    res.status(404).json({ message: "Species not found" });
  }

  res.json(species);
};

const create = async (req: Request, res: Response) => {
  const specie = await specieService.createSpecies(req.body);
  res.status(201).json(specie);
};

export default { getAll, create };
