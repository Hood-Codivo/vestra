import { useQuery } from "@tanstack/react-query";
import { getTokens, getRaisingTokens, searchTokens, type TokenSearchParams } from "../lib/api/tokens";

// Collect the API's pages so display pagination and sorting happen locally.
export function useInvestmentCatalog(params: Pick<TokenSearchParams, "name" | "investmentType">, raising = false) {
  return useQuery({
    queryKey: ["investment-catalog", params, raising],
    queryFn: async () => {
      const fetchPage = (page: number) => raising ? getRaisingTokens(page) : params.name || params.investmentType
        ? searchTokens({ ...params, page })
        : getTokens(page);
      const first = (await fetchPage(1)).data.data;
      const tokens = [...first.tokens];
      for (let page = 2; page <= first.pages; page += 1) {
        tokens.push(...(await fetchPage(page)).data.data.tokens);
      }
      const unique = [...new Map(tokens.map((token) => [token._id, token])).values()];
      return raising ? unique.filter((token) =>
        (!params.name || token.name.toLowerCase().includes(params.name.toLowerCase())) &&
        (!params.investmentType || token.investment_type?.toLowerCase() === params.investmentType)
      ) : unique;
    },
    staleTime: 30_000,
  });
}
