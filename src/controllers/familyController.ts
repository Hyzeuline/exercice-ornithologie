import { Request, Response } from "express";
import familyService from "../services/familyService";

const getById = async (req: Request, res: Response) => {
  const family = await familyService.getFamilyById(Number(req.params.id));

  if (!family) {
    res.status(404).json({ message: "Family not found" });
  }

  res.json(family);
};

const create = async (req: Request, res: Response) => {
  const family = await familyService.createFamily(req.body);
  res.status(201).json(family);
};

export default {
  getById,
  create,
};
