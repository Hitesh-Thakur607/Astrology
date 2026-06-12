import { NavLink, Outlet } from 'react-router-dom';

const navLinkClass = ({ isActive }) =>
  [
    'rounded-full px-4 py-2 text-sm font-medium transition',
    isActive ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
  ].join(' ');

export default function AppShell() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur">
        <div className="app-shell flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="muted-label">Astrologer CRM</p>
            <h1 className="text-xl font-semibold text-white">Client intelligence for consultations and follow-ups</h1>
          </div>
          <nav className="flex flex-wrap items-center gap-2">
            <NavLink to="/" className={navLinkClass} end>
              Dashboard
            </NavLink>
            <NavLink to="/clients" className={navLinkClass}>
              Clients
            </NavLink>
            <NavLink to="/clients/new" className={navLinkClass}>
              Add Client
            </NavLink>
            <NavLink to="/consultations/new" className={navLinkClass}>
              New Consultation
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="app-shell py-8">
        <Outlet />
      </main>
    </div>
  );
}