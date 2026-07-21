import { Box, Typography } from "@mui/material";
import { PageShell } from "../components/page-shell";
import { prisma } from "../lib/prisma";
import { OrdersTable } from "./orders-table";

export default async function OrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
  });

  const normalizedOrders = orders.map((order) => ({
    id: order.id,
    orderNumber: order.orderNumber,
    customerName: order.customerName,
    employeeName: order.employeeName,
    program: order.program,
    businessUnit: order.businessUnit,
    orderDate: order.orderDate.toISOString(),
    orderValue: Number(order.orderValue),
    expectedInvoice: Number(order.expectedInvoice),
    commitmentMonth: order.commitmentMonth,
    probability: order.probability,
    status: order.status,
    marginPercent: Number(order.marginPercent),
  }));

  return (
    <PageShell title="Orders" description="Track purchase orders and fulfillment activity.">
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" color="text.secondary">
          {normalizedOrders.length} active orders in the current pipeline.
        </Typography>
      </Box>
      <OrdersTable orders={normalizedOrders} totalCount={normalizedOrders.length} />
    </PageShell>
  );
}
