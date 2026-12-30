import { HomeFamilyPage } from "@/components/page/HomeFamilyPage";
import { getHomeFamily } from "@/lib/homeProducts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Home inverters",
  description: "Vijeta 880 VA digital home UPS and the Micromax 950Q solar home UPS, compared: power, battery, charging and size.",
  path: "/products/home-inverters",
});

export default function Page() {
  return <HomeFamilyPage family={getHomeFamily("home-inverters")} />;
}
