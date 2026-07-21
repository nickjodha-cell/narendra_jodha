import { PageShell } from "../components/page-shell";
import { getPrograms } from "../lib/master-data";
import { ProgramsTable } from "./programs-table";

export default async function ProgramsPage() {
  const programs = await getPrograms();

  return (
    <PageShell title="Programs" description="Manage strategic programs and delivery owners.">
      <ProgramsTable programs={programs.map((program) => ({
        id: program.id,
        name: program.name,
        owner: program.owner ?? "",
        department: program.department ?? "",
        status: program.status,
      }))} />
    </PageShell>
  );
}
