import { JourneyTemplatePage } from "../../../missing-ui";

export function generateStaticParams() {
  return [{ path: "welcome" }, { path: "first-purchase" }];
}

export default async function JourneyTemplateRoute({
  params,
}: {
  params: Promise<{ path: string }>;
}) {
  const { path } = await params;
  return <JourneyTemplatePage path={path} />;
}
