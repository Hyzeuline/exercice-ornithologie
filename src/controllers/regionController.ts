import { Request, Response } from "express";
import regionService from "../services/regionService";

const getById = async (req: Request, res: Response) => {
  const region = await regionService.getRegionById(Number(req.params.id));

  if (!region) {
    res.status(404).json({ message: "Region not found" });
  }

  res.json(region);
};

const create = async (req: Request, res: Response) => {
  const region = await regionService.createRegion(req.body);
  res.status(201).json(region);
};

const addSpecies = async (req: Request, res: Response) => {
  try {
    const region = await regionService.addSpeciesinRegion(
      Number(req.params.specieId),
      Number(req.params.regionId),
    );
    res.json(region);
  } catch {
    res.status(400).json({ error: "Invalid regionId or specieId" });
  }
};

const deleteSpecies = async (req: Request, res: Response) => {
  try {
    const region = await regionService.deleteSpeciesInRegion(
      Number(req.params.specieId),
      Number(req.params.regionId),
    );
    res.json(region);
  } catch {
    res.status(400).json({ error: "Invalid regionId or specieId" });
  }
};

export default { getById, create, addSpecies, deleteSpecies };
