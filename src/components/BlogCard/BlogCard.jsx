import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import styles from './BlogCard.module.css';

export default function BlogCard({ post, variants, featured = false }) {
  return (
    <motion.article className={`${styles.card} ${featured ? styles.featured : ''}`} variants={variants} whileHover={{ y: -6 }}>
      <Link to={`/blog/${post.slug}`} className={styles.link}>
        <div className={styles.thumb} aria-hidden="true">
          <span className={styles.thumbGlyph}>{post.category[0]}</span>
        </div>
        <div className={styles.body}>
          <div className={styles.meta}>
            <span className={styles.category}>{post.category}</span>
            <span className={styles.dot}>·</span>
            <span>{post.date}</span>
          </div>
          <h3 className={styles.title}>{post.title}</h3>
          <p className={styles.excerpt}>{post.excerpt}</p>
          <span className={styles.readMore}>
            Read article <FiArrowUpRight />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
