"use client";

import { useMemo, useState } from "react";
import { Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, Grid, InputLabel, MenuItem, Select, Stack, TextField } from "@mui/material";
import { DataGrid, GridColDef, GridPaginationModel, GridSortModel } from "@mui/x-data-grid";
import { createVendor, deleteVendor, updateVendor, type VendorInput } from "./actions";

type VendorRecord = {
  id: number;
  name: string;
  contactName: string;
  email: string;
  phone: string;
  category: string;
  status: string;
};

type VendorsTableProps = {
  vendors: VendorRecord[];
};

const initialForm = {
  name: "",
  contactName: "",
  email: "",
  phone: "",
  category: "",
  status: "Active",
};

const statusOptions = ["Active", "Inactive", "Preferred"];

export function VendorsTable({ vendors }: VendorsTableProps) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<VendorRecord | null>(null);
  const [form, setForm] = useState<VendorInput>(initialForm);
  const [search, setSearch] = useState("");
  const [rows, setRows] = useState(vendors);
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 8 });
  const [sortModel, setSortModel] = useState<GridSortModel>([]);

  const filteredRows = useMemo(() => {
    const query = search.toLowerCase();
    return rows.filter((row) => !query || [row.name, row.contactName, row.category].join(" ").toLowerCase().includes(query));
  }, [rows, search]);

  const sortedRows = useMemo(() => {
    if (!sortModel.length) return filteredRows;
    const [{ field, sort }] = sortModel;
    return [...filteredRows].sort((a, b) => String(a[field as keyof VendorRecord]).localeCompare(String(b[field as keyof VendorRecord])) * (sort === "desc" ? -1 : 1));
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

  const handleOpenEdit = (row: VendorRecord) => {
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
    const payload: VendorRecord = { ...form, id: editing?.id ?? Date.now() };
    if (editing) {
      await updateVendor(payload);
    } else {
      await createVendor(payload);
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
    await deleteVendor(id);
    setRows((current) => current.filter((row) => row.id !== id));
  };

  const columns: GridColDef[] = [
    { field: "name", headerName: "Name", width: 180 },
    { field: "contactName", headerName: "Contact", width: 180 },
    { field: "email", headerName: "Email", width: 220 },
    { field: "phone", headerName: "Phone", width: 150 },
    { field: "category", headerName: "Category", width: 150 },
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
          <Button size="small" variant="outlined" onClick={() => handleOpenEdit(params.row as VendorRecord)}>Edit</Button>
          <Button size="small" color="error" variant="outlined" onClick={() => handleDelete(params.row.id)}>Delete</Button>
        </Stack>
      ),
    },
  ];

  return (
    <Box>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3, alignItems: { xs: "stretch", md: "center" } }}>
        <TextField label="Search vendors" size="small" value={search} onChange={(event) => setSearch(event.target.value)} sx={{ minWidth: 260 }} />
        <Button variant="contained" onClick={handleOpenCreate}>Create Vendor</Button>
      </Stack>
      <Box sx={{ height: 560 }}>
        <DataGrid rows={visibleRows} columns={columns} pageSizeOptions={[8]} rowCount={sortedRows.length} paginationModel={paginationModel} onPaginationModelChange={setPaginationModel} onSortModelChange={setSortModel} disableRowSelectionOnClick sx={{ borderRadius: 2, border: 1, borderColor: "divider" }} />
      </Box>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
        <DialogTitle>{editing ? "Edit Vendor" : "Create Vendor"}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Name" fullWidth value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Contact Name" fullWidth value={form.contactName} onChange={(event) => setForm({ ...form, contactName: event.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Email" fullWidth value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Phone" fullWidth value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Category" fullWidth value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} />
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
