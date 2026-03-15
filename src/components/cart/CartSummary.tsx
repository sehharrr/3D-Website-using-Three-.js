import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './CartSummary.module.css';

interface CartSummaryProps {
  showCheckoutButton?: boolean;
}

export function CartSummary({ showCheckoutButton = true }: CartSummaryProps) {
  const { totalItems, totalPrice } = useCart();

  return (
    <div className={styles.summary}>
      <div className={styles.row}>
        <span>Subtotal ({totalItems} items)</span>
        <span>${totalPrice.toFixed(2)}</span>
      </div>
      <div className={styles.row}>
        <span>Tax (estimate)</span>
        <span>${(totalPrice * 0.1).toFixed(2)}</span>
      </div>
      <div className={`${styles.row} ${styles.total}`}>
        <span>Total</span>
        <span>${(totalPrice * 1.1).toFixed(2)}</span>
      </div>
      {showCheckoutButton && totalItems > 0 && (
        <Link to="/checkout" className={styles.checkoutBtn}>
          Proceed to checkout
        </Link>
      )}
    </div>
  );
}
