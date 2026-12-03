import Typography from "@mui/material/Typography";

export default function SectionTitle({
  children,
  first,
}: {
  children: React.ReactNode;
  first?: boolean;
}) {
  return (
    <Typography
      variant="subtitle1"
      sx={{
        fontWeight: 600,
        color: "primary.main",
        gridColumn: { sm: "1 / -1" },
        mt: first ? 0 : 1.5,
      }}
    >
      {children}
    </Typography>
  );
}
