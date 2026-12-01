"use client";

import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import { useNotes, useCreateNote } from "@/lib/hooks/useNotes";

export default function NotesPage() {
  const { data: notes, isLoading, error } = useNotes();
  const createNote = useCreateNote();

  return (
    <>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Notes
      </Typography>

      <Button
        variant="contained"
        disabled={createNote.isPending}
        onClick={() =>
          createNote.mutate({
            title: "Test note",
            content: "Created from React Query",
          })
        }
        sx={{ mb: 2 }}
      >
        Add test note
      </Button>

      {isLoading && <CircularProgress />}
      {error && <Alert severity="error">{error.message}</Alert>}

      {notes?.map((note) => (
        <Typography key={note.id}>
          {note.id}. {note.title}
        </Typography>
      ))}
    </>
  );
}
