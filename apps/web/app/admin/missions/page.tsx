import { AdminMissionsPage } from '@/_pages/admin-missions';

export default async function Page({ searchParams }: PageProps<'/admin/missions'>) {
  const { saved } = await searchParams;
  return <AdminMissionsPage saved={saved === '1'} />;
}
