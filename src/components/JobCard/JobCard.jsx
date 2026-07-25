import { motion } from 'framer-motion';
import { FiArrowRight, FiMapPin } from 'react-icons/fi';
import styles from './JobCard.module.css';

export default function JobCard({ job, variants }) {
  return (
    <motion.div className={styles.card} variants={variants} whileHover={{ x: 4 }}>
      <div>
        <h3 className={styles.title}>{job.title}</h3>
        <div className={styles.meta}>
          <span className={styles.department}>{job.department}</span>
          <span className={styles.metaItem}><FiMapPin size={13} /> {job.location}</span>
        </div>
      </div>
      <span className={styles.apply}>
        Apply <FiArrowRight />
      </span>
    </motion.div>
  );
}
