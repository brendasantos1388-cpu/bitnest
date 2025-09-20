import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

export function useBnbPrice() {
  const { data: priceData, isLoading, error } = useQuery({
    queryKey: ['/api/price/bnb'],
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  return {
    price: priceData?.price || 300, // Fallback price
    isLoading,
    error
  };
}
