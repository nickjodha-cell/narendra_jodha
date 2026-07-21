"use client";

import { useMemo, useState } from "react";
import { Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, Grid, InputLabel, MenuItem, Select, Stack, TextField } from "@mui/material";
import { DataGrid, GridColDef, GridPaginationModel, GridSortModel } from "@mui/x-data-grid";
import { createProduct, deleteProduct, updateProduct, type ProductInput } from "./actions";

type ProductRecord = {
  id: number;
  name: string;
  category: string;
  sku: string;
  price: number;
  status: string;
};

type ProductsTableProps = {
  products: ProductRecord[];
};

const initialForm = {
  name: "",
  category: "",
  sku: "",
  price: 0,
  status: "Active",
};

const statusOptions = ["Active", "Inactive", "Discontinued"];

export function ProductsTable({ products }: ProductsTableProps) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<ProductRecord | null>(null);
  const [form, setForm] = useState<ProductInput>(initialForm);
  const [search, setSearch] = useState("");
  const [rows, setRows] = useState(products);
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 8 });
  const [sortModel, setSortModel] = useState<GridSortModel>([]);

  const filteredRows = useMemo(() => {
    const query = search.toLowerCase();
    return rows.filter((row) => !query || [row.name, row.category, row.sku].join(" ").toLowerCase().includes(query));
  }, [rows, search]);

  const sortedRows = useMemo(() => {
    if (!sortModel.length) return filteredRows;
    const [{ field, sort }] = sortModel;
    return [...filteredRows].sort((a, b) => String(a[field as keyof ProductRecord]).localeCompare(String(b[field as keyof ProductRecord])) * (sort === "desc" ? -1 : 1));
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

  const handleOpenEdit = (row: ProductRecord) => {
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
    const payload: ProductRecord = { ...form, id: editing?.id ?? Date.now() };
    if (editing) {
      await updateProduct(payload);
    } else {
      await createProduct(payload);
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
    await deleteProduct(id);
    setRows((current) => current.filter((row) => row.id !== id));
  };

  const columns: GridColDef[] = [
    { field: "name", headerName: "Product", width: 220 },
    { field: "category", headerName: "Category", width: 180 },
    { field: "sku", headerName: "SKU", width: 160 },
    { field: "price", headerName: "Price", width: 130, valueFormatter: ({ value }) => `$${Number(value).toLocaleString()}` },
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
          <Button size="small" variant="outlined" onClick={() => handleOpenEdit(params.row as ProductRecord)}>Edit</Button>
          <Button size="small" color="error" variant="outlined" onClick={() => handleDelete(params.row.id)}>Delete</Button>
        </Stack>
      ),
    },
  ];

  return (
    <Box>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3, alignItems: { xs: "stretch", md: "center" } }}>
        <TextField label="Search products" size="small" value={search} onChange={(event) => setSearch(event.target.value)} sx={{ minWidth: 260 }} />
        <Button variant="contained" onClick={handleOpenCreate}>Create Product</Button>
      </Stack>
      <Box sx={{ height: 560 }}>
        <DataGrid rows={visibleRows} columns={columns} pageSizeOptions={[8]} rowCount={sortedRows.length} paginationModel={paginationModel} onPaginationModelChange={setPaginationModel} onSortModelChange={setSortModel} disableRowSelectionOnClick sx={{ borderRadius: 2, border: 1, borderColor: "divider" }} />
      </Box>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
        <DialogTitle>{editing ? "Edit Product" : "Create Product"}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Name" fullWidth value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Category" fullWidth value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="SKU" fullWidth value={form.sku} onChange={(event) => setForm({ ...form, sku: event.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Price" type="number" fullWidth value={form.price} onChange={(event) => setForm({ ...form, price: Number(event.target.value) })} />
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
