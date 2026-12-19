import styles from "./Logo.module.css";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const iconSize = size === "lg" ? 40 : 28;
  return (
    <a
      className={`${styles.logo} ${size === "lg" ? styles.large : ""}`}
      href="#home"
      aria-label="Goal Ways"
    >
      <img src="/assets/logo.svg" alt="" width={iconSize} height={iconSize} />
      <span>Goal Ways</span>
    </a>
  );
}
