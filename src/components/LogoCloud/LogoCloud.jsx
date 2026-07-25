import { motion } from 'framer-motion';
import { fadeUp, revealViewport } from '../../utils/motion';
import styles from './LogoCloud.module.css';

export default function LogoCloud({ logos, label = 'Trusted by teams at' }) {
  return (
    <motion.div
      className={styles.wrap}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      variants={fadeUp}
    >
      {label && <p className={styles.label}>{label}</p>}
      <div className={styles.row}>
        {logos.map((name) => (
          <span key={name} className={styles.item}>{name}</span>
        ))}
      </div>
    </motion.div>
  );
}
