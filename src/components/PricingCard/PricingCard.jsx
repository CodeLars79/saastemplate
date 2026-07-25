import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import Button from '../Button/Button';
import Badge from '../Badge/Badge';
import styles from './PricingCard.module.css';

export default function PricingCard({ plan, billing, variants }) {
  const price = billing === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
  const isCustom = price === null;

  return (
    <motion.div className={`${styles.card} ${plan.popular ? styles.popular : ''}`} variants={variants}>
      {plan.popular && <Badge className={styles.popularBadge}>Most popular</Badge>}

      <h3 className={styles.name}>{plan.name}</h3>
      <p className={styles.description}>{plan.description}</p>

      <div className={styles.priceRow}>
        {isCustom ? (
          <span className={styles.price}>Custom</span>
        ) : (
          <>
            <span className={styles.price}>${price}</span>
            <span className={styles.period}>/mo{billing === 'yearly' ? ', billed yearly' : ''}</span>
          </>
        )}
      </div>

      <Button
        to={isCustom ? '/contact' : '/pricing'}
        variant={plan.popular ? 'primary' : 'secondary'}
        className={styles.cta}
      >
        {plan.cta}
      </Button>

      <ul className={styles.featureList}>
        {plan.features.map((feature) => (
          <li key={feature} className={styles.featureItem}>
            <FiCheck className={styles.checkIcon} aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
