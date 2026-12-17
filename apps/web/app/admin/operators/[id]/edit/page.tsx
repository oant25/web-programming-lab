import { AdminOperatorEditor } from '@/_pages/admin-operators';

export default async function Page({ params }: PageProps<'/admin/operators/[id]/edit'>) {
  const { id } = await params;
  return <AdminOperatorEditor id={id} />;
}
