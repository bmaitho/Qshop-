// /gate — the QR at the ticketing desk. New people create a UniHive
// account first, then everyone lands on Home (which leads with Till Dawn).
import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { setAuthDestination } from '../auth/authRedirect';

const AFTER = '/home';

export default function GateEntry({ token }) {
  useEffect(() => { if (!token) setAuthDestination(AFTER); }, [token]);
  return <Navigate to={token ? AFTER : '/auth/signup'} replace />;
}
