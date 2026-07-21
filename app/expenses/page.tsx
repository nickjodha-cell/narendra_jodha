import { PageShell } from "../components/page-shell";
import { getFinanceOverview } from "../lib/finance-data";
import { ExpenseMetrics } from "./expenses-metrics";

export default async function ExpensesPage() {
  const finance = await getFinanceOverview();

  return (
    <PageShell title="Expenses" description="Assess cost burden, profit pressure, and operating leverage.">
      <ExpenseMetrics metrics={finance.metrics.filter((item) => ["Profit", "P&L", "Revenue"].includes(item.label))} />
    </PageShell>
  );
}
