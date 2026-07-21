import { PageShell } from "../components/page-shell";
import { getCustomers } from "../lib/master-data";
import { CustomersTable } from "./customers-table";

export default async function CustomersPage() {
  const customers = await getCustomers();

  return (
    <PageShell title="Customers" description="Maintain customer relationships and account insights.">
      <CustomersTable customers={customers.map((customer) => ({
        id: customer.id,
        name: customer.name,
        email: customer.email,
        company: customer.company ?? "",
        phone: customer.phone ?? "",
        tier: customer.tier,
        status: customer.status,
      }))} />
    </PageShell>
  );
}
