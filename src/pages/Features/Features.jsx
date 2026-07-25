import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import PageHero from '../../components/PageHero/PageHero';
import Section from '../../components/Section/Section';
import Badge from '../../components/Badge/Badge';
import Button from '../../components/Button/Button';
import CTA from '../../components/CTA/CTA';
import { detailedFeatures } from '../../data/features';
import { fadeUp, revealViewport } from '../../utils/motion';
import usePageTitle from '../../hooks/usePageTitle';
import styles from './Features.module.css';

export default function Features() {
  usePageTitle('Features', 'Explore security, performance, automation, API and analytics features built for teams that move fast.');

  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Every feature, built to work together"
        description="No bolted-on add-ons. Every part of Corepath was designed as one cohesive system from day one."
      />

      <Section>
        {detailedFeatures.map((feature, index) => (
          <motion.div
            key={feature.title}
            className={`${styles.row} ${index % 2 === 1 ? styles.reverse : ''}`}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            variants={fadeUp}
          >
            <div className={styles.visual}>
              <div className={styles.visualCard}>
                <feature.icon size={40} className={styles.visualIcon} />
                <div className={styles.visualBars}>
                  <div className={styles.visualBar} style={{ width: '90%' }} />
                  <div className={styles.visualBar} style={{ width: '65%' }} />
                  <div className={styles.visualBar} style={{ width: '78%' }} />
                </div>
              </div>
            </div>
            <div className={styles.text}>
              <Badge>{feature.eyebrow}</Badge>
              <h2 className={styles.title}>{feature.title}</h2>
              <p className={styles.description}>{feature.description}</p>
              <ul className={styles.bulletList}>
                {feature.bullets.map((bullet) => (
                  <li key={bullet} className={styles.bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </Section>

      <Section background="surface" ariaLabel="Learn more">
        <motion.div
          className={styles.learnMore}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={fadeUp}
        >
          <h2 className={styles.learnTitle}>Want the full technical breakdown?</h2>
          <p className={styles.learnDescription}>Our documentation covers every endpoint, webhook, and configuration option in detail.</p>
          <Button to="/contact" icon={FiArrowRight}>View documentation</Button>
        </motion.div>
      </Section>

      <CTA
        title="See these features in your own workflow"
        description="Start a free trial and connect your first integration in minutes."
      />
    </>
  );
}
