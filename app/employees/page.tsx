import { PageShell } from "../components/page-shell";
import { getEmployees } from "../lib/master-data";
import { EmployeesTable } from "./employees-table";

export default async function EmployeesPage() {
  const employees = await getEmployees();

  return (
    <PageShell title="Employees" description="Coordinate staffing and team performance.">
      <EmployeesTable employees={employees.map((employee) => ({
        id: employee.id,
        name: employee.name,
        email: employee.email,
        role: employee.role,
        department: employee.department,
        status: employee.status,
      }))} />
    </PageShell>
  );
}
