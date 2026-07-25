import { motion } from 'framer-motion';
import Container from '../Container/Container';
import Badge from '../Badge/Badge';
import styles from './PageHero.module.css';

export default function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className={styles.hero}>
      <div className={styles.gradientBg} aria-hidden="true" />
      <Container className={styles.inner}>
        {eyebrow && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Badge>{eyebrow}</Badge>
          </motion.div>
        )}
        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            className={styles.description}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {description}
          </motion.p>
        )}
        {children}
      </Container>
    </section>
  );
}
