import { JourneyStatusPage } from "../../components";

export function generateStaticParams() {
  return [
    { status: "active" },
    { status: "paused" },
    { status: "draft" },
    { status: "ended" },
    { status: "messages" },
    { status: "replies" },
    { status: "audiences" },
    { status: "settings" },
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
