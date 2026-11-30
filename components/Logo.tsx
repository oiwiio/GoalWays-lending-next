import s from "./Logo.module.css";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const px = size === "lg" ? 40 : 28;
  return (
    <a className={`${s.logo} ${size === "lg" ? s.lg : ""}`} href="#home" aria-label="Goal Ways">
      <img src="/assets/logo.svg" alt="" width={px} height={px} />
      <span>Goal Ways</span>
    </a>
  );
}
