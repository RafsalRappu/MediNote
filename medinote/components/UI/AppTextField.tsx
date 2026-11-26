'use client';

import TextField, { TextFieldProps } from '@mui/material/TextField';

export default function AppTextField({ sx, ...props }: TextFieldProps) {
  return (
    <TextField
      fullWidth
      {...props}
      sx={[
        {
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
            backgroundColor: 'background.paper',
          },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    />
  );
}