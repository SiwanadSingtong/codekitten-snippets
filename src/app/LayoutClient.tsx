"use client";

import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { theme } from "@/utils/theme";
import { ThemeProvider } from "@mui/material";
import { SnackbarProvider } from "notistack";

export default function LayoutClient({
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
        <div className="flex h-screen">
          <Sidebar />
          <div className="flex flex-col min-h-screen w-full bg-[#011426]">
            <Navbar />
            <main className="grow *:h-full *:p-6">{children}</main>
          </div>
        </div>
      </SnackbarProvider>
    </ThemeProvider>
  );
}
