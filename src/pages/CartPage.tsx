import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProductById } from '../data/products';
import { CartItem } from '../components/cart/CartItem';
import { CartSummary } from '../components/cart/CartSummary';
import styles from './CartPage.module.css';

export function CartPage() {
  const { cart } = useCart();

  if (cart.length === 0) {
    return (
      <div className={styles.empty}>
        <h2>Your cart is empty</h2>
        <p>Add some products from our store.</p>
        <Link to="/products" className={styles.link}>
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Shopping cart</h1>
      <div className={styles.layout}>
        <div className={styles.items}>
          {cart.map((item) => {
            const product = getProductById(item.productId);
            if (!product) return null;
            return (
              <CartItem
                key={item.productId}
                product={product}
                quantity={item.quantity}
              />
            );
          })}
        </div>
        <aside className={styles.aside}>
          <CartSummary showCheckoutButton />
        </aside>
      </div>
    </div>
  );
}
