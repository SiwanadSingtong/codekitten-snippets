"use client";

import { IconButton } from "@mui/material";
import { useRouter, useSearchParams } from "next/navigation";
import { LayoutGrid, LayoutList } from "lucide-react";

export type ViewMode = "grid" | "list";

function ViewToggle() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentView: ViewMode =
    (searchParams.get("view") as ViewMode) ?? "grid";

  const setView = (view: ViewMode) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("view", view);
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  const activeSx = {
    bgcolor: "rgba(178,197,255,0.15)",
    color: "var(--color-primary)",
  };
  const inactiveSx = { color: "rgba(255,255,255,0.4)" };

  return (
    <div className="flex items-center gap-1 bg-secondary p-1 rounded-lg">
      <IconButton
        onClick={() => setView("grid")}
        title="Grid view"
        size="large"
        sx={{
          borderRadius: 1.5,
          transition: "all 0.15s",
          ...(currentView === "grid" ? activeSx : inactiveSx),
        }}
      >
        <LayoutGrid size={24} />
      </IconButton>
      <IconButton
        onClick={() => setView("list")}
        title="List view"
        size="large"
        sx={{
          borderRadius: 1.5,
          transition: "all 0.15s",
          ...(currentView === "list" ? activeSx : inactiveSx),
        }}
      >
        <LayoutList size={24} />
      </IconButton>
    </div>
  );
}

export default ViewToggle;
