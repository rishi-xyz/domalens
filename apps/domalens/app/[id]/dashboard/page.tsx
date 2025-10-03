import { CRMDashboard } from "@/src/components/dashboard";

interface DashboardPageProps {
    id: string;
}

export default async function DashboardPage({ params }: {params: Promise<DashboardPageProps>}) {
  const { id } = await params;
  return <CRMDashboard userId={id} />;
}
