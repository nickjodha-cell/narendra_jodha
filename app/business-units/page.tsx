import { PageShell } from "../components/page-shell";
import { getBusinessUnits } from "../lib/master-data";
import { BusinessUnitsTable } from "./business-units-table";

export default async function BusinessUnitsPage() {
  const businessUnits = await getBusinessUnits();

  return (
    <PageShell title="Business Units" description="Organize operating units and their leaders.">
      <BusinessUnitsTable businessUnits={businessUnits.map((unit) => ({
        id: unit.id,
        name: unit.name,
        leader: unit.leader ?? "",
        department: unit.department ?? "",
        status: unit.status,
      }))} />
    </PageShell>
  );
}
