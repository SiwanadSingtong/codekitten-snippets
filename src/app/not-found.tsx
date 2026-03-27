import { FileCodeCorner } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-[#011426] text-white select-none">
      {/* Icon */}
      <div className="bg-linear-to-br from-primary to-primary-container p-4 rounded-2xl mb-6 text-white shadow-lg shadow-primary/20">
        <FileCodeCorner size={48} />
      </div>

      {/* 404 */}
      <h1 className="text-8xl font-black text-primary mb-2 tracking-tight">
        404
      </h1>

      <h2 className="text-2xl font-bold text-white mb-2">Page Not Found</h2>

      <p className="text-white/50 text-sm mb-8 text-center max-w-sm">
        Looks like this snippet doesn&apos;t exist. The page you&apos;re looking for may have been moved or deleted.
      </p>

      {/* Back button */}
      <Link
        href="/"
        className="flex items-center gap-2 bg-primary/20 hover:bg-primary/30 text-primary font-semibold px-6 py-2.5 rounded-lg transition-all duration-150"
      >
        ← Back to Library
      </Link>
    </div>
  );
}
