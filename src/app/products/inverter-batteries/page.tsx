import { HomeFamilyPage } from "@/components/page/HomeFamilyPage";
import { getHomeFamily } from "@/lib/homeProducts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Inverter batteries",
  description: "Vijeta 12 V tubular inverter batteries: 150 Ah tall, 150 Ah short and 225 Ah tall, with backup times and the inverter each one suits.",
  path: "/products/inverter-batteries",
});

export default function Page() {
  return <HomeFamilyPage family={getHomeFamily("inverter-batteries")} />;
}
