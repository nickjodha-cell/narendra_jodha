import { PageShell } from "../components/page-shell";
import { getFinanceOverview } from "../lib/finance-data";
import { InvoiceMetrics } from "./invoices-metrics";

export default async function InvoicesPage() {
  const finance = await getFinanceOverview();

  return (
    <PageShell title="Invoices" description="Track invoice performance, collection coverage, and realization against target.">
      <InvoiceMetrics metrics={finance.metrics.filter((item) => ["Target", "Achievement", "Variance", "Carry Forward", "Quarter Target", "Annual Target"].includes(item.label))} />
    </PageShell>
  );
}
