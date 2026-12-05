// /gate — the QR at the ticketing desk. Everyone gets a UniHive account,
// then lands on the Till Dawn gate-ticket checkout.
import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { setAuthDestination } from '../auth/authRedirect';

export const GATE_TICKETS = '/events/till-dawn-2/tickets';

export default function GateEntry({ token }) {
  useEffect(() => { if (!token) setAuthDestination(GATE_TICKETS); }, [token]);
  return <Navigate to={token ? GATE_TICKETS : '/auth/signup'} replace />;
}
