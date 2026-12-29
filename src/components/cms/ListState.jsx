import { Alert, Box, Button, LinearProgress, Pagination, Paper, Typography } from "@mui/material";

/** Frame for a paginated CMS list: progress, error, empty state and page controls. */
export default function ListState({ request, empty, page, onPage, children }) {
  const { data, meta, error, loading, reload } = request;
  return (
    <>
      <Box sx={{ height: 4, mb: 1 }}>{loading && <LinearProgress />}</Box>
      {error && <Alert severity="error" sx={{ mb: 2 }} action={<Button color="inherit" onClick={reload}>Try again</Button>}>{error.message}</Alert>}
      {data?.length === 0 && !error && <Paper variant="outlined" sx={{ p: 4, textAlign: "center" }}><Typography>{empty}</Typography></Paper>}
      {data?.length > 0 && children(data)}
      {meta?.pages > 1 && <Pagination sx={{ mt: 2 }} count={meta.pages} page={page} onChange={(_event, next) => onPage(next)} />}
    </>
  );
}
