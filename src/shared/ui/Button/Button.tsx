import styles from "./Button.module.css";

type Props = {
  href: string;
  variant?: "primary" | "ghost";
  compact?: boolean;
  rel?: string;
  children: React.ReactNode;
};

export function Button({ href, variant = "primary", compact, rel, children }: Props) {
  const cls = [styles.btn, styles[variant], compact && styles.compact].filter(Boolean).join(" ");
  return (
    <a className={cls} href={href} rel={rel}>
      {children}
    </a>
  );
}
