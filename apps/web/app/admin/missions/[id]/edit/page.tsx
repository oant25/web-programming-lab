import { AdminMissionEditor } from '@/_pages/admin-missions';

export default async function Page({ params }: PageProps<'/admin/missions/[id]/edit'>) {
  const { id } = await params;
  return <AdminMissionEditor id={id} />;
}
