"use client";

import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DetailItem from "@/components/UI/DetailItem";
import { CURRENCY_SYMBOL } from "@/lib/config/clinic";
import type { Visit } from "@/lib/api/visits";
import { PATIENTS_TEXT, VISIT_TEXT } from "./constants";

const withUnit = (value: number | null, unit: string) =>
  value === null ? "" : `${value} ${unit}`;

export default function VisitHistory({ visits }: { visits: Visit[] }) {
  if (visits.length === 0) {
    return (
      <Typography color="text.secondary">{VISIT_TEXT.history.empty}</Typography>
    );
  }

  const f = VISIT_TEXT.fields;

  return (
    <Box>
      {visits.map((v) => (
        <Accordion key={v.id} disableGutters variant="outlined" sx={{ mb: 1 }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Box
              sx={{
                display: "flex",
                gap: 1,
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <Typography sx={{ fontWeight: 600 }}>
                {new Date(v.visitDate).toLocaleString()}
              </Typography>
              <Chip
                size="small"
                label={
                  v.visitType === "new"
                    ? VISIT_TEXT.history.new
                    : VISIT_TEXT.history.revisit
                }
              />
              <Chip
                size="small"
                color={v.feeWaived ? "success" : "default"}
                label={
                  v.feeWaived
                    ? VISIT_TEXT.history.freeRevisit
                    : `${CURRENCY_SYMBOL}${v.consultationFee} (${v.paymentMode})`
                }
              />
            </Box>
          </AccordionSummary>

          <AccordionDetails>
            <Box
              sx={{
                display: "grid",
                gap: 2,
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
                },
              }}
            >
              <DetailItem
                label={VISIT_TEXT.history.reason}
                value={v.complaint}
                full
              />
              <DetailItem
                label={VISIT_TEXT.history.bp}
                value={
                  v.bpSystolic !== null && v.bpDiastolic !== null
                    ? `${v.bpSystolic}/${v.bpDiastolic} mmHg`
                    : ""
                }
                empty="-"
              />
              <DetailItem
                label={f.pulse}
                value={withUnit(v.pulse, "bpm")}
                empty="-"
              />
              <DetailItem
                label={f.spo2}
                value={withUnit(v.spo2, "%")}
                empty="-"
              />
              <DetailItem
                label={f.temperature}
                value={withUnit(v.temperature, "°C")}
                empty="-"
              />
              <DetailItem
                label={f.respiratoryRate}
                value={withUnit(v.respiratoryRate, "/min")}
                empty="-"
              />
              <DetailItem
                label={f.weight}
                value={withUnit(v.weight, "kg")}
                empty="-"
              />
              <DetailItem
                label={f.height}
                value={withUnit(v.height, "cm")}
                empty="-"
              />
              <DetailItem label={f.diagnosis} value={v.diagnosis} full />
              <DetailItem label={f.prescription} value={v.prescription} full />
              <DetailItem
                label={f.followUpDate}
                value={v.followUpDate}
                empty={PATIENTS_TEXT.none}
              />
            </Box>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}
