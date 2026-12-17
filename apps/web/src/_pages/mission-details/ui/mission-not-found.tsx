import Link from 'next/link';
import styles from './mission-details-page.module.scss';

export function MissionNotFound() {
  return (
    <>
      <h1>Миссия не найдена</h1>
      <Link className={styles.back} href="/missions">← Все миссии</Link>
    </>
  );
}
