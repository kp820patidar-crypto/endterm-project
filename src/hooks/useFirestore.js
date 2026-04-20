// src/hooks/useFirestore.js
import { useState, useCallback } from 'react';

/**
 * Generic wrapper for async Firestore operations providing
 * loading + error state management.
 *
 * Usage:
 *   const { execute, loading, error } = useFirestore(myServiceFn);
 *   await execute(arg1, arg2);
 */
export function useFirestore(asyncFn) {
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  const execute = useCallback(async (...args) => {
    setLoading(true);
    setError(null);
    try {
      const result = await asyncFn(...args);
      return result;
    } catch (err) {
      setError(err.message || 'An error occurred');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [asyncFn]);

  return { execute, loading, error };
}
