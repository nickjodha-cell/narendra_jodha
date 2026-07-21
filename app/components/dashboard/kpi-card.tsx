import { Card, CardContent, Stack, Typography } from "@mui/material";

type KpiCardProps = {
  title: string;
  value: string;
  subtitle: string;
  accent: "primary" | "secondary" | "success" | "warning";
};

export function KpiCard({ title, value, subtitle, accent }: KpiCardProps) {
  const colorMap = {
    primary: "primary.main",
    secondary: "secondary.main",
    success: "success.main",
    warning: "warning.main",
  } as const;

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        height: "100%",
      }}
    >
      <CardContent>
        <Stack spacing={1.25}>
          <Typography variant="body2" color="text.secondary">
            {title}
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, color: colorMap[accent] }}>
            {value}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}
