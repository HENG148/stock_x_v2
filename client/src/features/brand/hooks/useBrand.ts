// import { useQuery } from "@tanstack/react-query"
// import { brandService } from "../brand.service"

// export const brandKeys = {
//   all: ["brands"] as const
// }

// export function useBrand() {
//   return useQuery({
//     queryKey: brandKeys.all,
//     queryFn: brandService.list,
//     staleTime: 5 * 60_000,
//   })
// }

import { useQuery } from "@tanstack/react-query";
import { brandService } from "../brand.service";

export const brandKeys = {
  all: ["brands"] as const,
};

export function useBrand() {
  return useQuery({
    queryKey: brandKeys.all,
    // queryFn: ({ signal }) => brandService.list(signal),
    queryFn: brandService.list,
    staleTime: 5 * 60_000,
  });
}