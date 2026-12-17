import { CatalogEmpty } from '../catalog-state';
import styles from './directory-list.module.scss';

interface DirectoryEntry {
  id: string;
  name: string;
  subtitle: string;
  description: string;
}

interface DirectoryListProps {
  entries: readonly DirectoryEntry[];
  emptyMessage: string;
}

export function DirectoryList({ entries, emptyMessage }: DirectoryListProps) {
  if (entries.length === 0) {
    return <CatalogEmpty message={emptyMessage} />;
  }

  return (
    <ul className={styles.list} role="list">
      {entries.map((entry) => (
        <li key={entry.id}>
          <article className={styles.card} id={entry.id}>
            <h2>{entry.name}</h2>
            <p className={styles.subtitle}>{entry.subtitle}</p>
            <p className={styles.description}>{entry.description}</p>
          </article>
        </li>
      ))}
    </ul>
  );
}
