import { notFound } from "next/navigation";
import { ProductPage, type ProductMode } from "../components";

const modes: ProductMode[] = [
  "categories",
  "brands",
  "units",
  "labels",
  "import",
  "price-lists",
  "promotions",
  "promotion-planner",
  "price-suggestions",
  "analytics",
];

export function generateStaticParams() {
  return modes.map((section) => ({ section }));
}

export default async function ProductSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!modes.includes(section as ProductMode)) notFound();
  return <ProductPage mode={section as ProductMode} />;
}
