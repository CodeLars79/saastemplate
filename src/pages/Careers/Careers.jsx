import { motion } from 'framer-motion';
import { FiHeart, FiGlobe, FiTrendingUp, FiCoffee } from 'react-icons/fi';
import PageHero from '../../components/PageHero/PageHero';
import Section from '../../components/Section/Section';
import Badge from '../../components/Badge/Badge';
import ValueCard from '../../components/ValueCard/ValueCard';
import JobCard from '../../components/JobCard/JobCard';
import CTA from '../../components/CTA/CTA';
import { openPositions } from '../../data/company';
import { staggerContainer, fadeUp, revealViewport } from '../../utils/motion';
import usePageTitle from '../../hooks/usePageTitle';
import styles from './Careers.module.css';

const benefits = [
  { icon: FiGlobe, title: 'Work from anywhere', description: 'We\u2019re a fully remote team spread across 14 countries, with async-first communication.' },
  { icon: FiHeart, title: 'Health coverage', description: 'Comprehensive medical, dental, and vision coverage for you and your dependents.' },
  { icon: FiTrendingUp, title: 'Equity for everyone', description: 'Every full-time employee receives equity, because you should own what you help build.' },
  { icon: FiCoffee, title: 'Flexible time off', description: 'Unlimited PTO with a mandatory two-week minimum, so people actually take time to rest.' },
];

const hiringSteps = [
  { step: 'Application review', description: 'Our team reviews every application within 5 business days.' },
  { step: 'Intro call', description: 'A 30-minute conversation with a recruiter about your background and the role.' },
  { step: 'Skills interview', description: 'A deeper conversation or exercise with the hiring team, tailored to the role.' },
  { step: 'Team interviews', description: 'Meet 3-4 future teammates to talk through collaboration and working style.' },
  { step: 'Offer', description: 'We move fast — most candidates hear back within a week of final interviews.' },
];

export default function Careers() {
  usePageTitle('Careers', 'Join a fully remote team building the automation platform for over 12,000 companies.');

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build the platform, help shape the culture"
        description="We're a small, senior team that cares deeply about craft. Here's what it's like to work with us."
      />

      <Section>
        <motion.div
          className={styles.benefitGrid}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={staggerContainer(0.1)}
        >
          {benefits.map((benefit) => (
            <ValueCard key={benefit.title} {...benefit} variants={fadeUp} />
          ))}
        </motion.div>
      </Section>

      <Section background="surface">
        <motion.div className={styles.sectionHead} initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
          <Badge>How we hire</Badge>
          <h2 className={styles.sectionTitle}>Our hiring process</h2>
        </motion.div>
        <motion.ol
          className={styles.processList}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={staggerContainer(0.1)}
        >
          {hiringSteps.map((item, index) => (
            <motion.li key={item.step} className={styles.processItem} variants={fadeUp}>
              <span className={styles.processNumber}>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3 className={styles.processTitle}>{item.step}</h3>
                <p className={styles.processDescription}>{item.description}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </Section>

      <Section id="openings">
        <motion.div className={styles.sectionHead} initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
          <Badge>Open positions</Badge>
          <h2 className={styles.sectionTitle}>{openPositions.length} open roles</h2>
        </motion.div>
        <motion.div
          className={styles.jobList}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={staggerContainer(0.06)}
        >
          {openPositions.map((job) => (
            <JobCard key={job.title} job={job} variants={fadeUp} />
          ))}
        </motion.div>
      </Section>

      <CTA
        title="Don't see a role that fits?"
        description="We're always open to meeting talented people. Send us a note and tell us how you'd like to contribute."
        primaryLabel="Get in touch"
        primaryTo="/contact"
        secondaryLabel="Learn about us"
        secondaryTo="/about"
      />
    </>
  );
}
