import { useState } from "react";
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { toQuery } from "../../api/client";
import ListState from "../../components/cms/ListState";
import PageHeader from "../../components/cms/PageHeader";
import { useApi } from "../../hooks/useApi";

export default function AdminActivity() {
  const [page, setPage] = useState(1);
  const request = useApi(`/admin/activity${toQuery({ page, limit: 25 })}`);
  return (
    <>
      <PageHeader title="Activity" description="Who changed what. Entries are kept for 180 days." />
      <ListState request={request} empty="No activity yet." page={page} onPage={setPage}>
        {(entries) => (
          <TableContainer component={Paper} variant="outlined">
            <Table size="small">
              <TableHead><TableRow>{["When", "User", "Action", "Module", "Item"].map((title) => <TableCell key={title}>{title}</TableCell>)}</TableRow></TableHead>
              <TableBody>
                {entries.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell>{new Date(entry.createdAt).toLocaleString()}</TableCell>
                    <TableCell>{entry.userName}</TableCell>
                    <TableCell>{entry.action}</TableCell>
                    <TableCell>{entry.module}</TableCell>
                    <TableCell>{entry.targetLabel}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </ListState>
    </>
  );
}
