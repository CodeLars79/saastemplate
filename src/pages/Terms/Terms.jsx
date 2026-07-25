import PageHero from '../../components/PageHero/PageHero';
import Section from '../../components/Section/Section';
import usePageTitle from '../../hooks/usePageTitle';
import styles from './Terms.module.css';

const sections = [
  {
    title: '1. Acceptance of terms',
    body: 'By accessing or using Corepath\u2019s services, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to these terms, you may not use our services.',
  },
  {
    title: '2. Description of service',
    body: 'Corepath provides a workflow automation and analytics platform that allows teams to connect tools, automate processes, and monitor performance. We may modify or discontinue features at any time.',
  },
  {
    title: '3. Accounts and registration',
    body: 'You must provide accurate and complete information when creating an account, and you are responsible for maintaining the confidentiality of your login credentials and for all activity under your account.',
  },
  {
    title: '4. Subscription and billing',
    body: 'Paid plans are billed in advance on a monthly or annual basis. Fees are non-refundable except as required by law. We may change our pricing with 30 days\u2019 notice to existing customers.',
  },
  {
    title: '5. Acceptable use',
    body: 'You agree not to use our services for any unlawful purpose, to interfere with the operation of our services, or to attempt to gain unauthorized access to any systems or data.',
  },
  {
    title: '6. Intellectual property',
    body: 'Corepath and its licensors retain all rights, title, and interest in the services, including all related intellectual property. These terms do not grant you any rights to our trademarks or branding.',
  },
  {
    title: '7. Termination',
    body: 'We may suspend or terminate your access to our services if you violate these terms. You may cancel your subscription at any time from your account settings.',
  },
  {
    title: '8. Limitation of liability',
    body: 'To the maximum extent permitted by law, Corepath will not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services.',
  },
  {
    title: '9. Governing law',
    body: 'These terms are governed by the laws of the State of California, without regard to its conflict of law principles.',
  },
  {
    title: '10. Changes to these terms',
    body: 'We may update these terms from time to time. We will notify you of material changes by posting the updated terms on this page and updating the effective date.',
  },
];

export default function Terms() {
  usePageTitle('Terms of Service', 'Read the terms and conditions governing your use of Corepath\'s services.');

  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Service" description="Effective date: January 1, 2026" />
      <Section spacing="small">
        <div className={styles.doc}>
          {sections.map((section) => (
            <div key={section.title} className={styles.block}>
              <h2 className={styles.heading}>{section.title}</h2>
              <p className={styles.body}>{section.body}</p>
            </div>
          ))}
          <div className={styles.block}>
            <h2 className={styles.heading}>11. Contact us</h2>
            <p className={styles.body}>
              Questions about these Terms of Service can be sent to legal@corepath.io.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
