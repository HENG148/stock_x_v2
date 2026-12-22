import { useQuery } from "@tanstack/react-query";
import { overviewService } from "../overview.service";

export const overviewKeys = {
  all: ["overview"] as const,
};

export function useOverview() {
  return useQuery({
    queryKey: overviewKeys.all,
    queryFn: overviewService.get,
    staleTime: 60_000,
  });
}