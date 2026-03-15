import { Link } from 'react-router-dom';
import type { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import styles from './CartItem.module.css';

interface CartItemProps {
  product: Product;
  quantity: number;
}

export function CartItem({ product, quantity }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className={styles.item}>
      <Link to={`/products/${product.id}`} className={styles.imageWrap}>
        <img src={product.image} alt={product.name} className={styles.image} />
      </Link>
      <div className={styles.details}>
        <Link to={`/products/${product.id}`} className={styles.name}>
          {product.name}
        </Link>
        <p className={styles.price}>${product.price.toFixed(2)} each</p>
        <div className={styles.actions}>
          <div className={styles.quantity}>
            <button
              type="button"
              onClick={() => updateQuantity(product.id, quantity - 1)}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span>{quantity}</span>
            <button
              type="button"
              onClick={() => updateQuantity(product.id, quantity + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={() => removeFromCart(product.id)}
            className={styles.remove}
            aria-label="Remove from cart"
          >
            Remove
          </button>
        </div>
      </div>
      <div className={styles.total}>
        ${(product.price * quantity).toFixed(2)}
      </div>
    </div>
  );
}
