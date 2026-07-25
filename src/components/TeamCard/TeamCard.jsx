import { motion } from 'framer-motion';
import styles from './TeamCard.module.css';

export default function TeamCard({ member, variants }) {
  const initials = member.name.split(' ').map((n) => n[0]).join('');

  return (
    <motion.div className={styles.card} variants={variants} whileHover={{ y: -4 }}>
      <div className={styles.avatar} aria-hidden="true">{initials}</div>
      <h3 className={styles.name}>{member.name}</h3>
      <p className={styles.role}>{member.role}</p>
    </motion.div>
  );
}
