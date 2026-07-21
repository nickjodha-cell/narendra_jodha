import { PageShell } from "../components/page-shell";
import { getFinanceOverview } from "../lib/finance-data";
import { CollectionMetrics } from "./collections-metrics";

export default async function CollectionsPage() {
  const finance = await getFinanceOverview();

  return (
    <PageShell title="Collections" description="Monitor cash conversion, outstanding balances, and forecast coverage.">
      <CollectionMetrics metrics={finance.metrics.filter((item) => ["Revenue", "Outstanding", "Forecast", "Average Ticket"].includes(item.label))} />
    </PageShell>
  );
}
