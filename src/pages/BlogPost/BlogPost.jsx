import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';
import Section from '../../components/Section/Section';
import Badge from '../../components/Badge/Badge';
import Newsletter from '../../components/Newsletter/Newsletter';
import { blogPosts } from '../../data/company';
import { fadeUp } from '../../utils/motion';
import usePageTitle from '../../hooks/usePageTitle';
import styles from './BlogPost.module.css';

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  usePageTitle(post ? post.title : 'Article not found', post?.excerpt);

  if (!post) return <Navigate to="/blog" replace />;

  return (
    <>
      <Section spacing="small">
        <motion.div className={styles.wrap} initial="hidden" animate="visible" variants={fadeUp}>
          <Link to="/blog" className={styles.back}>
            <FiArrowLeft /> Back to blog
          </Link>
          <Badge>{post.category}</Badge>
          <h1 className={styles.title}>{post.title}</h1>
          <div className={styles.meta}>
            <span>{post.date}</span>
            <span className={styles.dot}>·</span>
            <span>{post.readTime}</span>
          </div>
          <div className={styles.hero} aria-hidden="true">
            <span className={styles.heroGlyph}>{post.category[0]}</span>
          </div>
          <p className={styles.excerpt}>{post.excerpt}</p>
          <div className={styles.body}>
            <p>
              This is placeholder body content for "{post.title}". Replace this section with the full
              article content, formatted with headings, code samples, and images as needed.
            </p>
            <p>
              Structure long-form posts with clear subheadings so readers can scan for the parts that matter
              to them. Keep paragraphs short, and back up claims with concrete examples wherever possible.
            </p>
          </div>
        </motion.div>
      </Section>

      <Section background="surface">
        <Newsletter />
      </Section>
    </>
  );
}
