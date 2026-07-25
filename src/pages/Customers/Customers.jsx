import { motion } from 'framer-motion';
import PageHero from '../../components/PageHero/PageHero';
import Section from '../../components/Section/Section';
import Badge from '../../components/Badge/Badge';
import LogoCloud from '../../components/LogoCloud/LogoCloud';
import Testimonial from '../../components/Testimonial/Testimonial';
import Stats from '../../components/Stats/Stats';
import CTA from '../../components/CTA/CTA';
import { caseStudies, } from '../../data/company';
import { testimonials, stats, trustedByLogos } from '../../data/social-proof';
import { staggerContainer, fadeUp, revealViewport } from '../../utils/motion';
import usePageTitle from '../../hooks/usePageTitle';
import styles from './Customers.module.css';

export default function Customers() {
  usePageTitle('Customers', 'See how 12,000+ companies use Corepath to automate their operations and scale with confidence.');

  return (
    <>
      <PageHero
        eyebrow="Customers"
        title="Trusted by 12,000+ companies"
        description="From early-stage startups to public enterprises, teams rely on Corepath to run their most important workflows."
      />

      <Section spacing="small">
        <LogoCloud logos={trustedByLogos} label="" />
      </Section>

      <Section background="surface">
        <Stats stats={stats} />
      </Section>

      <Section>
        <motion.div className={styles.sectionHead} initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
          <Badge>Case studies</Badge>
          <h2 className={styles.sectionTitle}>Real results from real teams</h2>
        </motion.div>

        <motion.div
          className={styles.caseGrid}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={staggerContainer(0.1)}
        >
          {caseStudies.map((study) => (
            <motion.article key={study.company} className={styles.caseCard} variants={fadeUp}>
              <span className={styles.caseIndustry}>{study.industry}</span>
              <div className={styles.caseMetric}>{study.metric}</div>
              <div className={styles.caseMetricLabel}>{study.metricLabel}</div>
              <p className={styles.caseSummary}>{study.summary}</p>
              <span className={styles.caseCompany}>{study.company}</span>
            </motion.article>
          ))}
        </motion.div>
      </Section>

      <Section background="surface">
        <motion.div className={styles.sectionHead} initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
          <Badge>Testimonials</Badge>
          <h2 className={styles.sectionTitle}>What our customers say</h2>
        </motion.div>
        <motion.div
          className={styles.testimonialGrid}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={staggerContainer(0.1)}
        >
          {testimonials.map((testimonial) => (
            <Testimonial key={testimonial.name} {...testimonial} variants={fadeUp} />
          ))}
        </motion.div>
      </Section>

      <CTA title="Ready to become our next case study?" />
    </>
  );
}
