'use server';

import { revalidatePath } from "next/cache";
import { prisma } from "../lib/prisma";

export type VendorInput = {
  id?: number;
  name: string;
  contactName: string;
  email: string;
  phone: string;
  category: string;
  status: string;
};

export async function createVendor(input: VendorInput) {
  await prisma.vendor.create({
    data: {
      name: input.name.trim(),
      contactName: input.contactName.trim() || null,
      email: input.email.trim() || null,
      phone: input.phone.trim() || null,
      category: input.category.trim() || null,
      status: input.status.trim() || "Active",
    },
  });

  revalidatePath("/vendors");
  return { success: true };
}

export async function updateVendor(input: VendorInput) {
  if (!input.id) {
    throw new Error("Vendor id is required");
  }

  await prisma.vendor.update({
    where: { id: input.id },
    data: {
      name: input.name.trim(),
      contactName: input.contactName.trim() || null,
      email: input.email.trim() || null,
      phone: input.phone.trim() || null,
      category: input.category.trim() || null,
      status: input.status.trim() || "Active",
    },
  });

  revalidatePath("/vendors");
  return { success: true };
}

export async function deleteVendor(id: number) {
  await prisma.vendor.delete({ where: { id } });
  revalidatePath("/vendors");
  return { success: true };
}
