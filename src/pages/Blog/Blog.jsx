import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSearch } from 'react-icons/fi';
import PageHero from '../../components/PageHero/PageHero';
import Section from '../../components/Section/Section';
import BlogCard from '../../components/BlogCard/BlogCard';
import Newsletter from '../../components/Newsletter/Newsletter';
import { blogPosts, blogCategories } from '../../data/company';
import { staggerContainer, fadeUp, revealViewport } from '../../utils/motion';
import usePageTitle from '../../hooks/usePageTitle';
import styles from './Blog.module.css';

export default function Blog() {
  usePageTitle('Blog', 'Engineering deep-dives, product announcements, and stories from the team building Corepath.');
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const featured = blogPosts.find((p) => p.featured);
  const filtered = blogPosts
    .filter((p) => !p.featured)
    .filter((p) => category === 'All' || p.category === category)
    .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <PageHero eyebrow="Blog" title="Notes from the team" description="Engineering deep-dives, product updates, and stories from building Corepath." />

      <Section spacing="small">
        <div className={styles.controls}>
          <div className={styles.searchWrap}>
            <FiSearch className={styles.searchIcon} aria-hidden="true" />
            <label htmlFor="blog-search" className="visually-hidden">Search articles</label>
            <input
              id="blog-search"
              type="search"
              placeholder="Search articles..."
              className={styles.searchInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className={styles.categories} role="group" aria-label="Filter by category">
            {blogCategories.map((cat) => (
              <button
                key={cat}
                className={`${styles.categoryBtn} ${category === cat ? styles.categoryActive : ''}`}
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {featured && category === 'All' && !query && (
          <motion.div className={styles.featuredWrap} initial="hidden" whileInView="visible" viewport={revealViewport} variants={fadeUp}>
            <BlogCard post={featured} featured />
          </motion.div>
        )}

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          variants={staggerContainer(0.08)}
        >
          {filtered.map((post) => (
            <BlogCard key={post.slug} post={post} variants={fadeUp} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <p className={styles.empty}>No articles match your search.</p>
        )}
      </Section>

      <Section background="surface">
        <Newsletter title="Never miss a post" description="Get new articles delivered straight to your inbox, about once a month." />
      </Section>
    </>
  );
}
