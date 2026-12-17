import styles from './catalog-state.module.scss';

export function CatalogEmpty({ message }: { message: string }) {
  return <p className={styles.state}>{message}</p>;
}

export function CatalogError() {
  return (
    <section className={styles.state}>
      <h2>Не удалось загрузить данные</h2>
      <p>Каталог временно недоступен. Попробуйте ещё раз.</p>
      <form method="get">
        <button type="submit">Повторить попытку</button>
      </form>
    </section>
  );
}
