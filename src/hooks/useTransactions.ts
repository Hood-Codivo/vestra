import { useQuery } from "@tanstack/react-query";
import { getTransactions } from "../lib/api/transactions";
import { useAuth } from "../context/AuthContext";

export function useTransactions() {
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["transactions", "me"],
    queryFn: getTransactions,
    enabled: isAuthenticated,
    staleTime: 30_000,
  });
}
