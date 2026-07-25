import styles from './Textarea.module.css';

export default function Textarea({ label, id, error, className = '', rows = 5, ...props }) {
  return (
    <div className={`${styles.field} ${className}`}>
      {label && <label htmlFor={id} className={styles.label}>{label}</label>}
      <textarea id={id} rows={rows} className={`${styles.textarea} ${error ? styles.errorInput : ''}`} aria-invalid={!!error} {...props} />
      {error && <span className={styles.error} role="alert">{error}</span>}
    </div>
  );
}
