import prisma from "../config/db";

const getAllSpecies = async () => {
  return prisma.specie.findMany({
    include: { family: true },
  });
};

const createSpecies = async (data: {
  commonName: string;
  scientificName: string;
  endangered: boolean;
  familyId: string;
}) => {
  return prisma.specie.create({ data });
};
export default {
  getAllSpecies,
  createSpecies,
};
