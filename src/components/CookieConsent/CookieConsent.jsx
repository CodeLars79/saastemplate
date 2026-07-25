import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import styles from './CookieConsent.module.css';

const STORAGE_KEY = 'corepath-cookie-consent';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        if (!window.__corepathCookieConsent) setVisible(true);
      } catch {
        setVisible(true);
      }
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = (accepted) => {
    window.__corepathCookieConsent = accepted;
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={styles.banner}
          role="dialog"
          aria-label="Cookie consent"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className={styles.text}>
            We use cookies to improve your experience and analyze site usage.
            Read our <Link to="/privacy#cookies" className={styles.link}>Cookie Policy</Link>.
          </p>
          <div className={styles.actions}>
            <button className={styles.secondary} onClick={() => dismiss(false)}>Decline</button>
            <button className={styles.primary} onClick={() => dismiss(true)}>Accept all</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
