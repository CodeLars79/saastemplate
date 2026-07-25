import { motion } from 'framer-motion';
import styles from './Card.module.css';

export default function Card({ children, className = '', hoverLift = true, as: Tag = 'div' }) {
  const MotionTag = motion[Tag] || motion.div;
  return (
    <MotionTag
      className={`${styles.card} ${className}`}
      whileHover={hoverLift ? { y: -6, boxShadow: 'var(--shadow-lg)' } : {}}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}
