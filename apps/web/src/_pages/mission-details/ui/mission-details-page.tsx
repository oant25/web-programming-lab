import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LaunchMeta } from '@/entities/launch';
import { getLaunch } from '@/entities/launch/index.server';
import { CatalogError } from '@/shared/ui/catalog-state';
import styles from './mission-details-page.module.scss';

export async function MissionDetailsPage({ id }: { id: string }) {
  const result = await getLaunch(id);

  if (!result.ok && result.status === 404) {
    notFound();
  }

  const launch = result.ok ? result.data : null;

  return (
    <>
      <Link className={styles.back} href="/missions">← Все миссии</Link>
      {launch ? (
        <article className={styles.mission}>
          <h1>{launch.name}</h1>
          <LaunchMeta launchDate={launch.launchDate} status={launch.status} />
          <p className={styles.description}>{launch.description}</p>
          <dl className={styles.details}>
            <div>
              <dt>Ракета</dt>
              <dd>{launch.rocket}</dd>
            </div>
            <div>
              <dt>Стартовая площадка</dt>
              <dd>
                <Link href={`/launch-sites#${launch.launchSite.id}`}>{launch.launchSite.name}</Link>
              </dd>
              <dd className={styles.location}>{launch.launchSite.location}</dd>
            </div>
            <div>
              <dt>Оператор</dt>
              <dd>
                <Link href={`/operators#${launch.operator.id}`}>{launch.operator.name}</Link>
              </dd>
              <dd className={styles.location}>{launch.operator.country}</dd>
            </div>
          </dl>
        </article>
      ) : (
        <>
          <h1>Миссия</h1>
          <CatalogError />
        </>
      )}
    </>
  );
}
