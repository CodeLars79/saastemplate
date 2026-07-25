import { motion } from 'framer-motion';
import PageHero from '../../components/PageHero/PageHero';
import Section from '../../components/Section/Section';
import SolutionCard from '../../components/SolutionCard/SolutionCard';
import CTA from '../../components/CTA/CTA';
import { solutions } from '../../data/company';
import { staggerContainer, fadeUp, revealViewport } from '../../utils/motion';
import usePageTitle from '../../hooks/usePageTitle';
import styles from './Solutions.module.css';

export default function Solutions() {
  usePageTitle('Solutions', 'Explore how Corepath supports startups, agencies, enterprise, education, healthcare, and finance teams.');

  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Built for how your industry works"
        description="Every team has different needs. Here's how Corepath adapts to yours."
      />

      <Section>
        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={staggerContainer(0.1)}
        >
          {solutions.map((solution) => (
            <SolutionCard key={solution.industry} solution={solution} variants={fadeUp} />
          ))}
        </motion.div>
      </Section>

      <CTA
        title="Not sure which plan fits your industry?"
        description="Talk to our team and we'll help you map out the right setup for your use case."
      />
    </>
  );
}
