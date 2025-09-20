import { useQuery } from "@tanstack/react-query";

export function useBnbPrice() {
  return useQuery({
    queryKey: ["/api/bnb-price"],
    refetchInterval: 30000, // Refetch every 30 seconds
    staleTime: 20000, // Consider data stale after 20 seconds
  });
}
