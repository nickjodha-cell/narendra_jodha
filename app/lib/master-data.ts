import { prisma } from "./prisma";

export async function getCustomers() {
  return prisma.customer.findMany({ orderBy: { createdAt: "desc" } });
}

export async function getEmployees() {
  return prisma.employee.findMany({ orderBy: { createdAt: "desc" } });
}

export async function getVendors() {
  return prisma.vendor.findMany({ orderBy: { createdAt: "desc" } });
}

export async function getPrograms() {
  return prisma.program.findMany({ orderBy: { createdAt: "desc" } });
}

export async function getBusinessUnits() {
  return prisma.businessUnit.findMany({ orderBy: { createdAt: "desc" } });
}

export async function getProducts() {
  return prisma.product.findMany({ orderBy: { createdAt: "desc" } });
}
