import { useState, useCallback } from 'react';
import apiClient from '@/utils/api';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const request = useCallback(
    async (method: 'GET' | 'POST' | 'PUT' | 'DELETE', url: string, data?: any) => {
      setLoading(true);
      setError(null);
      try {
        const response = await apiClient({
          method,
          url,
          data,
        });
        return response.data;
      } catch (err) {
        const error = err as Error;
        setError(error);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { request, loading, error };
};
