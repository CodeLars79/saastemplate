import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import Section from '../Section/Section';
import Button from '../Button/Button';
import { fadeUp, revealViewport } from '../../utils/motion';
import styles from './CTA.module.css';

export default function CTA({
  title = 'Ready to put your operations on autopilot?',
  description = 'Join over 12,000 teams already automating their busywork with Corepath.',
  primaryLabel = 'Start free trial',
  primaryTo = '/pricing',
  secondaryLabel = 'Talk to sales',
  secondaryTo = '/contact',
}) {
  return (
    <Section background="dark" spacing="large" className={styles.ctaSection}>
      <motion.div
        className={styles.wrap}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        variants={fadeUp}
      >
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>
        <div className={styles.actions}>
          <Button to={primaryTo} size="lg" icon={FiArrowRight}>{primaryLabel}</Button>
          <Button to={secondaryTo} variant="outline" size="lg">{secondaryLabel}</Button>
        </div>
      </motion.div>
    </Section>
  );
}
