import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { DASHBOARD_TEXT } from "./constants";

export default function DashboardPage() {
  const { title, cards } = DASHBOARD_TEXT.pages.dashboard;

  return (
    <>
      <Typography variant="h5" sx={{ mb: 3 }}>
        {title}
      </Typography>

      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
          },
        }}
      >
        {cards.map((label) => (
          <Paper key={label} sx={{ p: 3 }}>
            <Typography color="text.secondary">{label}</Typography>
            <Typography variant="h4" sx={{ fontWeight: 600 }}>
              0
            </Typography>
          </Paper>
        ))}
      </Box>
    </>
  );
}
