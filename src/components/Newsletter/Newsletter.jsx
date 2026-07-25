import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import styles from './Newsletter.module.css';

export default function Newsletter({ title = 'Get product updates', description = 'One email a month. No spam, unsubscribe anytime.' }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={styles.wrap}>
      <div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
      {submitted ? (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={styles.success}>
          <FiCheck /> <span>You're subscribed — thanks!</span>
        </motion.div>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="newsletter-email" className="visually-hidden">Email address</label>
          <input id="newsletter-email" type="email" required placeholder="you@company.com" className={styles.input} />
          <button type="submit" className={styles.button}>
            Subscribe <FiArrowRight />
          </button>
        </form>
      )}
    </div>
  );
}
