import { Card, CardContent, Grid, Typography } from "@mui/material";

type ExpenseMetricsProps = {
  metrics: Array<{ label: string; value: string }>;
};

export function ExpenseMetrics({ metrics }: ExpenseMetricsProps) {
  return (
    <Grid container spacing={2}>
      {metrics.map((metric) => (
        <Grid key={metric.label} size={{ xs: 12, sm: 6, md: 4 }}>
          <Card variant="outlined" sx={{ borderRadius: 3, height: "100%" }}>
            <CardContent>
              <Typography variant="overline" color="text.secondary">{metric.label}</Typography>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>{metric.value}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
