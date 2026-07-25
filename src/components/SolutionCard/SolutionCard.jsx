import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import styles from './SolutionCard.module.css';

export default function SolutionCard({ solution, variants }) {
  const Icon = solution.icon;
  return (
    <motion.div className={styles.card} variants={variants} whileHover={{ y: -6 }}>
      <div className={styles.iconWrap}>
        <Icon size={22} aria-hidden="true" />
      </div>
      <span className={styles.industry}>{solution.industry}</span>
      <h3 className={styles.title}>{solution.title}</h3>
      <p className={styles.description}>{solution.description}</p>
      <ul className={styles.list}>
        {solution.benefits.map((benefit) => (
          <li key={benefit} className={styles.listItem}>
            <FiCheck className={styles.check} aria-hidden="true" />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
