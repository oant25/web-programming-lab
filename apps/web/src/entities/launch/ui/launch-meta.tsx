import { launchStatusLabels, type Launch } from '../model/launch';
import styles from './launch-meta.module.scss';

const dateFormat = new Intl.DateTimeFormat('ru-RU', {
  dateStyle: 'long',
  timeStyle: 'short',
  timeZone: 'UTC',
});

export function LaunchMeta({ launchDate, status }: Pick<Launch, 'launchDate' | 'status'>) {
  return (
    <div className={styles.meta}>
      <time dateTime={launchDate}>{dateFormat.format(new Date(launchDate))} UTC</time>
      <span className={styles.status}>{launchStatusLabels[status]}</span>
    </div>
  );
}
