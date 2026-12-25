import { JourneyStatusPage } from "../../components";

export function generateStaticParams() {
  return [
    { status: "active" },
    { status: "paused" },
    { status: "draft" },
    { status: "ended" },
  ];
}

export default async function JourneyStatusRoute({
  params,
}: {
  params: Promise<{ status: string }>;
}) {
  const { status } = await params;
  return <JourneyStatusPage status={status} />;
}
