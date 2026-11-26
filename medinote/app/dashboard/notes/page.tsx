import Typography from "@mui/material/Typography";
import { DASHBOARD_TEXT } from "../constants";

export default function NotesPage() {
  return (
    <Typography variant="h5">{DASHBOARD_TEXT.pages.notes.title}</Typography>
  );
}
