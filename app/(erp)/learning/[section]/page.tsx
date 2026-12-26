import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  AssignCoursesPage,
  AssignmentsPage,
  CataloguePage,
  CategoriesPage,
  CertificateTemplatesPage,
  CertificatesPage,
  ComplianceTrainingPage,
  CoursesPage,
  LearningScorePage,
  LearningSettingsPage,
  MyLearningPage,
  TeamLearningPage,
} from "../components";

const sections = [
  "my",
  "catalogue",
  "certificates",
  "score",
  "team",
  "courses",
  "categories",
  "assign",
  "assignments",
  "templates",
  "compliance",
  "settings",
] as const;

export function generateStaticParams() {
  return sections.map((section) => ({ section }));
}

async function LearningSectionContent({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (section === "my") return <MyLearningPage />;
  if (section === "catalogue") return <CataloguePage />;
  if (section === "certificates") return <CertificatesPage />;
  if (section === "score") return <LearningScorePage />;
  if (section === "team") return <TeamLearningPage />;
  if (section === "courses") return <CoursesPage />;
  if (section === "categories") return <CategoriesPage />;
  if (section === "assign") return <AssignCoursesPage />;
  if (section === "assignments") return <AssignmentsPage />;
  if (section === "templates") return <CertificateTemplatesPage />;
  if (section === "compliance") return <ComplianceTrainingPage />;
  if (section === "settings") return <LearningSettingsPage />;
  notFound();
}

export default function LearningSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1710px] px-[30px] pt-[30px]">
          <div className="h-6 w-40 rounded bg-[#15383d]" />
          <div className="mt-3 h-4 w-72 rounded bg-[#15383d]" />
        </div>
      }
    >
      <LearningSectionContent params={params} />
    </Suspense>
  );
}
