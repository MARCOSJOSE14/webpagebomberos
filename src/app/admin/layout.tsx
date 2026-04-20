import Link from "next/link";
import Image from "next/image";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-56 bg-fire text-white flex flex-col shrink-0">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/20">
          <Image src="/logo.jpg" alt="Logo" width={36} height={36} className="rounded-full" />
          <span className="font-bold text-sm leading-tight">Compañía B-120</span>
        </div>
        <nav className="flex-1 py-4">
          <ul className="space-y-1 px-2">
            <li>
              <Link
                href="/admin/personal"
                className="flex items-center gap-2 px-3 py-2 rounded text-sm hover:bg-white/10 transition-colors"
              >
                🧑‍🚒 Personal
              </Link>
            </li>
          </ul>
        </nav>
        <div className="px-5 py-4 border-t border-white/20">
          <a
            href="/"
            className="text-xs text-white/60 hover:text-white transition-colors"
          >
            ← Volver al sitio
          </a>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 bg-gray-50 p-8">{children}</main>
    </div>
  );
}
