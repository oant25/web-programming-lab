import { AdminOperatorsPage } from '@/_pages/admin-operators';

export default async function Page({ searchParams }: PageProps<'/admin/operators'>) {
  const { saved } = await searchParams;
  return <AdminOperatorsPage saved={saved === '1'} />;
}
