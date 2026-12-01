"use client";

import { useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TablePagination from "@mui/material/TablePagination";
import Radio from "@mui/material/Radio";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";

export type RowId = number | string;

export interface Column<T> {
  id: string;
  header: string;
  render: (row: T) => React.ReactNode;
  hideOnMobile?: boolean;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  getRowId: (row: T) => RowId;
  selectedId: RowId | null;
  onSelect: (id: RowId | null) => void;
  renderActions?: (row: T) => React.ReactNode;
  actionsHeader?: string;
  loading?: boolean;
  errorMessage?: string;
  emptyText?: string;
}

export default function DataTable<T>({
  columns,
  rows,
  getRowId,
  selectedId,
  onSelect,
  renderActions,
  actionsHeader = "Actions",
  loading = false,
  errorMessage,
  emptyText = "No records found.",
}: DataTableProps<T>) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const lastPage = Math.max(0, Math.ceil(rows.length / rowsPerPage) - 1);
  const currentPage = Math.min(page, lastPage);
  const visibleRows = rows.slice(
    currentPage * rowsPerPage,
    (currentPage + 1) * rowsPerPage,
  );
  const colSpan = columns.length + 1 + (renderActions ? 1 : 0);

  const hideSx = (hide?: boolean) =>
    hide ? { display: { xs: "none", md: "table-cell" } } : undefined;

  return (
    <>
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table size="small" sx={{ minWidth: 480 }}>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox" />
              {columns.map((col) => (
                <TableCell
                  key={col.id}
                  sx={{ fontWeight: 600, ...hideSx(col.hideOnMobile) }}
                >
                  {col.header}
                </TableCell>
              ))}
              {renderActions && (
                <TableCell align="right" sx={{ fontWeight: 600 }}>
                  {actionsHeader}
                </TableCell>
              )}
            </TableRow>
          </TableHead>

          <TableBody>
            {errorMessage ? (
              <TableRow>
                <TableCell colSpan={colSpan}>
                  <Alert severity="error">{errorMessage}</Alert>
                </TableCell>
              </TableRow>
            ) : loading && rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={colSpan}>
                  <Box
                    sx={{ display: "flex", justifyContent: "center", py: 4 }}
                  >
                    <CircularProgress size={28} />
                  </Box>
                </TableCell>
              </TableRow>
            ) : rows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={colSpan}
                  align="center"
                  sx={{ py: 4, color: "text.secondary" }}
                >
                  {emptyText}
                </TableCell>
              </TableRow>
            ) : (
              visibleRows.map((row) => {
                const id = getRowId(row);
                const isSelected = id === selectedId;

                return (
                  <TableRow
                    key={id}
                    hover
                    selected={isSelected}
                    onClick={() => onSelect(isSelected ? null : id)}
                    sx={{ cursor: "pointer" }}
                  >
                    <TableCell padding="checkbox">
                      <Radio
                        checked={isSelected}
                        size="small"
                        slotProps={{
                          input: { readOnly: true, "aria-label": "Select row" },
                        }}
                      />
                    </TableCell>
                    {columns.map((col) => (
                      <TableCell key={col.id} sx={hideSx(col.hideOnMobile)}>
                        {col.render(row)}
                      </TableCell>
                    ))}
                    {renderActions && (
                      <TableCell align="right">{renderActions(row)}</TableCell>
                    )}
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={rows.length}
        page={currentPage}
        onPageChange={(_, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(Number(e.target.value));
          setPage(0);
        }}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </>
  );
}
