'use server';

import { revalidatePath } from "next/cache";
import { prisma } from "../lib/prisma";

export type OrderInput = {
  id?: number;
  orderNumber: string;
  customerName: string;
  employeeName: string;
  program: string;
  businessUnit: string;
  orderDate: string;
  orderValue: number;
  expectedInvoice: number;
  commitmentMonth: string;
  probability: number;
  status: string;
  marginPercent: number;
};

function asNumber(value: number | string | undefined, fallback = 0) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : fallback;
  }

  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  return fallback;
}

function normalizeOrderInput(input: OrderInput) {
  const orderNumber = input.orderNumber.trim() || `ORD-${Date.now()}`;
  const orderDate = input.orderDate ? new Date(input.orderDate) : new Date();

  return {
    orderNumber,
    customerName: input.customerName.trim(),
    employeeName: input.employeeName.trim(),
    program: input.program.trim(),
    businessUnit: input.businessUnit.trim(),
    orderDate,
    orderValue: asNumber(input.orderValue, 0),
    expectedInvoice: asNumber(input.expectedInvoice, 0),
    commitmentMonth: input.commitmentMonth.trim() || "January",
    probability: Math.max(0, Math.min(100, Math.round(asNumber(input.probability, 50)))),
    status: input.status.trim() || "Pending",
    marginPercent: asNumber(input.marginPercent, 0),
  };
}

export async function createOrder(input: OrderInput) {
  await prisma.order.create({
    data: normalizeOrderInput(input),
  });

  revalidatePath("/orders");
  return { success: true };
}

export async function updateOrder(input: OrderInput) {
  if (!input.id) {
    throw new Error("Order id is required for updates.");
  }

  await prisma.order.update({
    where: { id: input.id },
    data: normalizeOrderInput(input),
  });

  revalidatePath("/orders");
  return { success: true };
}

export async function deleteOrder(id: number) {
  await prisma.order.delete({
    where: { id },
  });

  revalidatePath("/orders");
  return { success: true };
}
