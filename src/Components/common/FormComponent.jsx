import { TextField } from "@mui/material";

export const RenderInputText = ({ name,label, state, onChange}) => {
    const {data} = state
  return (
    <TextField
      variant="outlined"
      label={label}
      fullWidth={true}
      name={name}
      value={data[name]}
      onChange={onChange}
    />
  );
};
