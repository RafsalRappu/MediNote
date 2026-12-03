"use client";

import { useState } from "react";
import Alert from "@mui/material/Alert";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Snackbar from "@mui/material/Snackbar";
import Typography from "@mui/material/Typography";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import EventNoteIcon from "@mui/icons-material/EventNote";
import PersonIcon from "@mui/icons-material/Person";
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
import VisitDialog from "./VisitDialog";
import { PATIENTS_TEXT } from "./constants";

const c = PATIENTS_TEXT.columns;

const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");

const COLUMNS: Column<Patient>[] = [
  {
    id: "name",
    header: c.name,
    render: (p) => (
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <Avatar
          sx={{
            width: 32,
            height: 32,
            fontSize: 13,
            bgcolor: "primary.light",
            color: "#fff",
          }}
        >
          {initials(p.name)}
        </Avatar>
        <Typography component="span" sx={{ fontWeight: 500 }}>
          {p.name}
        </Typography>
      </Box>
    ),
  },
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
  const [visitOpen, setVisitOpen] = useState(false);
  const [visitPatient, setVisitPatient] = useState<Patient | null>(null);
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

  const openVisit = (patient: Patient) => {
    setVisitPatient(patient);
    setVisitOpen(true);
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
      <Paper variant="outlined" sx={{ p: { xs: 1.5, sm: 2.5 } }}>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
            mb: 2.5,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 2,
              alignItems: "center",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: 2.5,
                  bgcolor: "action.hover",
                  color: "text.secondary",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <PersonIcon fontSize="small" />
              </Box>
              <Typography
                component="span"
                sx={{ fontSize: 24, fontWeight: 700, lineHeight: 1 }}
              >
                {patients.length}
              </Typography>
              <Typography
                component="span"
                sx={{ fontSize: 13, color: "text.secondary" }}
              >
                {debouncedSearch
                  ? PATIENTS_TEXT.count.matching
                  : PATIENTS_TEXT.count.total}
              </Typography>
            </Box>

            <Box sx={{ width: { xs: "100%", sm: 280 } }}>
              <SearchBar
                value={search}
                onChange={(value) => {
                  setSearch(value);
                  setSelectedId(null);
                }}
                placeholder={PATIENTS_TEXT.searchPlaceholder}
              />
            </Box>
          </Box>

          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            <AppButton
              variant="outlined"
              startIcon={<EventNoteIcon />}
              disabled={!selectedPatient}
              onClick={() => selectedPatient && openVisit(selectedPatient)}
            >
              {PATIENTS_TEXT.buttons.visit}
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
            <AppButton
              startIcon={<AddIcon />}
              onClick={() => openDialog("add")}
            >
              {PATIENTS_TEXT.buttons.add}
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
        onSaved={(message, saved) => {
          setToast(message);
          setSelectedId(null);
          if (dialogMode === "add" && saved) openVisit(saved);
        }}
        onAddVisit={(patient) => {
          setDialogOpen(false);
          openVisit(patient);
        }}
      />

      <VisitDialog
        open={visitOpen}
        patient={visitPatient}
        onClose={() => setVisitOpen(false)}
        onSaved={(message) => setToast(message)}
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
