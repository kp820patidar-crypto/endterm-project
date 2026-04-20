// src/hooks/useRoles.js
import { useState, useEffect } from 'react';
import { fetchRoles }          from '../services/roleService';

/**
 * Fetches all career roles from Firestore (falls back to local data).
 * Returns { roles, loading, error }.
 */
export function useRoles() {
  const [roles,   setRoles]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    fetchRoles()
      .then((data) => { if (alive) setRoles(data); })
      .catch((err)  => { if (alive) setError(err); })
      .finally(()   => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  return { roles, loading, error };
}
