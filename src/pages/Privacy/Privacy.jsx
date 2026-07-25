import PageHero from '../../components/PageHero/PageHero';
import Section from '../../components/Section/Section';
import usePageTitle from '../../hooks/usePageTitle';
import styles from './Legal.module.css';

const sections = [
  {
    title: '1. Information we collect',
    body: 'We collect information you provide directly to us, such as when you create an account, fill out a form, or contact support. This may include your name, email address, company name, and billing details. We also automatically collect certain information about your device and usage of our services.',
  },
  {
    title: '2. How we use your information',
    body: 'We use the information we collect to provide, maintain, and improve our services, process transactions, send you technical notices and support messages, and communicate with you about products, services, and promotional offers.',
  },
  {
    title: '3. Sharing of information',
    body: 'We do not sell your personal information. We may share information with vendors and service providers who need access to such information to carry out work on our behalf, and as required by law.',
  },
  {
    title: '4. Data security',
    body: 'We use commercially reasonable safeguards to help keep the information collected through our services secure, including encryption in transit and at rest. No method of transmission over the internet is 100% secure.',
  },
  {
    title: '5. Data retention',
    body: 'We retain personal information for as long as necessary to provide our services and fulfill the purposes described in this policy, unless a longer retention period is required by law.',
  },
  {
    title: '6. Your rights',
    body: 'Depending on your location, you may have the right to access, correct, delete, or export your personal information. You can exercise these rights by contacting us at privacy@corepath.io.',
  },
  {
    title: '7. International transfers',
    body: 'Your information may be transferred to and processed in countries other than the one in which you reside. We take steps to ensure adequate protection for information transferred internationally.',
  },
  {
    title: '8. Changes to this policy',
    body: 'We may update this privacy policy from time to time. We will notify you of material changes by posting the new policy on this page and updating the effective date.',
  },
];

export default function Privacy() {
  usePageTitle('Privacy Policy', 'Read about how Corepath collects, uses, and protects your personal information.');

  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" description="Effective date: January 1, 2026" />
      <Section spacing="small">
        <div className={styles.doc}>
          {sections.map((section) => (
            <div key={section.title} className={styles.block}>
              <h2 className={styles.heading}>{section.title}</h2>
              <p className={styles.body}>{section.body}</p>
            </div>
          ))}

          <div id="cookies" className={styles.block}>
            <h2 className={styles.heading}>9. Cookie Policy</h2>
            <p className={styles.body}>
              We use cookies and similar technologies to operate our services, remember your preferences, and
              understand how our services are used. You can control cookies through your browser settings, and
              can decline non-essential cookies through the consent banner shown on your first visit.
            </p>
          </div>

          <div className={styles.block}>
            <h2 className={styles.heading}>10. Contact us</h2>
            <p className={styles.body}>
              If you have questions about this privacy policy, please contact us at privacy@corepath.io or
              write to us at 548 Market St, San Francisco, CA 94104.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
