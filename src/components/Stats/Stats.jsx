import { motion } from 'framer-motion';
import { staggerContainer, fadeUp, revealViewport } from '../../utils/motion';
import styles from './Stats.module.css';

export default function Stats({ stats, variant = 'light' }) {
  return (
    <motion.div
      className={`${styles.grid} ${variant === 'dark' ? styles.dark : ''}`}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      variants={staggerContainer(0.1)}
    >
      {stats.map((stat) => (
        <motion.div key={stat.label} className={styles.stat} variants={fadeUp}>
          <div className={styles.value}>{stat.value}</div>
          <div className={styles.label}>{stat.label}</div>
        </motion.div>
      ))}
    </motion.div>
  );
}
