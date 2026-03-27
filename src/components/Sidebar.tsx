import { Archive, Blocks, FileCodeCorner, Package2, Star, Trash2 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuLists = [
  {
    title: "Library",
    link: "/",
    icon: <Archive size={18} />,
  },
  {
    title: "Favorites",
    link: "/favorites",
    icon: <Star size={18} />,
  },
  {
    title: "Categories",
    link: "/categories",
    icon: <Blocks size={18} />,
  },
];

const menuActions = [
  {
    title: "Archive",
    link: "/archive",
    icon: <Package2 size={18} />,
  },
  {
    title: "Trash",
    link: "/trash",
    icon: <Trash2 size={18} />,
  },
];

function Sidebar() {
  const pathname = usePathname();
  return (
    <div className="bg-secondary py-4 px-2 flex flex-col gap-8">
      {/* TITLE */}
      <div className="flex items-center gap-4 ml-4">
        <div className="text-pri bg-linear-to-br from-primary to-primary-container p-2 rounded-lg text-white">
          <FileCodeCorner size={28} />
        </div>
        <div className="flex flex-col">
          <h1 className="text-lg font-bold text-primary">CodeKitten</h1>
          <span className="text-xs font-semibold text-white/50">V0.0.1</span>
        </div>
      </div>

      {/* MENU */}
      <div className="flex flex-col justify-between h-full">
        {/* MENU */}
        <ul className="flex flex-col gap-2">
          {menuLists.map((m) => (
            <li key={m.title}>
              <Link
                href={m.link}
                className={`flex items-center gap-2 min-w-58 p-4 rounded-md transition-all duration-150 font-semibold text-md 
                  ${pathname === m.link ? "bg-primary/20 text-primary" : "text-white hover:bg-primary/10"}
                `}
              >
                {m.icon}
                {m.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* ACTION */}
        <ul>
          {menuActions.map((m) => (
            <li key={m.title}>
              <Link
                href={m.link}
                className={`flex items-center gap-2 min-w-58 p-4 rounded-md transition-all duration-150 font-semibold text-md 
                  ${pathname === m.link ? "bg-primary/20 text-primary" : "text-white hover:bg-primary/10"}
                `}
              >
                {m.icon}
                {m.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;
