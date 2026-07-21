import { Grid, Stack, Typography } from "@mui/material";
import { KpiCard } from "../components/dashboard/kpi-card";
import { PageShell } from "../components/page-shell";
import { getDashboardMetrics } from "../lib/dashboard-data";

export default async function DashboardPage() {
  const metrics = await getDashboardMetrics();

  const kpis = [
    { title: "Revenue", value: metrics.revenue, subtitle: "+12.4% vs last month", accent: "primary" as const },
    { title: "Collections", value: metrics.collections, subtitle: "97% collection rate", accent: "success" as const },
    { title: "Profit", value: metrics.profit, subtitle: "Healthy margin trend", accent: "secondary" as const },
    { title: "Outstanding", value: metrics.outstanding, subtitle: "11 overdue invoices", accent: "warning" as const },
  ];

  return (
    <PageShell
      title="Dashboard"
      description="Monitor performance, cash flow, and business health from one view."
    >
      <Grid container spacing={3}>
        {kpis.map((card) => (
          <Grid key={card.title} size={{ xs: 12, sm: 6, lg: 3 }}>
            <KpiCard {...card} />
          </Grid>
        ))}
      </Grid>

      <Stack spacing={2} sx={{ mt: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Executive snapshot
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {`Employees: ${metrics.counts.employees} • Customers: ${metrics.counts.customers}`}
        </Typography>
      </Stack>
    </PageShell>
  );
}
