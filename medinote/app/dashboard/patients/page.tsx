"use client";

import { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Snackbar from "@mui/material/Snackbar";
import Typography from "@mui/material/Typography";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AppButton from "@/components/UI/AppButton";
import AppIconButton from "@/components/UI/AppIconButton";
import ConfirmDialog from "@/components/UI/ConfirmDialog";
import DataTable, { type Column, type RowId } from "@/components/UI/DataTable";
import SearchBar from "@/components/UI/SearchBar";
import { useDebounce } from "@/lib/hooks/useDebounce";
import { useDeletePatient, usePatients } from "@/lib/hooks/usePatients";
import type { Patient } from "@/lib/api/patients";
import PatientDialog, { type DialogMode } from "./PatientDialog";
import { PATIENTS_TEXT } from "./constants";

const c = PATIENTS_TEXT.columns;

const COLUMNS: Column<Patient>[] = [
  { id: "name", header: c.name, render: (p) => p.name },
  { id: "age", header: c.age, render: (p) => p.age },
  { id: "gender", header: c.gender, render: (p) => p.gender },
  { id: "phone", header: c.phone, render: (p) => p.phone },
  {
    id: "bloodGroup",
    header: c.bloodGroup,
    render: (p) => p.bloodGroup || "—",
    hideOnMobile: true,
  },
  {
    id: "email",
    header: c.email,
    render: (p) => p.email || "—",
    hideOnMobile: true,
  },
  {
    id: "registered",
    header: c.registered,
    render: (p) => new Date(p.createdAt).toLocaleDateString(),
    hideOnMobile: true,
  },
];

export default function PatientsPage() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search.trim());

  const [selectedId, setSelectedId] = useState<RowId | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<DialogMode>("add");
  const [dialogPatient, setDialogPatient] = useState<Patient | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toast, setToast] = useState("");

  const {
    data: patients = [],
    isLoading,
    error,
  } = usePatients(debouncedSearch);
  const deleteMutation = useDeletePatient();

  const selectedPatient = patients.find((p) => p.id === selectedId) ?? null;

  const openDialog = (mode: DialogMode, patient: Patient | null = null) => {
    setDialogMode(mode);
    setDialogPatient(patient);
    setDialogOpen(true);
  };

  const openDeleteConfirm = () => {
    deleteMutation.reset();
    setConfirmOpen(true);
  };

  const handleDelete = () => {
    if (!selectedPatient) return;
    deleteMutation.mutate(selectedPatient.id, {
      onSuccess: () => {
        setConfirmOpen(false);
        setSelectedId(null);
        setToast(PATIENTS_TEXT.toast.deleted);
      },
    });
  };

  return (
    <>
      <Typography variant="h5" sx={{ mb: 2 }}>
        {PATIENTS_TEXT.title}
      </Typography>

      <Paper sx={{ p: { xs: 1.5, sm: 2 } }}>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1.5,
            mb: 2,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ flex: "1 1 260px", maxWidth: { sm: 360 } }}>
            <SearchBar
              value={search}
              onChange={(value) => {
                setSearch(value);
                setSelectedId(null);
              }}
              placeholder={PATIENTS_TEXT.searchPlaceholder}
            />
          </Box>

          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            <AppButton
              startIcon={<AddIcon />}
              onClick={() => openDialog("add")}
            >
              {PATIENTS_TEXT.buttons.add}
            </AppButton>
            <AppButton
              variant="outlined"
              startIcon={<EditIcon />}
              disabled={!selectedPatient}
              onClick={() => openDialog("edit", selectedPatient)}
            >
              {PATIENTS_TEXT.buttons.edit}
            </AppButton>
            <AppButton
              variant="outlined"
              color="error"
              startIcon={<DeleteIcon />}
              disabled={!selectedPatient}
              onClick={openDeleteConfirm}
            >
              {PATIENTS_TEXT.buttons.delete}
            </AppButton>
          </Box>
        </Box>

        <DataTable
          columns={COLUMNS}
          rows={patients}
          getRowId={(p) => p.id}
          selectedId={selectedId}
          onSelect={setSelectedId}
          loading={isLoading}
          errorMessage={error?.message}
          emptyText={PATIENTS_TEXT.empty}
          actionsHeader={PATIENTS_TEXT.columns.actions}
          renderActions={(patient) => (
            <AppIconButton
              size="small"
              tooltip={PATIENTS_TEXT.buttons.view}
              onClick={(e) => {
                e.stopPropagation();
                openDialog("view", patient);
              }}
            >
              <VisibilityIcon fontSize="small" />
            </AppIconButton>
          )}
        />
      </Paper>

      <PatientDialog
        open={dialogOpen}
        mode={dialogMode}
        patient={dialogPatient}
        onClose={() => setDialogOpen(false)}
        onSaved={(message) => {
          setToast(message);
          setSelectedId(null);
        }}
      />

      <ConfirmDialog
        open={confirmOpen}
        title={PATIENTS_TEXT.delete.title}
        message={PATIENTS_TEXT.delete.message(selectedPatient?.name ?? "")}
        confirmText={PATIENTS_TEXT.delete.confirm}
        loadingText={PATIENTS_TEXT.delete.deleting}
        loading={deleteMutation.isPending}
        errorMessage={deleteMutation.error?.message}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />

      <Snackbar
        open={!!toast}
        autoHideDuration={3000}
        onClose={() => setToast("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled" onClose={() => setToast("")}>
          {toast}
        </Alert>
      </Snackbar>
    </>
  );
}
