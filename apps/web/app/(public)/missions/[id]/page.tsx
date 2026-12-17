import { generateMissionMetadata, MissionDetailsPage } from '@/_pages/mission-details';

export async function generateMetadata({ params }: PageProps<'/missions/[id]'>) {
  const { id } = await params;
  return generateMissionMetadata(id);
}

export default async function Page({ params }: PageProps<'/missions/[id]'>) {
  const { id } = await params;
  return <MissionDetailsPage id={id} />;
}
