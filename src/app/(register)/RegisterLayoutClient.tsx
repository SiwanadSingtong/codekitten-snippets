"use client";

import { theme } from "@/utils/theme";
import { ThemeProvider } from "@mui/material";
import { SnackbarProvider } from "notistack";

export default function RegisterLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider theme={theme}>
      <SnackbarProvider
        maxSnack={3}
        autoHideDuration={2000}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        {children}
      </SnackbarProvider>
    </ThemeProvider>
  );
}
