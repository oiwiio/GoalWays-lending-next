import s from "./Phone.module.css";

/** Рамка телефона с заглушкой экрана. Скриншоты передаются как children (PhoneImage). */
export function Phone({ small, children }: { small?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`${s.phone} ${small ? s.sm : ""}`}>
      <div className={s.screen} aria-hidden="true">
        <i className={`${s.l} ${s.w60}`} />
        <i className={`${s.l} ${s.w90}`} />
        <i className={`${s.l} ${s.w40} ${s.b}`} />
        <div className={s.grid3}>
          <i />
          <i />
          <i />
        </div>
        <div className={s.box} />
      </div>
      {children}
    </div>
  );
}
