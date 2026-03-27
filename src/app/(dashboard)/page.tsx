import ViewToggle, { ViewMode } from "@/components/ui/ViewToggle";
import { Suspense } from "react";

interface HomeProps {
  searchParams: Promise<{ view?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const { view } = await searchParams;
  const viewMode: ViewMode = view === "list" ? "list" : "grid";

  return (
    <div className="flex gap-4">
      {/* LEFT */}
      <div className="w-4/5">
        {/* HEADER */}
        <div className="flex items-center justify-between">
          {/* TITLE */}
          <div className="flex flex-col">
            <h1 className="text-4xl font-black text-primary tracking-tight">
              Recent Snippets
            </h1>
            <p className="text-white/50 text-sm font-semibold">
              Found xxx items in your library
            </p>
          </div>

          {/* VIEW TOGGLE */}
          <Suspense>
            <ViewToggle />
          </Suspense>
        </div>
      </div>
      {/* RIGHT */}
      <div className="w-1/5">
        {/* CATEGORY */}
        <div className="bg-secondary p-4 rounded-xl">
          {/* TITLE AND RESET */}
          <div className="flex items-center justify-between">
            <h3 className="text-primary font-bold">CATEGORIES</h3>
            <p className="uppercase text-xs font-semibold text-blue-400">reset</p>
          </div>
        </div>
      </div>
    </div>
  );
}
