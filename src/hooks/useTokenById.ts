import { useTokens } from "./useTokens";

// There is no single-token endpoint on the backend (confirmed: /getequity/tokens/{id}
// 404s, and ?id=/?tokenId= query params are silently ignored). So a token's detail is
// looked up from the same paginated list query used by the Investment Opportunities
// page, which also means only tokens present in that fetch can be found here.
export function useTokenById(id: string | undefined) {
  const { data, isLoading, isError, error, refetch } = useTokens(1);
  const tokens = data?.data.data.tokens ?? [];
  const token = id ? (tokens.find((t) => t._id === id) ?? null) : null;

  return {
    token,
    isLoading,
    isError,
    error,
    refetch,
    notFound: !isLoading && !isError && !token,
  };
}
