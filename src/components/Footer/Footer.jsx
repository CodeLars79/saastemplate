import { Link } from 'react-router-dom';
import { FiTwitter, FiLinkedin, FiGithub, FiYoutube, FiArrowRight } from 'react-icons/fi';
import Container from '../Container/Container';
import { footerLinks, socialLinks } from '../../data/navigation';
import styles from './Footer.module.css';

const socialIcons = { Twitter: FiTwitter, LinkedIn: FiLinkedin, GitHub: FiGithub, YouTube: FiYoutube };

export default function Footer() {
  const handleSubmit = (e) => {
    e.preventDefault();
    e.target.reset();
  };

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Link to="/" className={styles.logo}>
              <span className={styles.logoMark}>C</span>
              <span>Corepath</span>
            </Link>
            <p className={styles.tagline}>
              The automation platform for teams who need to move fast without giving up control.
            </p>
            <form className={styles.newsletter} onSubmit={handleSubmit}>
              <label htmlFor="footer-email" className="visually-hidden">Email address</label>
              <input id="footer-email" type="email" required placeholder="you@company.com" className={styles.newsletterInput} />
              <button type="submit" className={styles.newsletterButton} aria-label="Subscribe">
                <FiArrowRight />
              </button>
            </form>
          </div>

          <div className={styles.linkGrid}>
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading} className={styles.linkCol}>
                <h3 className={styles.linkHeading}>{heading}</h3>
                <ul>
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.path} className={styles.link}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>© {new Date().getFullYear()} Corepath, Inc. All rights reserved.</p>
          <div className={styles.socials}>
            {socialLinks.map((social) => {
              const Icon = socialIcons[social.label];
              return (
                <a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.label} className={styles.socialLink}>
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>
      </Container>
    </footer>
  );
}
