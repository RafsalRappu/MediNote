"use client";

import IconButton, { IconButtonProps } from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";

interface AppIconButtonProps extends IconButtonProps {
  tooltip?: string;
}

export default function AppIconButton({
  tooltip,
  children,
  ...props
}: AppIconButtonProps) {
  const button = (
    <IconButton aria-label={tooltip} {...props}>
      {children}
    </IconButton>
  );

  return tooltip ? <Tooltip title={tooltip}>{button}</Tooltip> : button;
}
