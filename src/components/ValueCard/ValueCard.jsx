import { motion } from 'framer-motion';
import styles from './ValueCard.module.css';

export default function ValueCard({ icon: Icon, title, description, variants }) {
  return (
    <motion.div className={styles.card} variants={variants}>
      {Icon && (
        <div className={styles.iconWrap}>
          <Icon size={20} aria-hidden="true" />
        </div>
      )}
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </motion.div>
  );
}
