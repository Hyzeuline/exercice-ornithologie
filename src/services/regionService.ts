import prisma from "../config/db";

// CREATE
const createRegion = async (data: { name: string; species: string[] }) => {
  return prisma.region.create({ data });
};

const addSpeciesinRegion = async (regionId: number, speciesId: number) => {
  return prisma.region.update({
    where: { regionId },
    data: {
      species: { connect: { id: speciesId } },
    },
    include: { species: true },
  });
};

// READ ONE
const getRegionById = async (id: number) => {
  return prisma.region.findUnique({
    where: { id },
    include: { species: true, family: true },
  });
};

// DELETE
const deleteSpeciesInRegion = async (regionId: number, speciesId: number) => {
  return prisma.region.update({
    where: { regionId },
    data: {
      species: { disconnect: { id: speciesId } },
    },
    include: { species: true },
  });
};

export default {
  createRegion,
  addSpeciesinRegion,
  getRegionById,
  deleteSpeciesInRegion,
};
