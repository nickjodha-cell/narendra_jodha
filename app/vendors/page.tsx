import { PageShell } from "../components/page-shell";
import { getVendors } from "../lib/master-data";
import { VendorsTable } from "./vendors-table";

export default async function VendorsPage() {
  const vendors = await getVendors();

  return (
    <PageShell title="Vendors" description="Track supplier relationships and procurement partners.">
      <VendorsTable vendors={vendors.map((vendor) => ({
        id: vendor.id,
        name: vendor.name,
        contactName: vendor.contactName ?? "",
        email: vendor.email ?? "",
        phone: vendor.phone ?? "",
        category: vendor.category ?? "",
        status: vendor.status,
      }))} />
    </PageShell>
  );
}
