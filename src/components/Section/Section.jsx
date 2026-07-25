import Container from '../Container/Container';
import styles from './Section.module.css';

export default function Section({
  children,
  className = '',
  containerClassName = '',
  background = 'default',
  spacing = 'default',
  id,
  as: Tag = 'section',
  ariaLabel,
}) {
  return (
    <Tag
      id={id}
      className={`${styles.section} ${styles[`bg-${background}`]} ${styles[`spacing-${spacing}`]} ${className}`}
      aria-label={ariaLabel}
    >
      <Container className={containerClassName}>{children}</Container>
    </Tag>
  );
}
