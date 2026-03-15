import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { ProductGrid } from '../components/product/ProductGrid';
import styles from './HomePage.module.css';

const featuredIds = ['1', '2', '3'];
const featuredProducts = products.filter((p) => featuredIds.includes(p.id));

export function HomePage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>Explore in 3D</h1>
        <p className={styles.heroSubtitle}>
          Browse our collection and view every product in immersive 3D.
        </p>
        <Link to="/products" className={styles.heroCta}>
          Shop now
        </Link>
      </section>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Featured products</h2>
        <ProductGrid products={featuredProducts} />
      </section>
    </div>
  );
}
