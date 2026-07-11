import { Bell, Search } from "lucide-react";

function Navbar() {
  return (
    <header className="glass sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/10 px-6 lg:px-8">
      <div>
        <h2 className="text-xl font-semibold text-white">
          Dashboard
        </h2>

        <p className="mt-1 hidden text-sm text-slate-500 sm:block">
          Manage and monitor student information
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:bg-white/10 hover:text-white">
          <Search size={18} />
        </button>

        <button className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:bg-white/10 hover:text-white">
          <Bell size={18} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-500" />
        </button>

        <div className="ml-2 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 text-sm font-semibold text-white">
            SR
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-medium text-white">
              Sri Ragul
            </p>

            <p className="text-xs text-slate-500">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;