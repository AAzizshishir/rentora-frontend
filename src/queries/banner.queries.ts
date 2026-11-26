// queries/banner.queries.ts
import { queryOptions } from "@tanstack/react-query";
import { bannerService } from "@/services/banner.service";

export const bannerQueries = {
  all: () =>
    queryOptions({
      queryKey: ["banner"],
      queryFn: () => bannerService.getAll(),
    }),
};
