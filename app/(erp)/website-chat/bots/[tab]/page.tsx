import { notFound } from "next/navigation";
import { BotDetailPage } from "../../components";

const tabs = ["flow", "look", "publish", "chats", "reports", "test"];

export function generateStaticParams() {
  return tabs.map((tab) => ({ tab }));
}

export default async function WebsiteChatBotTabPage({
  params,
}: {
  params: Promise<{ tab: string }>;
}) {
  const { tab } = await params;
  if (!tabs.includes(tab)) notFound();
  return <BotDetailPage tab={tab} />;
}
