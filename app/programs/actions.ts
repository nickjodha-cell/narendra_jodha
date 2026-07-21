'use server';

import { revalidatePath } from "next/cache";
import { prisma } from "../lib/prisma";

export type ProgramInput = {
  id?: number;
  name: string;
  owner: string;
  department: string;
  status: string;
};

export async function createProgram(input: ProgramInput) {
  await prisma.program.create({
    data: {
      name: input.name.trim(),
      owner: input.owner.trim() || null,
      department: input.department.trim() || null,
      status: input.status.trim() || "Active",
    },
  });

  revalidatePath("/programs");
  return { success: true };
}

export async function updateProgram(input: ProgramInput) {
  if (!input.id) {
    throw new Error("Program id is required");
  }

  await prisma.program.update({
    where: { id: input.id },
    data: {
      name: input.name.trim(),
      owner: input.owner.trim() || null,
      department: input.department.trim() || null,
      status: input.status.trim() || "Active",
    },
  });

  revalidatePath("/programs");
  return { success: true };
}

export async function deleteProgram(id: number) {
  await prisma.program.delete({ where: { id } });
  revalidatePath("/programs");
  return { success: true };
}
