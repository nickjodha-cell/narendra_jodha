"use client";

import { useMemo, useState } from "react";
import { Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, Grid, InputLabel, MenuItem, Select, Stack, TextField } from "@mui/material";
import { DataGrid, GridColDef, GridPaginationModel, GridSortModel } from "@mui/x-data-grid";
import { createCustomer, deleteCustomer, updateCustomer, type CustomerInput } from "./actions";

type CustomerRecord = {
  id: number;
  name: string;
  email: string;
  company: string;
  phone: string;
  tier: string;
  status: string;
};

type CustomersTableProps = {
  customers: CustomerRecord[];
};

const initialForm = {
  name: "",
  email: "",
  company: "",
  phone: "",
  tier: "Standard",
  status: "Active",
};

const tierOptions = ["Standard", "Growth", "Enterprise"];
const statusOptions = ["Active", "Inactive", "Prospect"];

export function CustomersTable({ customers }: CustomersTableProps) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<CustomerRecord | null>(null);
  const [form, setForm] = useState<CustomerInput>(initialForm);
  const [search, setSearch] = useState("");
  const [rows, setRows] = useState(customers);
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 8 });
  const [sortModel, setSortModel] = useState<GridSortModel>([]);

  const filteredRows = useMemo(() => {
    const query = search.toLowerCase();
    return rows.filter((row) => !query || [row.name, row.email, row.company].join(" ").toLowerCase().includes(query));
  }, [rows, search]);

  const sortedRows = useMemo(() => {
    if (!sortModel.length) return filteredRows;
    const [{ field, sort }] = sortModel;
    return [...filteredRows].sort((a, b) => {
      const left = a[field as keyof CustomerRecord];
      const right = b[field as keyof CustomerRecord];
      return String(left).localeCompare(String(right)) * (sort === "desc" ? -1 : 1);
    });
  }, [filteredRows, sortModel]);

  const visibleRows = useMemo(() => {
    const start = paginationModel.page * paginationModel.pageSize;
    return sortedRows.slice(start, start + paginationModel.pageSize);
  }, [sortedRows, paginationModel]);

  const handleOpenCreate = () => {
    setEditing(null);
    setForm(initialForm);
    setOpen(true);
  };

  const handleOpenEdit = (row: CustomerRecord) => {
    setEditing(row);
    setForm(row);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditing(null);
    setForm(initialForm);
  };

  const handleSubmit = async () => {
    const payload: CustomerRecord = { ...form, id: editing?.id ?? Date.now() };
    if (editing) {
      await updateCustomer(payload);
    } else {
      await createCustomer(payload);
    }

    setRows((current) => {
      if (editing) {
        return current.map((row) => (row.id === editing.id ? { ...row, ...payload } : row));
      }
      return [payload, ...current];
    });

    handleClose();
  };

  const handleDelete = async (id: number) => {
    await deleteCustomer(id);
    setRows((current) => current.filter((row) => row.id !== id));
  };

  const columns: GridColDef[] = [
    { field: "name", headerName: "Name", width: 180 },
    { field: "email", headerName: "Email", width: 220 },
    { field: "company", headerName: "Company", width: 190 },
    { field: "phone", headerName: "Phone", width: 160 },
    { field: "tier", headerName: "Tier", width: 120 },
    {
      field: "status",
      headerName: "Status",
      width: 120,
      renderCell: (params) => <Chip label={params.value as string} color={params.value === "Active" ? "success" : "warning"} size="small" />,
    },
    {
      field: "actions",
      headerName: "Actions",
      sortable: false,
      width: 180,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Button size="small" variant="outlined" onClick={() => handleOpenEdit(params.row as CustomerRecord)}>Edit</Button>
          <Button size="small" color="error" variant="outlined" onClick={() => handleDelete(params.row.id)}>Delete</Button>
        </Stack>
      ),
    },
  ];

  return (
    <Box>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3, alignItems: { xs: "stretch", md: "center" } }}>
        <TextField label="Search customers" size="small" value={search} onChange={(event) => setSearch(event.target.value)} sx={{ minWidth: 260 }} />
        <Button variant="contained" onClick={handleOpenCreate}>Create Customer</Button>
      </Stack>
      <Box sx={{ height: 560 }}>
        <DataGrid rows={visibleRows} columns={columns} pageSizeOptions={[8]} rowCount={sortedRows.length} paginationModel={paginationModel} onPaginationModelChange={setPaginationModel} onSortModelChange={setSortModel} disableRowSelectionOnClick sx={{ borderRadius: 2, border: 1, borderColor: "divider" }} />
      </Box>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
        <DialogTitle>{editing ? "Edit Customer" : "Create Customer"}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Name" fullWidth value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Email" fullWidth value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Company" fullWidth value={form.company} onChange={(event) => setForm({ ...form, company: event.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Phone" fullWidth value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormControl fullWidth>
                <InputLabel>Tier</InputLabel>
                <Select value={form.tier} label="Tier" onChange={(event) => setForm({ ...form, tier: event.target.value })}>
                  {tierOptions.map((option) => <MenuItem key={option} value={option}>{option}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select value={form.status} label="Status" onChange={(event) => setForm({ ...form, status: event.target.value })}>
                  {statusOptions.map((option) => <MenuItem key={option} value={option}>{option}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>{editing ? "Save" : "Create"}</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
