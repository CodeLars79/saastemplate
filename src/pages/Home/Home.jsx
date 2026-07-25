import { motion } from 'framer-motion';
import { FiArrowRight, FiZap, FiBarChart2, FiShield, FiSmartphone, FiLayers, FiTrendingUp } from 'react-icons/fi';
import Section from '../../components/Section/Section';
import Hero from '../../components/Hero/Hero';
import Badge from '../../components/Badge/Badge';
import Button from '../../components/Button/Button';
import FeatureCard from '../../components/FeatureCard/FeatureCard';
import IntegrationCard from '../../components/IntegrationCard/IntegrationCard';
import Testimonial from '../../components/Testimonial/Testimonial';
import PricingCard from '../../components/PricingCard/PricingCard';
import FAQ from '../../components/FAQ/FAQ';
import CTA from '../../components/CTA/CTA';
import Stats from '../../components/Stats/Stats';
import { useState } from 'react';
import { features } from '../../data/features';
import { testimonials, integrations, stats, faqs } from '../../data/social-proof';
import { pricingPlans } from '../../data/pricing';
import { staggerContainer, fadeUp, revealViewport } from '../../utils/motion';
import usePageTitle from '../../hooks/usePageTitle';
import styles from './Home.module.css';

export default function Home() {
  usePageTitle('Automate your operations', 'Corepath connects your tools, automates your workflows, and gives your team the analytics to see what\'s working.');
  const [billing, setBilling] = useState('monthly');

  return (
    <>
      <Hero />

      {/* Features */}
      <Section id="features" ariaLabel="Features">
        <motion.div className={styles.sectionHead} initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
          <Badge>Features</Badge>
          <h2 className={styles.sectionTitle}>Everything your team needs, in one place</h2>
          <p className={styles.sectionSubtitle}>
            Stop stitching tools together. Corepath brings automation, analytics, and collaboration into a single, cohesive platform.
          </p>
        </motion.div>

        <motion.div
          className={styles.featureGrid}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={staggerContainer(0.08)}
        >
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} variants={fadeUp} />
          ))}
        </motion.div>
      </Section>

      {/* Why choose us */}
      <Section background="surface" ariaLabel="Why choose Corepath">
        <motion.div className={styles.sectionHead} initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
          <Badge>Why Corepath</Badge>
          <h2 className={styles.sectionTitle}>Built for teams that can't afford downtime</h2>
        </motion.div>

        <motion.div
          className={styles.whyGrid}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={staggerContainer(0.1)}
        >
          <motion.div className={styles.whyCard} variants={fadeUp}>
            <FiZap className={styles.whyIcon} />
            <h3>Ship in hours, not weeks</h3>
            <p>Pre-built connectors and a visual workflow builder mean your first automation goes live the same day you sign up.</p>
          </motion.div>
          <motion.div className={styles.whyCard} variants={fadeUp}>
            <FiShield className={styles.whyIcon} />
            <h3>Security your CISO will approve</h3>
            <p>SOC 2 Type II certified, with encryption at rest and in transit, and granular role-based access built in from day one.</p>
          </motion.div>
          <motion.div className={styles.whyCard} variants={fadeUp}>
            <FiTrendingUp className={styles.whyIcon} />
            <h3>Scales as fast as you do</h3>
            <p>From ten requests a day to ten million, our infrastructure auto-scales so you never think about capacity again.</p>
          </motion.div>
        </motion.div>

        <div className={styles.statsWrap}>
          <Stats stats={stats} />
        </div>
      </Section>

      {/* Product showcase */}
      <Section ariaLabel="Product showcase">
        <motion.div className={styles.showcase} initial="hidden" whileInView="visible" viewport={revealViewport} variants={staggerContainer(0.15)}>
          <motion.div className={styles.showcaseText} variants={fadeUp}>
            <Badge>Analytics</Badge>
            <h2 className={styles.showcaseTitle}>See everything, in real time</h2>
            <p className={styles.showcaseDescription}>
              Live dashboards track every workflow as it runs. Filter by team, project, or trigger type, and export clean reports whenever you need them.
            </p>
            <Button to="/features" icon={FiArrowRight}>Explore analytics</Button>
          </motion.div>
          <motion.div className={styles.showcaseVisual} variants={fadeUp}>
            <div className={styles.showcaseMockup}>
              <div className={styles.mockupHeader}>
                <FiBarChart2 />
                <span>Workflow analytics</span>
              </div>
              <div className={styles.mockupChartRow}>
                {[55, 80, 40, 90, 65, 75, 50, 85].map((h, i) => (
                  <div key={i} className={styles.mockupBar} style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className={styles.mockupStatsRow}>
                <div className={styles.mockupStat}><span>1.2M</span>Runs today</div>
                <div className={styles.mockupStat}><span>99.98%</span>Success rate</div>
                <div className={styles.mockupStat}><span>84ms</span>Avg latency</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div className={`${styles.showcase} ${styles.reverse}`} initial="hidden" whileInView="visible" viewport={revealViewport} variants={staggerContainer(0.15)}>
          <motion.div className={styles.showcaseVisual} variants={fadeUp}>
            <div className={styles.showcaseMockup}>
              <div className={styles.mockupHeader}>
                <FiSmartphone />
                <span>Mobile app</span>
              </div>
              <div className={styles.phoneFrame}>
                <div className={styles.phoneNotch} />
                <div className={styles.phoneRow} />
                <div className={styles.phoneRow} />
                <div className={styles.phoneCardRow}>
                  <div className={styles.phoneCard} />
                  <div className={styles.phoneCard} />
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div className={styles.showcaseText} variants={fadeUp}>
            <Badge>Mobile</Badge>
            <h2 className={styles.showcaseTitle}>Manage workflows from anywhere</h2>
            <p className={styles.showcaseDescription}>
              Approve requests, monitor status, and get push notifications the moment something needs your attention — right from your pocket.
            </p>
            <Button to="/features" icon={FiArrowRight}>See mobile features</Button>
          </motion.div>
        </motion.div>
      </Section>

      {/* Integrations */}
      <Section background="surface" ariaLabel="Integrations">
        <motion.div className={styles.sectionHead} initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
          <Badge>Integrations</Badge>
          <h2 className={styles.sectionTitle}>Connects with the tools you already use</h2>
          <p className={styles.sectionSubtitle}>Over 200 integrations, with new ones shipping every month.</p>
        </motion.div>
        <motion.div
          className={styles.integrationGrid}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={staggerContainer(0.05)}
        >
          {integrations.map((integration) => (
            <IntegrationCard key={integration.name} {...integration} variants={fadeUp} />
          ))}
        </motion.div>
      </Section>

      {/* Testimonials */}
      <Section ariaLabel="Customer testimonials">
        <motion.div className={styles.sectionHead} initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
          <Badge>Testimonials</Badge>
          <h2 className={styles.sectionTitle}>Loved by teams around the world</h2>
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

      {/* Pricing preview */}
      <Section background="surface" ariaLabel="Pricing">
        <motion.div className={styles.sectionHead} initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
          <Badge>Pricing</Badge>
          <h2 className={styles.sectionTitle}>Simple pricing that scales with you</h2>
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
        </motion.div>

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

      {/* FAQ */}
      <Section ariaLabel="Frequently asked questions">
        <motion.div className={styles.sectionHead} initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
          <Badge>FAQ</Badge>
          <h2 className={styles.sectionTitle}>Frequently asked questions</h2>
        </motion.div>
        <FAQ items={faqs} />
      </Section>

      <CTA />
    </>
  );
}
