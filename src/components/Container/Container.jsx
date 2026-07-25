import styles from './Container.module.css';

export default function Container({ children, className = '', as: Tag = 'div', ...props }) {
  return (
    <Tag className={`${styles.container} ${className}`} {...props}>
      {children}
    </Tag>
  );
}
