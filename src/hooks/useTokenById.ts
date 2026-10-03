import { useQuery } from "@tanstack/react-query";
import { getTokenById } from "../lib/api/tokens";
import { ApiError } from "../lib/http";

export function useTokenById(id: string | undefined) {
  const query = useQuery({
    queryKey: ["getequity-token", id],
    queryFn: () => getTokenById(id as string),
    enabled: Boolean(id),
    staleTime: 60_000,
    retry: (failureCount, error) =>
      !(error instanceof ApiError && error.status === 404) && failureCount < 2,
  });

  return {
    token: query.data?.data.data ?? null,
    isLoading: query.isLoading,
    isError: query.isError && !(query.error instanceof ApiError && query.error.status === 404),
    error: query.error,
    refetch: query.refetch,
    notFound: query.error instanceof ApiError && query.error.status === 404,
  };
}
