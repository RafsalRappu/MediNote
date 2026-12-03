import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

interface DetailItemProps {
  label: string;
  value?: string | number | null;
  full?: boolean;
  empty?: string;
}

export default function DetailItem({
  label,
  value,
  full,
  empty = "None",
}: DetailItemProps) {
  const text =
    value === null || value === undefined || value === ""
      ? empty
      : String(value);

  return (
    <Box sx={full ? { gridColumn: { sm: "1 / -1" } } : undefined}>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography sx={{ whiteSpace: "pre-wrap" }}>{text}</Typography>
    </Box>
  );
}
