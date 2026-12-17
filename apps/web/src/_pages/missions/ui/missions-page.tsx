import Link from 'next/link';
import { LaunchMeta } from '@/entities/launch';
import { getLaunches } from '@/entities/launch/index.server';
import { CatalogEmpty, CatalogError } from '@/shared/ui/catalog-state';
import styles from './missions-page.module.scss';

export async function MissionsPage() {
  const result = await getLaunches();
  let contents;

  if (!result.ok) {
    contents = <CatalogError />;
  } else if (result.data.length === 0) {
    contents = <CatalogEmpty message="Миссий пока нет." />;
  } else {
    contents = (
      <ul className={styles.cards}>
        {result.data.map((launch) => (
          <li className={styles.card} key={launch.id}>
            <LaunchMeta launchDate={launch.launchDate} status={launch.status} />
            <h2>
              <Link href={`/missions/${launch.id}`}>{launch.name}</Link>
            </h2>
            <p>{launch.rocket} · {launch.launchSite.name} · {launch.operator.name}</p>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <>
      <h1>Миссии</h1>
      {contents}
    </>
  );
}
