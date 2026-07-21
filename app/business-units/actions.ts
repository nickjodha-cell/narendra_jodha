'use server';

import { revalidatePath } from "next/cache";
import { prisma } from "../lib/prisma";

export type BusinessUnitInput = {
  id?: number;
  name: string;
  leader: string;
  department: string;
  status: string;
};

export async function createBusinessUnit(input: BusinessUnitInput) {
  await prisma.businessUnit.create({
    data: {
      name: input.name.trim(),
      leader: input.leader.trim() || null,
      department: input.department.trim() || null,
      status: input.status.trim() || "Active",
    },
  });

  revalidatePath("/business-units");
  return { success: true };
}

export async function updateBusinessUnit(input: BusinessUnitInput) {
  if (!input.id) {
    throw new Error("Business unit id is required");
  }

  await prisma.businessUnit.update({
    where: { id: input.id },
    data: {
      name: input.name.trim(),
      leader: input.leader.trim() || null,
      department: input.department.trim() || null,
      status: input.status.trim() || "Active",
    },
  });

  revalidatePath("/business-units");
  return { success: true };
}

export async function deleteBusinessUnit(id: number) {
  await prisma.businessUnit.delete({ where: { id } });
  revalidatePath("/business-units");
  return { success: true };
}
