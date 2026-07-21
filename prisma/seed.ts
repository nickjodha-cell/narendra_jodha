import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./prisma/dev.db",
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.employee.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.order.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.collection.deleteMany();
  await prisma.expense.deleteMany();
  await prisma.target.deleteMany();

  await prisma.employee.createMany({
    data: [
      { name: "Alicia Lane", email: "alicia@bizpulse.com", role: "Operations Lead", department: "Operations" },
      { name: "Marcus Reed", email: "marcus@bizpulse.com", role: "Finance Manager", department: "Finance" },
      { name: "Nina Patel", email: "nina@bizpulse.com", role: "Account Executive", department: "Sales" },
    ],
  });

  await prisma.customer.createMany({
    data: [
      { name: "Harbor & Co.", email: "ops@harbor.co", company: "Harbor & Co.", phone: "+1 555 1020", tier: "Enterprise", status: "Active" },
      { name: "Northwind Labs", email: "billing@northwindlabs.io", company: "Northwind Labs", phone: "+1 555 1030", tier: "Growth", status: "Active" },
      { name: "Blue Peak Group", email: "finance@bluepeak.group", company: "Blue Peak Group", phone: "+1 555 1040", tier: "Standard", status: "Active" },
    ],
  });

  await prisma.order.createMany({
    data: [
      {
        orderNumber: "ORD-1001",
        customerName: "Harbor & Co.",
        employeeName: "Nina Patel",
        program: "Enterprise Platform",
        businessUnit: "Technology",
        orderDate: new Date("2026-01-15"),
        orderValue: 12500,
        expectedInvoice: 11800,
        commitmentMonth: "January",
        probability: 85,
        status: "Completed",
        marginPercent: 22,
      },
      {
        orderNumber: "ORD-1002",
        customerName: "Northwind Labs",
        employeeName: "Marcus Reed",
        program: "Operations Renewal",
        businessUnit: "Operations",
        orderDate: new Date("2026-01-16"),
        orderValue: 9300,
        expectedInvoice: 9000,
        commitmentMonth: "February",
        probability: 64,
        status: "Pending",
        marginPercent: 18,
      },
      {
        orderNumber: "ORD-1003",
        customerName: "Blue Peak Group",
        employeeName: "Alicia Lane",
        program: "Analytics rollout",
        businessUnit: "Sales",
        orderDate: new Date("2026-01-18"),
        orderValue: 6400,
        expectedInvoice: 6200,
        commitmentMonth: "March",
        probability: 78,
        status: "Completed",
        marginPercent: 24,
      },
    ],
  });

  await prisma.invoice.createMany({
    data: [
      { invoiceNumber: "INV-2001", customerName: "Harbor & Co.", amount: 12500, status: "Paid", dueDate: new Date("2026-07-28") },
      { invoiceNumber: "INV-2002", customerName: "Northwind Labs", amount: 9300, status: "Open", dueDate: new Date("2026-08-10") },
      { invoiceNumber: "INV-2003", customerName: "Blue Peak Group", amount: 6400, status: "Overdue", dueDate: new Date("2026-07-05") },
    ],
  });

  await prisma.collection.createMany({
    data: [
      { reference: "COL-3001", customerName: "Harbor & Co.", amount: 9800, status: "Received" },
      { reference: "COL-3002", customerName: "Northwind Labs", amount: 4200, status: "Pending" },
      { reference: "COL-3003", customerName: "Blue Peak Group", amount: 3100, status: "Received" },
    ],
  });

  await prisma.expense.createMany({
    data: [
      { title: "Cloud Hosting", category: "Technology", amount: 2800, status: "Approved" },
      { title: "Team Travel", category: "Operations", amount: 1950, status: "Pending" },
      { title: "Marketing Event", category: "Sales", amount: 3200, status: "Approved" },
    ],
  });

  await prisma.target.createMany({
    data: [
      { metric: "Revenue", targetValue: 300000, actualValue: 284300, period: "July" },
      { metric: "Collections", targetValue: 220000, actualValue: 198400, period: "July" },
      { metric: "Profit", targetValue: 90000, actualValue: 76120, period: "July" },
      { metric: "Outstanding", targetValue: 20000, actualValue: 24900, period: "July" },
    ],
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
