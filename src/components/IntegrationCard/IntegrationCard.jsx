import { motion } from 'framer-motion';
import styles from './IntegrationCard.module.css';

export default function IntegrationCard({ name, variants }) {
  return (
    <motion.div className={styles.card} variants={variants} whileHover={{ y: -4, borderColor: 'var(--color-primary)' }}>
      <div className={styles.mark} aria-hidden="true">{name[0]}</div>
      <span className={styles.name}>{name}</span>
    </motion.div>
  );
}
