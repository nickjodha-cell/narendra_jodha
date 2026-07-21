import { prisma } from "./prisma";

export async function getDashboardMetrics() {
  const [orders, invoices, collections, expenses, employees, customers, targets] = await Promise.all([
    prisma.order.aggregate({ _sum: { orderValue: true } }),
    prisma.invoice.aggregate({ _sum: { amount: true } }),
    prisma.collection.aggregate({ _sum: { amount: true } }),
    prisma.expense.aggregate({ _sum: { amount: true } }),
    prisma.employee.count(),
    prisma.customer.count(),
    prisma.target.findMany(),
  ]);

  const revenueTarget = targets.find((target) => target.metric === "Revenue");
  const collectionsTarget = targets.find((target) => target.metric === "Collections");
  const profitTarget = targets.find((target) => target.metric === "Profit");
  const outstandingTarget = targets.find((target) => target.metric === "Outstanding");

  const revenueValue = revenueTarget?.actualValue ?? 0;
  const collectionsValue = collectionsTarget?.actualValue ?? 0;
  const profitValue = profitTarget?.actualValue ?? 0;
  const outstandingValue = outstandingTarget?.actualValue ?? 0;

  return {
    revenue: formatCurrency(revenueValue),
    collections: formatCurrency(collectionsValue),
    profit: formatCurrency(profitValue),
    outstanding: formatCurrency(outstandingValue),
    counts: {
      employees,
      customers,
      orders: orders._sum.orderValue ? 0 : 0,
      invoices: invoices._sum.amount ? 0 : 0,
      collections: collections._sum.amount ? 0 : 0,
      expenses: expenses._sum.amount ? 0 : 0,
    },
  };
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
