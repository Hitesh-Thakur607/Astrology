import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="surface p-10 text-center">
      <p className="muted-label">404</p>
      <h2 className="page-title mt-3">Page not found</h2>
      <p className="mx-auto mt-4 max-w-xl text-sm text-slate-400">The page you requested does not exist. Return to the dashboard or go back to the client directory.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link to="/" className="primary-button">Dashboard</Link>
        <Link to="/clients" className="secondary-button">Clients</Link>
      </div>
    </div>
  );
}