import { AdminLaunchSitesPage } from '@/_pages/admin-launch-sites';

export default async function Page({ searchParams }: PageProps<'/admin/launch-sites'>) {
  const { saved } = await searchParams;
  return <AdminLaunchSitesPage saved={saved === '1'} />;
}
