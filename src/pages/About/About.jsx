import { motion } from 'framer-motion';
import { FiTarget, FiEye, FiHeart, FiUsers } from 'react-icons/fi';
import PageHero from '../../components/PageHero/PageHero';
import Section from '../../components/Section/Section';
import Badge from '../../components/Badge/Badge';
import ValueCard from '../../components/ValueCard/ValueCard';
import TeamCard from '../../components/TeamCard/TeamCard';
import Timeline from '../../components/Timeline/Timeline';
import CTA from '../../components/CTA/CTA';
import { team, timeline } from '../../data/company';
import { staggerContainer, fadeUp, revealViewport } from '../../utils/motion';
import usePageTitle from '../../hooks/usePageTitle';
import styles from './About.module.css';

const values = [
  { icon: FiTarget, title: 'Mission', description: 'To give every team the automation infrastructure that used to be reserved for the biggest tech companies.' },
  { icon: FiEye, title: 'Vision', description: 'A world where repetitive operational work is invisible, and teams spend their time on what actually matters.' },
  { icon: FiHeart, title: 'Values', description: 'Move with urgency, communicate with clarity, and build things that earn trust through reliability.' },
  { icon: FiUsers, title: 'Culture', description: 'A small, senior, fully remote team that ships fast and holds a high bar for craft.' },
];

export default function About() {
  usePageTitle('About', 'Learn about Corepath\'s mission, values, timeline, and the team building the automation platform.');

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="We're building the operating layer for modern teams"
        description="Founded in 2019, Corepath now powers critical workflows for over 12,000 companies worldwide."
      />

      <Section>
        <motion.div
          className={styles.valueGrid}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={staggerContainer(0.1)}
        >
          {values.map((value) => (
            <ValueCard key={value.title} {...value} variants={fadeUp} />
          ))}
        </motion.div>
      </Section>

      <Section background="surface">
        <motion.div className={styles.sectionHead} initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
          <Badge>Our story</Badge>
          <h2 className={styles.sectionTitle}>From a shared laptop to 12,000 companies</h2>
        </motion.div>
        <Timeline items={timeline} />
      </Section>

      <Section>
        <motion.div className={styles.sectionHead} initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
          <Badge>Leadership</Badge>
          <h2 className={styles.sectionTitle}>Meet the team</h2>
        </motion.div>
        <motion.div
          className={styles.teamGrid}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={staggerContainer(0.06)}
        >
          {team.map((member) => (
            <TeamCard key={member.name} member={member} variants={fadeUp} />
          ))}
        </motion.div>
      </Section>

      <CTA
        title="Want to help us build this?"
        description="We're always looking for people who care about craft and reliability."
        primaryLabel="View open roles"
        primaryTo="/careers"
        secondaryLabel="Get in touch"
        secondaryTo="/contact"
      />
    </>
  );
}
