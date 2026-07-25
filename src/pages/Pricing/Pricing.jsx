import { useState } from 'react';
import { motion } from 'framer-motion';
import PageHero from '../../components/PageHero/PageHero';
import Section from '../../components/Section/Section';
import Badge from '../../components/Badge/Badge';
import PricingCard from '../../components/PricingCard/PricingCard';
import ComparisonTable from '../../components/ComparisonTable/ComparisonTable';
import FAQ from '../../components/FAQ/FAQ';
import CTA from '../../components/CTA/CTA';
import { pricingPlans, comparisonRows } from '../../data/pricing';
import { faqs } from '../../data/social-proof';
import { staggerContainer, fadeUp, revealViewport } from '../../utils/motion';
import usePageTitle from '../../hooks/usePageTitle';
import styles from './Pricing.module.css';

export default function Pricing() {
  usePageTitle('Pricing', 'Simple, transparent pricing that scales from your first project to enterprise deployment.');
  const [billing, setBilling] = useState('monthly');

  return (
    <>
      <PageHero eyebrow="Pricing" title="Pricing that grows with you" description="Start free. Upgrade when you need to. No surprise invoices.">
        <div className={styles.billingToggle} role="group" aria-label="Billing period">
          <button
            className={`${styles.toggleBtn} ${billing === 'monthly' ? styles.toggleActive : ''}`}
            onClick={() => setBilling('monthly')}
            aria-pressed={billing === 'monthly'}
          >
            Monthly
          </button>
          <button
            className={`${styles.toggleBtn} ${billing === 'yearly' ? styles.toggleActive : ''}`}
            onClick={() => setBilling('yearly')}
            aria-pressed={billing === 'yearly'}
          >
            Yearly <span className={styles.savePill}>Save 20%</span>
          </button>
        </div>
      </PageHero>

      <Section spacing="small">
        <motion.div
          className={styles.pricingGrid}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={staggerContainer(0.1)}
        >
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} billing={billing} variants={fadeUp} />
          ))}
        </motion.div>
      </Section>

      <Section background="surface">
        <motion.div className={styles.sectionHead} initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
          <Badge>Compare plans</Badge>
          <h2 className={styles.sectionTitle}>See exactly what's included</h2>
        </motion.div>
        <ComparisonTable rows={comparisonRows} />
      </Section>

      <Section>
        <motion.div className={styles.sectionHead} initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
          <Badge>FAQ</Badge>
          <h2 className={styles.sectionTitle}>Pricing questions, answered</h2>
        </motion.div>
        <FAQ items={faqs} />
      </Section>

      <CTA
        title="Need a custom plan for your organization?"
        description="Our sales team can build a package around your team size, compliance needs, and usage."
        primaryLabel="Contact sales"
        primaryTo="/contact"
        secondaryLabel="View documentation"
        secondaryTo="/contact"
      />
    </>
  );
}
