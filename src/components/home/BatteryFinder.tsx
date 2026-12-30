import { getHomeFamily } from "@/lib/homeProducts";
import places from "./indiaCities.json";
import { FinderForm } from "./FinderForm";
import type { HomePick } from "./finderPicks";

/**
 * Runs on the server, so the product sheet and the 1,800 place names stay out
 * of the browser. The form gets the few facts it can show and the state names;
 * a state's cities are fetched when the visitor reaches that question.
 */
export function BatteryFinder() {
  const family = getHomeFamily("inverter-batteries");
  const spec = (label: string) => family.specs.find((row) => row[0] === label)?.slice(1) ?? [];
  const backup = spec("Backup at 300 W");
  const inverter = spec("Inverter size");

  const picks: HomePick[] = family.models.map((model, index) => ({
    id: model.id,
    name: model.name,
    photo: model.photo.src,
    line: `${backup[index]} at 300 W. For a ${inverter[index]} inverter.`,
    href: `/products/${family.slug}#${model.id}`,
  }));

  return <FinderForm picks={picks} states={Object.keys(places)} />;
}
