import { FormControlLabel, MenuItem, Switch, TextField } from "@mui/material";
import MediaField from "./MediaField";

/** Renders one entry of a cmsResources "fields" list. */
export default function FormField({ field, value, onChange, error, disabled }) {
  const { label, type = "text", required, help } = field;
  const helperText = error || help;
  if (type === "switch") {
    return <FormControlLabel control={<Switch checked={value} disabled={disabled} onChange={(event) => onChange(event.target.checked)} />} label={label} />;
  }
  if (type === "image" || type === "pdf") {
    return <MediaField label={label} type={type} value={value} onChange={onChange} error={Boolean(error)} helperText={helperText} disabled={disabled} />;
  }
  if (type === "select") {
    return (
      <TextField select label={label} value={value} onChange={(event) => onChange(event.target.value)} required={required} disabled={disabled} error={Boolean(error)} helperText={helperText} fullWidth>
        {field.options.map((option) => <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>)}
      </TextField>
    );
  }
  return (
    <TextField
      label={type === "list" ? `${label} (one per line)` : label}
      type={type === "number" || type === "date" ? type : "text"}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      required={required}
      disabled={disabled}
      error={Boolean(error)}
      helperText={helperText}
      multiline={type === "multiline" || type === "list"}
      minRows={type === "multiline" ? 4 : type === "list" ? 3 : undefined}
      slotProps={type === "date" ? { inputLabel: { shrink: true } } : undefined}
      fullWidth
    />
  );
}
