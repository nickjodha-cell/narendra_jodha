"use client";

import { useMemo, useState } from "react";
import { Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, Grid, InputLabel, MenuItem, OutlinedInput, Select, Stack, TextField, Typography } from "@mui/material";
import { DataGrid, GridColDef, GridPaginationModel, GridSortModel } from "@mui/x-data-grid";
import { createOrder, deleteOrder, updateOrder, type OrderInput } from "./actions";

type OrderRecord = {
  id: number;
  orderNumber: string;
  customerName: string;
  employeeName: string;
  program: string;
  businessUnit: string;
  orderDate: string;
  orderValue: number;
  expectedInvoice: number;
  commitmentMonth: string;
  probability: number;
  status: string;
  marginPercent: number;
};

type OrdersTableProps = {
  orders: OrderRecord[];
  totalCount: number;
};

const initialForm = {
  orderNumber: "",
  customerName: "",
  employeeName: "",
  program: "",
  businessUnit: "",
  orderDate: new Date().toISOString().slice(0, 10),
  orderValue: 0,
  expectedInvoice: 0,
  probability: 50,
  commitmentMonth: "January",
  status: "Pending",
  marginPercent: 0,
};

const statusOptions = ["Pending", "Approved", "In Progress", "Completed", "Delayed"];
const monthOptions = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function OrdersTable({ orders, totalCount }: OrdersTableProps) {
  const [open, setOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState<OrderRecord | null>(null);
  const [form, setForm] = useState<OrderInput & { orderDate: string }>(initialForm);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [pageSize, setPageSize] = useState(8);
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 8 });
  const [sortModel, setSortModel] = useState<GridSortModel>([]);
  const [rows, setRows] = useState(orders);

  const filteredRows = useMemo(() => {
    const query = search.toLowerCase();
    return rows.filter((row) => {
      const matchesSearch = !query || [row.orderNumber, row.customerName, row.employeeName, row.program, row.status].join(" ").toLowerCase().includes(query);
      const matchesStatus = statusFilter === "All" || row.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [rows, search, statusFilter]);

  const sortedRows = useMemo(() => {
    if (!sortModel.length) {
      return filteredRows;
    }

    const [{ field, sort }] = sortModel;
    const comparator = (a: OrderRecord, b: OrderRecord) => {
      const left = a[field as keyof OrderRecord];
      const right = b[field as keyof OrderRecord];

      if (typeof left === "number" && typeof right === "number") {
        return sort === "desc" ? right - left : left - right;
      }

      return String(left).localeCompare(String(right)) * (sort === "desc" ? -1 : 1);
    };

    return [...filteredRows].sort(comparator);
  }, [filteredRows, sortModel]);

  const visibleRows = useMemo(() => {
    const start = paginationModel.page * paginationModel.pageSize;
    const end = start + paginationModel.pageSize;
    return sortedRows.slice(start, end);
  }, [sortedRows, paginationModel]);

  const handleOpenCreate = () => {
    setEditingOrder(null);
    setForm(initialForm);
    setOpen(true);
  };

  const handleOpenEdit = (order: OrderRecord) => {
    setEditingOrder(order);
    setForm({
      ...order,
      orderDate: order.orderDate.slice(0, 10),
      orderValue: order.orderValue,
      expectedInvoice: order.expectedInvoice,
      probability: order.probability,
      marginPercent: order.marginPercent,
    });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingOrder(null);
    setForm(initialForm);
  };

  const handleSubmit = async () => {
    const payload: OrderRecord = {
      id: editingOrder?.id ?? Date.now(),
      orderNumber: form.orderNumber || `ORD-${Date.now()}`,
      customerName: form.customerName,
      employeeName: form.employeeName,
      program: form.program,
      businessUnit: form.businessUnit,
      orderDate: form.orderDate,
      orderValue: Number(form.orderValue),
      expectedInvoice: Number(form.expectedInvoice),
      commitmentMonth: form.commitmentMonth,
      probability: Number(form.probability),
      status: form.status,
      marginPercent: Number(form.marginPercent),
    };

    if (editingOrder) {
      await updateOrder({ ...payload, id: editingOrder.id });
    } else {
      await createOrder(payload);
    }

    setRows((current) => {
      if (editingOrder) {
        return current.map((order) => (order.id === editingOrder.id ? payload : order));
      }
      return [payload, ...current];
    });

    handleClose();
  };

  const handleDelete = async (id: number) => {
    await deleteOrder(id);
    setRows((current) => current.filter((order) => order.id !== id));
  };

  const columns: GridColDef[] = [
    { field: "orderNumber", headerName: "Order #", width: 120 },
    { field: "customerName", headerName: "Customer", width: 180 },
    { field: "employeeName", headerName: "Employee", width: 160 },
    { field: "program", headerName: "Program", width: 150 },
    { field: "businessUnit", headerName: "Business Unit", width: 150 },
    { field: "orderDate", headerName: "Order Date", width: 120, valueFormatter: ({ value }) => new Date(String(value)).toLocaleDateString() },
    { field: "orderValue", headerName: "Order Value", width: 130, valueFormatter: ({ value }) => `$${Number(value).toLocaleString()}` },
    { field: "expectedInvoice", headerName: "Expected Invoice", width: 150, valueFormatter: ({ value }) => `$${Number(value).toLocaleString()}` },
    { field: "commitmentMonth", headerName: "Commitment", width: 120 },
    { field: "probability", headerName: "Probability", width: 110, valueFormatter: ({ value }) => `${value}%` },
    {
      field: "status",
      headerName: "Status",
      width: 140,
      renderCell: (params) => <Chip label={params.value as string} color={params.value === "Completed" ? "success" : params.value === "Pending" ? "warning" : "info"} size="small" />,
    },
    { field: "marginPercent", headerName: "Margin %", width: 110, valueFormatter: ({ value }) => `${value}%` },
    {
      field: "actions",
      headerName: "Actions",
      width: 180,
      sortable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Button size="small" variant="outlined" onClick={() => handleOpenEdit(params.row as OrderRecord)}>
            Edit
          </Button>
          <Button size="small" color="error" variant="outlined" onClick={() => handleDelete(params.row.id)}>
            Delete
          </Button>
        </Stack>
      ),
    },
  ];

  return (
    <Box>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3, alignItems: { xs: "stretch", md: "center" } }}>
        <TextField label="Search orders" value={search} onChange={(event) => setSearch(event.target.value)} size="small" sx={{ minWidth: 260 }} />
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Status</InputLabel>
          <Select value={statusFilter} label="Status" onChange={(event) => setStatusFilter(event.target.value)}>
            <MenuItem value="All">All</MenuItem>
            {statusOptions.map((option) => (
              <MenuItem key={option} value={option}>{option}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button variant="contained" onClick={handleOpenCreate}>
          Create Order
        </Button>
      </Stack>

      <Box sx={{ height: 580, width: "100%" }}>
        <DataGrid
          rows={visibleRows}
          columns={columns}
          paginationModel={paginationModel}
          onPaginationModelChange={(model: GridPaginationModel) => setPaginationModel(model)}
          onSortModelChange={(model) => setSortModel(model)}
          pageSizeOptions={[8]}
          rowCount={sortedRows.length}
          paginationMode="server"
          sortingMode="client"
          disableRowSelectionOnClick
          sx={{ borderRadius: 2, border: 1, borderColor: "divider" }}
        />
      </Box>

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>{editingOrder ? "Edit Order" : "Create Order"}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Order Number" fullWidth value={form.orderNumber} onChange={(event) => setForm({ ...form, orderNumber: event.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Customer" fullWidth value={form.customerName} onChange={(event) => setForm({ ...form, customerName: event.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Employee" fullWidth value={form.employeeName} onChange={(event) => setForm({ ...form, employeeName: event.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Program" fullWidth value={form.program} onChange={(event) => setForm({ ...form, program: event.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Business Unit" fullWidth value={form.businessUnit} onChange={(event) => setForm({ ...form, businessUnit: event.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                label="Order Date"
                type="date"
                fullWidth
                value={form.orderDate}
                onChange={(event) => setForm({ ...form, orderDate: event.target.value })}
                slotProps={{ inputLabel: { shrink: true } }}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Order Value" type="number" fullWidth value={form.orderValue} onChange={(event) => setForm({ ...form, orderValue: Number(event.target.value) })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Expected Invoice" type="number" fullWidth value={form.expectedInvoice} onChange={(event) => setForm({ ...form, expectedInvoice: Number(event.target.value) })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormControl fullWidth>
                <InputLabel>Commitment Month</InputLabel>
                <Select value={form.commitmentMonth} label="Commitment Month" onChange={(event) => setForm({ ...form, commitmentMonth: event.target.value })}>
                  {monthOptions.map((option) => (
                    <MenuItem key={option} value={option}>{option}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Probability" type="number" fullWidth value={form.probability} onChange={(event) => setForm({ ...form, probability: Number(event.target.value) })} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select value={form.status} label="Status" onChange={(event) => setForm({ ...form, status: event.target.value })}>
                  {statusOptions.map((option) => (
                    <MenuItem key={option} value={option}>{option}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField label="Margin %" type="number" fullWidth value={form.marginPercent} onChange={(event) => setForm({ ...form, marginPercent: Number(event.target.value) })} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>{editingOrder ? "Save" : "Create"}</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
