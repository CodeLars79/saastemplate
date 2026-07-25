import { motion } from 'framer-motion';
import { FiArrowRight, FiPlay, FiTrendingUp, FiUsers, FiCheckCircle } from 'react-icons/fi';
import Container from '../Container/Container';
import Button from '../Button/Button';
import Badge from '../Badge/Badge';
import { trustedByLogos } from '../../data/social-proof';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Introduction">
      <div className={styles.gradientBg} aria-hidden="true" />
      <div className={styles.grid} aria-hidden="true" />

      <Container className={styles.inner}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <Badge>New — Automation Studio 2.0</Badge>
        </motion.div>

        <motion.h1
          className={styles.headline}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          Run your operations
          <br />
          on <span className="gradient-text">autopilot</span>
        </motion.h1>

        <motion.p
          className={styles.subhead}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Corepath connects your tools, automates your workflows, and gives your team
          the analytics to see what's working — all from one clean dashboard.
        </motion.p>

        <motion.div
          className={styles.ctaRow}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <Button to="/pricing" size="lg" icon={FiArrowRight}>Start free trial</Button>
          <Button variant="secondary" size="lg" icon={FiPlay} iconPosition="left" href="https://www.youtube.com">
            Watch demo
          </Button>
        </motion.div>

        <motion.p
          className={styles.microcopy}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          No credit card required · 14-day free trial · Cancel anytime
        </motion.p>

        <motion.div
          className={styles.mockupWrap}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.mockup}>
            <div className={styles.mockupChrome}>
              <span /><span /><span />
            </div>
            <div className={styles.mockupBody}>
              <div className={styles.mockupSidebar}>
                <div className={styles.sidebarItem} data-active="true" />
                <div className={styles.sidebarItem} />
                <div className={styles.sidebarItem} />
                <div className={styles.sidebarItem} />
              </div>
              <div className={styles.mockupMain}>
                <div className={styles.mockupChart}>
                  {[40, 65, 45, 80, 60, 95, 75].map((h, i) => (
                    <motion.div
                      key={i}
                      className={styles.bar}
                      style={{ height: `${h}%` }}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.6, delay: 0.7 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    />
                  ))}
                </div>
                <div className={styles.mockupRows}>
                  <div className={styles.mockupRow} />
                  <div className={styles.mockupRow} />
                  <div className={styles.mockupRow} />
                </div>
              </div>
            </div>
          </div>

          <motion.div
            className={styles.floatCard}
            style={{ top: '8%', left: '-4%' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <FiTrendingUp className={styles.floatIcon} />
            <div>
              <div className={styles.floatValue}>+42.8%</div>
              <div className={styles.floatLabel}>Growth this month</div>
            </div>
          </motion.div>

          <motion.div
            className={styles.floatCard}
            style={{ bottom: '10%', right: '-3%' }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05 }}
          >
            <FiCheckCircle className={styles.floatIconSuccess} />
            <div>
              <div className={styles.floatValue}>Workflow live</div>
              <div className={styles.floatLabel}>Deployed 2s ago</div>
            </div>
          </motion.div>

          <motion.div
            className={styles.floatCardSmall}
            style={{ top: '38%', right: '-6%' }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.2 }}
          >
            <FiUsers />
            <span>12,482 active users</span>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.trustedBy}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
        >
          <span className={styles.trustedLabel}>Trusted by teams at</span>
          <div className={styles.logoRow}>
            {trustedByLogos.map((name) => (
              <span key={name} className={styles.logoItem}>{name}</span>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
