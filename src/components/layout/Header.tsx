import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './Header.module.css';

export function Header() {
  const { totalItems } = useCart();

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        3D Store
      </Link>
      <nav className={styles.nav}>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart" className={styles.cartLink}>
          <span className={styles.cartIcon} aria-hidden>🛒</span>
          <span>Cart</span>
          {totalItems > 0 && (
            <span className={styles.badge} aria-label={`${totalItems} items in cart`}>
              {totalItems}
            </span>
          )}
        </Link>
      </nav>
    </header>
  );
}
