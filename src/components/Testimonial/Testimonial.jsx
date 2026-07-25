import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import styles from './Testimonial.module.css';

export default function Testimonial({ quote, name, role, company, rating = 5, variants }) {
  const initials = name.split(' ').map((n) => n[0]).join('');

  return (
    <motion.figure className={styles.card} variants={variants}>
      <div className={styles.stars} aria-hidden="true">
        {Array.from({ length: rating }).map((_, i) => (
          <FiStar key={i} className={styles.star} />
        ))}
      </div>
      <blockquote className={styles.quote}>“{quote}”</blockquote>
      <figcaption className={styles.author}>
        <div className={styles.avatar} aria-hidden="true">{initials}</div>
        <div>
          <div className={styles.name}>{name}</div>
          <div className={styles.role}>{role}, {company}</div>
        </div>
      </figcaption>
    </motion.figure>
  );
}
