import { motion } from 'framer-motion';
import styles from './FeatureCard.module.css';

export default function FeatureCard({ icon: Icon, title, description, variants }) {
  return (
    <motion.div className={styles.card} variants={variants} whileHover={{ y: -6 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>
      <div className={styles.iconWrap}>
        <Icon size={22} aria-hidden="true" />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </motion.div>
  );
}
