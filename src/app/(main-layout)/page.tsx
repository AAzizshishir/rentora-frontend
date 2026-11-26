import Banner from "@/components/layout/Banner";
// import BestDeals from "@/components/layout/Best-deals";
import HowItWorks from "@/components/layout/how-it-works";
import KeyFeatures from "@/components/layout/key-features";
import TopProperty from "@/components/layout/top-property";
import { bannerQueries } from "@/queries/banner.queries";
import { bannerService } from "@/services/banner.service";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";

export default async function Home() {
  const queryClient = new QueryClient();

  await Promise.all([queryClient.prefetchQuery(bannerQueries.all())]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {/* <BestDeals /> */}
      <Banner />
      <TopProperty />
      <KeyFeatures />
      <HowItWorks />
    </HydrationBoundary>
  );
}
