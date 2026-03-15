import { products } from '../data/products';
import { ProductGrid } from '../components/product/ProductGrid';
import styles from './ProductsPage.module.css';

export function ProductsPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>All products</h1>
      <ProductGrid products={products} />
    </div>
  );
}
