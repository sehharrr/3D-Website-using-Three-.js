import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductScene } from '../components/product-viewer/ProductScene';
import styles from './ProductDetailPage.module.css';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = id ? getProductById(id) : undefined;

  if (!product) {
    return (
      <div className={styles.notFound}>
        <p>Product not found.</p>
        <button type="button" onClick={() => navigate('/products')}>
          Back to products
        </button>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.grid}>
        <div className={styles.viewer}>
          <ProductScene product={product} />
        </div>
        <div className={styles.info}>
          <h1 className={styles.name}>{product.name}</h1>
          <p className={styles.price}>${product.price.toFixed(2)}</p>
          <p className={styles.description}>{product.description}</p>
          <button
            type="button"
            className={styles.addToCart}
            onClick={() => {
              addToCart(product.id);
            }}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
