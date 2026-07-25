import styles from './Input.module.css';

export default function Input({ label, id, error, className = '', ...props }) {
  return (
    <div className={`${styles.field} ${className}`}>
      {label && <label htmlFor={id} className={styles.label}>{label}</label>}
      <input id={id} className={`${styles.input} ${error ? styles.errorInput : ''}`} aria-invalid={!!error} {...props} />
      {error && <span className={styles.error} role="alert">{error}</span>}
    </div>
  );
}
