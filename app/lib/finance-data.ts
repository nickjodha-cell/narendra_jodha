import { prisma } from "./prisma";

export async function getFinanceOverview() {
  const [orders, invoices, collections, expenses, vendorPayments, targets] = await Promise.all([
    prisma.order.findMany(),
    prisma.invoice.findMany(),
    prisma.collection.findMany(),
    prisma.expense.findMany(),
    prisma.vendorPayment.findMany(),
    prisma.target.findMany(),
  ]);

  const revenue = orders.reduce((sum, order) => sum + Number(order.orderValue), 0);
  const expectedRevenue = orders.reduce((sum, order) => sum + Number(order.expectedInvoice), 0);
  const invoiced = invoices.reduce((sum, invoice) => sum + Number(invoice.amount), 0);
  const collected = collections.reduce((sum, collection) => sum + Number(collection.amount), 0);
  const spend = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
  const payments = vendorPayments.reduce((sum, payment) => sum + Number(payment.amount), 0);
  const outstanding = Math.max(invoiced - collected, 0);
  const profit = revenue - spend;
  const forecast = revenue + (invoiced - collected) * 0.35;

  const targetMap = Object.fromEntries(targets.map((target) => [target.metric, target]));

  return {
    revenue,
    expectedRevenue,
    invoiced,
    collected,
    spend,
    payments,
    outstanding,
    profit,
    forecast,
    targetMap,
    metrics: [
      { label: "Target", value: formatCurrency(targetMap.Revenue?.targetValue ?? revenue) },
      { label: "Achievement", value: formatCurrency(revenue) },
      { label: "Variance", value: formatCurrency((targetMap.Revenue?.targetValue ?? revenue) - revenue) },
      { label: "Carry Forward", value: formatCurrency(Math.max((targetMap.Revenue?.targetValue ?? revenue) - revenue, 0)) },
      { label: "Quarter Target", value: formatCurrency((targetMap.Revenue?.targetValue ?? revenue) / 4) },
      { label: "Annual Target", value: formatCurrency((targetMap.Revenue?.targetValue ?? revenue) * 4) },
      { label: "Average Ticket", value: formatCurrency(revenue / Math.max(orders.length, 1)) },
      { label: "Revenue", value: formatCurrency(revenue) },
      { label: "Profit", value: formatCurrency(profit) },
      { label: "Outstanding", value: formatCurrency(outstanding) },
      { label: "Forecast", value: formatCurrency(forecast) },
      { label: "P&L", value: formatCurrency(profit - spend) },
    ],
  };
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
