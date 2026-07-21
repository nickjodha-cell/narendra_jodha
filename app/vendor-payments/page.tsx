import { Box, Card, CardContent, Divider, Stack, Typography } from "@mui/material";
import { PageShell } from "../components/page-shell";
import { getFinanceOverview } from "../lib/finance-data";

export default async function VendorPaymentsPage() {
  const finance = await getFinanceOverview();

  return (
    <PageShell title="Vendor Payments" description="Track cash commitments, scheduled payments, and payout pressure.">
      <Stack spacing={2}>
        <Card variant="outlined" sx={{ borderRadius: 3 }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>Payment Outlook</Typography>
            <Typography color="text.secondary">Scheduled commitments vs. actual payouts this period.</Typography>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: "grid", gap: 1.5, gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" } }}>
              <Box>
                <Typography variant="overline" color="text.secondary">Payments</Typography>
                <Typography variant="h5">{finance.metrics.find((item) => item.label === "Revenue")?.value}</Typography>
              </Box>
              <Box>
                <Typography variant="overline" color="text.secondary">Outstanding</Typography>
                <Typography variant="h5">{finance.metrics.find((item) => item.label === "Outstanding")?.value}</Typography>
              </Box>
              <Box>
                <Typography variant="overline" color="text.secondary">Forecast</Typography>
                <Typography variant="h5">{finance.metrics.find((item) => item.label === "Forecast")?.value}</Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Stack>
    </PageShell>
  );
}
