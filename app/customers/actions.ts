'use server';

import { revalidatePath } from "next/cache";
import { prisma } from "../lib/prisma";

export type CustomerInput = {
  id?: number;
  name: string;
  email: string;
  company: string;
  phone: string;
  tier: string;
  status: string;
};

export async function createCustomer(input: CustomerInput) {
  await prisma.customer.create({
    data: {
      name: input.name.trim(),
      email: input.email.trim(),
      company: input.company.trim() || null,
      phone: input.phone.trim() || null,
      tier: input.tier.trim() || "Standard",
      status: input.status.trim() || "Active",
    },
  });

  revalidatePath("/customers");
  return { success: true };
}

export async function updateCustomer(input: CustomerInput) {
  if (!input.id) {
    throw new Error("Customer id is required");
  }

  await prisma.customer.update({
    where: { id: input.id },
    data: {
      name: input.name.trim(),
      email: input.email.trim(),
      company: input.company.trim() || null,
      phone: input.phone.trim() || null,
      tier: input.tier.trim() || "Standard",
      status: input.status.trim() || "Active",
    },
  });

  revalidatePath("/customers");
  return { success: true };
}

export async function deleteCustomer(id: number) {
  await prisma.customer.delete({ where: { id } });
  revalidatePath("/customers");
  return { success: true };
}
