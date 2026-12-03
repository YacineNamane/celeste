import styles from "./CurtainButton.module.css";

export default function CurtainButton({
  href,
  children,
  className = "",
  target,
  rel,
  type = "button",
  onClick,
  disabled = false,
}) {
  const sharedProps = {
    className: `${styles.button} ${className}`.trim(),
    onClick,
  };

  const content = (
    <>
      <span className={styles.label}>{children}</span>
      <span className={styles.curtain} aria-hidden="true">
        <span className={styles.reflection} />
      </span>
    </>
  );

  if (href) {
    return (
      <a {...sharedProps} href={href} target={target} rel={rel}>
        {content}
      </a>
    );
  }

  return (
    <button {...sharedProps} type={type} disabled={disabled}>
      {content}
    </button>
  );
}
