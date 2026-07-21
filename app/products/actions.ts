'use server';

import { revalidatePath } from "next/cache";
import { prisma } from "../lib/prisma";

export type ProductInput = {
  id?: number;
  name: string;
  category: string;
  sku: string;
  price: number;
  status: string;
};

export async function createProduct(input: ProductInput) {
  await prisma.product.create({
    data: {
      name: input.name.trim(),
      category: input.category.trim() || null,
      sku: input.sku.trim() || null,
      price: Number(input.price) || 0,
      status: input.status.trim() || "Active",
    },
  });

  revalidatePath("/products");
  return { success: true };
}

export async function updateProduct(input: ProductInput) {
  if (!input.id) {
    throw new Error("Product id is required");
  }

  await prisma.product.update({
    where: { id: input.id },
    data: {
      name: input.name.trim(),
      category: input.category.trim() || null,
      sku: input.sku.trim() || null,
      price: Number(input.price) || 0,
      status: input.status.trim() || "Active",
    },
  });

  revalidatePath("/products");
  return { success: true };
}

export async function deleteProduct(id: number) {
  await prisma.product.delete({ where: { id } });
  revalidatePath("/products");
  return { success: true };
}
