'use server';

import { revalidatePath } from "next/cache";
import { prisma } from "../lib/prisma";

export type EmployeeInput = {
  id?: number;
  name: string;
  email: string;
  role: string;
  department: string;
  status: string;
};

export async function createEmployee(input: EmployeeInput) {
  await prisma.employee.create({
    data: {
      name: input.name.trim(),
      email: input.email.trim(),
      role: input.role.trim(),
      department: input.department.trim(),
      status: input.status.trim() || "Active",
    },
  });

  revalidatePath("/employees");
  return { success: true };
}

export async function updateEmployee(input: EmployeeInput) {
  if (!input.id) {
    throw new Error("Employee id is required");
  }

  await prisma.employee.update({
    where: { id: input.id },
    data: {
      name: input.name.trim(),
      email: input.email.trim(),
      role: input.role.trim(),
      department: input.department.trim(),
      status: input.status.trim() || "Active",
    },
  });

  revalidatePath("/employees");
  return { success: true };
}

export async function deleteEmployee(id: number) {
  await prisma.employee.delete({ where: { id } });
  revalidatePath("/employees");
  return { success: true };
}
