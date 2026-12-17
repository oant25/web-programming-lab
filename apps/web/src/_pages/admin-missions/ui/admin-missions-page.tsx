import { LaunchMeta } from '@/entities/launch';
import { getLaunches } from '@/entities/launch/index.server';
import { AdminList } from '@/shared/ui/admin-page';

export async function AdminMissionsPage({ saved }: { saved: boolean }) {
  const result = await getLaunches();
  const rows = result.ok ? result.data.map((launch) => ({
    id: launch.id,
    name: launch.name,
    summary: (
      <>
        <LaunchMeta launchDate={launch.launchDate} status={launch.status} />
        <span>{launch.rocket} · {launch.launchSite.name} · {launch.operator.name}</span>
      </>
    ),
  })) : null;

  return (
    <AdminList
      href="/admin/missions"
      title="Миссии"
      createLabel="Добавить миссию"
      emptyMessage="Миссий пока нет."
      rows={rows}
      saved={saved}
    />
  );
}
