import Image from 'next/image';
import { planets } from '../model/planets';
import styles from './planets-page.module.scss';

export function PlanetsPage() {
  return (
    <>
      <h1>Планеты</h1>
      <nav className={styles.navigation} aria-label="Планеты в справочнике">
        {planets.map((planet) => (
          <a key={planet.id} href={`#${planet.id}`}>
            {planet.name}
          </a>
        ))}
      </nav>
      <div className={styles.cards}>
        {planets.map((planet) => (
          <article className={styles.card} id={planet.id} key={planet.id}>
            <Image
              className={styles.image}
              src={`/images/planet-${planet.id}.svg`}
              alt=""
              width={200}
              height={200}
            />
            <div>
              <h2>{planet.name}</h2>
              <p>{planet.lead}</p>
              <ul>
                {planet.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <details>
                <summary>Подробнее</summary>
                <p>{planet.more}</p>
              </details>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
