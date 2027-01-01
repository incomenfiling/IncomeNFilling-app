import { priceOg } from "@/data/ogImages";
import { PRICE_LIST } from "@/data/pricing";
import { PriceGroupPage, PRICE_GROUPS } from "@/components/pricing/PriceGroupPage";

export function generateStaticParams() {
  return Object.keys(PRICE_GROUPS).map((group) => ({ group }));
}

export const dynamicParams = false;

export function generateMetadata({ params }) {
  return params.then(({ group }) => {
    const g = PRICE_GROUPS[group];
    // "{from}" in a title or description is filled from the group's first price row,
    // so a price in the snippet always equals the price on the page.
    const first = PRICE_LIST.find((x) => (x.group || "GST") === g.group)?.rows?.[0]?.[1] || "";
    const fill = (t) => t.replace("{from}", first);
    const title = fill(g.title);
    const description = fill(g.description);
    return {
      title: { absolute: title },
      description,
      alternates: { canonical: `/pricing/${group}` },
      openGraph: { images: [{ url: priceOg(group), width: 1200, height: 630 }], url: `/pricing/${group}`, title, description },
    };
  });
}

export default async function Page({ params }) {
  const { group } = await params;
  return <PriceGroupPage groupKey={group} />;
}
