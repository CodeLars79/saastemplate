import { motion } from 'framer-motion';
import { FiArrowLeft, FiHome } from 'react-icons/fi';
import Section from '../../components/Section/Section';
import Button from '../../components/Button/Button';
import usePageTitle from '../../hooks/usePageTitle';
import styles from './NotFound.module.css';

export default function NotFound() {
  usePageTitle('Page not found');

  return (
    <Section spacing="large">
      <motion.div
        className={styles.wrap}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className={styles.code}>404</span>
        <h1 className={styles.title}>This page took a wrong turn</h1>
        <p className={styles.description}>
          The page you're looking for doesn't exist or may have moved. Let's get you back on track.
        </p>
        <div className={styles.actions}>
          <Button to="/" icon={FiHome} iconPosition="left">Back to home</Button>
          <Button to="/contact" variant="secondary" icon={FiArrowLeft} iconPosition="left">Contact support</Button>
        </div>
      </motion.div>
    </Section>
  );
}
