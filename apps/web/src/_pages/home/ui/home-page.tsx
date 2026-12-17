import Image from 'next/image';
import Link from 'next/link';
import styles from './home-page.module.scss';

export function HomePage() {
  return (
    <section className={styles.hero}>
      <div>
        <h1>
          Путешествие по <span>Вселенной</span>
        </h1>
        <p>Узнайте больше о планетах Солнечной системы и о том, как человек шёл к звёздам.</p>
        <div className={styles.links}>
          <Link className={styles.link} href="/missions">
            Открыть миссии
          </Link>
          <Link href="/planets">Смотреть планеты</Link>
        </div>
      </div>
      <Image className={styles.image} src="/images/hero.svg" alt="" width={400} height={400} />
    </section>
  );
}
