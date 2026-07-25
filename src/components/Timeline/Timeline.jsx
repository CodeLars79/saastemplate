import { motion } from 'framer-motion';
import { staggerContainer, fadeUp, revealViewport } from '../../utils/motion';
import styles from './Timeline.module.css';

export default function Timeline({ items }) {
  return (
    <motion.ol
      className={styles.timeline}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      variants={staggerContainer(0.12)}
    >
      {items.map((item) => (
        <motion.li key={item.year} className={styles.item} variants={fadeUp}>
          <div className={styles.marker}>
            <span className={styles.dot} />
            <span className={styles.line} />
          </div>
          <div className={styles.content}>
            <span className={styles.year}>{item.year}</span>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.description}>{item.description}</p>
          </div>
        </motion.li>
      ))}
    </motion.ol>
  );
}
