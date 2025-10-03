import { useState, useCallback } from 'react';
import { TokenizedName } from '../graphql/types';

interface UseTokenizedDomainsReturn {
  tokenizedNames: TokenizedName[];
  isLoading: boolean;
  error: string | null;
  fetchTokenizedNames: () => Promise<void>;
  refetch: () => Promise<void>;
}

export function useTokenizedDomains(): UseTokenizedDomainsReturn {
  const [tokenizedNames, setTokenizedNames] = useState<TokenizedName[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTokenizedNames = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Call the API route that uses SubgraphService
      const response = await fetch('/api/tokenized-domains', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch tokenized domains: ${response.statusText}`);
      }

      const data = await response.json();
      setTokenizedNames(data.names || []);
    } catch (err) {
      console.error('Error fetching tokenized names:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch tokenized domains');
      setTokenizedNames([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refetch = useCallback(async () => {
    await fetchTokenizedNames();
  }, [fetchTokenizedNames]);

  return {
    tokenizedNames,
    isLoading,
    error,
    fetchTokenizedNames,
    refetch,
  };
}
