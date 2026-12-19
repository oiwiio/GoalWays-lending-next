import styles from "./Phone.module.css";

/** Рамка телефона с заглушкой экрана. Скриншоты передаются как children (PhoneImage). */
export function Phone({ small, children }: { small?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`${styles.phone} ${small ? styles.small : ""}`}>
      <div className={styles.screen} aria-hidden="true">
        <i className={`${styles.line} ${styles.widthMedium}`} />
        <i className={`${styles.line} ${styles.widthLong}`} />
        <i className={`${styles.line} ${styles.widthShort} ${styles.accent}`} />
        <div className={styles.tiles}>
          <i />
          <i />
          <i />
        </div>
        <div className={styles.banner} />
      </div>
      {children}
    </div>
  );
}
