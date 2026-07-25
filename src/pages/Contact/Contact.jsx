import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiPhone, FiCheck } from 'react-icons/fi';
import PageHero from '../../components/PageHero/PageHero';
import Section from '../../components/Section/Section';
import Input from '../../components/Input/Input';
import Textarea from '../../components/Textarea/Textarea';
import Button from '../../components/Button/Button';
import { fadeUp, revealViewport } from '../../utils/motion';
import usePageTitle from '../../hooks/usePageTitle';
import styles from './Contact.module.css';

const contactMethods = [
  { icon: FiMail, label: 'Email us', value: 'hello@corepath.io' },
  { icon: FiPhone, label: 'Call us', value: '+1 (415) 555-0198' },
  { icon: FiMapPin, label: 'Visit us', value: '548 Market St, San Francisco, CA' },
];

export default function Contact() {
  usePageTitle('Contact', 'Get in touch with the Corepath team for sales, support, or general inquiries.');
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const newErrors = {};
    if (!form.get('name')) newErrors.name = 'Please enter your name.';
    if (!form.get('email')) newErrors.email = 'Please enter your email.';
    if (!form.get('message')) newErrors.message = 'Please enter a message.';
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) setSubmitted(true);
  };

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk" description="Have a question about pricing, features, or your specific use case? We'd love to hear from you." />

      <Section>
        <div className={styles.grid}>
          <motion.div initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
            {submitted ? (
              <div className={styles.success}>
                <FiCheck size={28} />
                <h2>Message sent</h2>
                <p>Thanks for reaching out — a member of our team will reply within one business day.</p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.formRow}>
                  <Input id="name" name="name" label="Full name" placeholder="Jane Cooper" error={errors.name} />
                  <Input id="email" name="email" type="email" label="Work email" placeholder="jane@company.com" error={errors.email} />
                </div>
                <div className={styles.formRow}>
                  <Input id="company" name="company" label="Company" placeholder="Acme Inc." />
                  <Input id="team-size" name="teamSize" label="Team size" placeholder="1-10" />
                </div>
                <Textarea id="message" name="message" label="How can we help?" placeholder="Tell us a bit about what you're looking for..." error={errors.message} />
                <Button type="submit" size="lg">Send message</Button>
              </form>
            )}
          </motion.div>

          <motion.div className={styles.sidebar} initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
            <div className={styles.methods}>
              {contactMethods.map((method) => (
                <div key={method.label} className={styles.method}>
                  <div className={styles.methodIcon}><method.icon size={18} /></div>
                  <div>
                    <div className={styles.methodLabel}>{method.label}</div>
                    <div className={styles.methodValue}>{method.value}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.mapPlaceholder} role="img" aria-label="Map showing office location">
              <FiMapPin size={24} />
              <span>548 Market St, San Francisco, CA 94104</span>
            </div>
            <div className={styles.supportBox}>
              <h3>Looking for support?</h3>
              <p>Existing customers can reach our support team directly from the in-app help menu for the fastest response.</p>
            </div>
            <div className={styles.supportBox}>
              <h3>Enterprise sales</h3>
              <p>Need a custom contract, SSO, or dedicated infrastructure? Mention it in your message and we'll route you to our enterprise team.</p>
            </div>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
