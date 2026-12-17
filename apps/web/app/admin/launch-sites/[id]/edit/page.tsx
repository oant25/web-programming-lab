import { AdminLaunchSiteEditor } from '@/_pages/admin-launch-sites';

export default async function Page({ params }: PageProps<'/admin/launch-sites/[id]/edit'>) {
  const { id } = await params;
  return <AdminLaunchSiteEditor id={id} />;
}
