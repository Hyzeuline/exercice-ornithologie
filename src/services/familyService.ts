import prisma from "../config/db";

const getFamilyById = async (id: number) => {
  return prisma.family.findUnique({
    where: { id },
    include: { species: true },
  });
};

const createFamily = async (data: { name: string; description?: string }) => {
  return prisma.family.create({ data });
};
export default {
  createFamily,
  getFamilyById,
};
