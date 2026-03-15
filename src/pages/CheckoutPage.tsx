import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProductById } from '../data/products';
import styles from './CheckoutPage.module.css';

export function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [placed, setPlaced] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', address: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    setPlaced(true);
  };

  if (cart.length === 0 && !placed) {
    return (
      <div className={styles.empty}>
        <h2>Your cart is empty</h2>
        <p>Add items before checkout.</p>
        <Link to="/products" className={styles.link}>
          Browse products
        </Link>
      </div>
    );
  }

  if (placed) {
    return (
      <div className={styles.thankYou}>
        <h2>Thank you for your order!</h2>
        <p>We&apos;ve received your order. This is a demo — no real payment was processed.</p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className={styles.backBtn}
        >
          Back to home
        </button>
      </div>
    );
  }

  const tax = totalPrice * 0.1;
  const total = totalPrice + tax;

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Checkout</h1>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.grid}>
          <div className={styles.fields}>
            <h2 className={styles.sectionTitle}>Shipping details</h2>
            <label className={styles.label}>
              Name
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className={styles.input}
              />
            </label>
            <label className={styles.label}>
              Email
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className={styles.input}
              />
            </label>
            <label className={styles.label}>
              Address
              <textarea
                required
                rows={3}
                value={form.address}
                onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                className={styles.input}
              />
            </label>
          </div>
          <aside className={styles.summary}>
            <h2 className={styles.sectionTitle}>Order summary</h2>
            <ul className={styles.list}>
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li key={item.productId} className={styles.listItem}>
                    <span>
                      {product.name} × {item.quantity}
                    </span>
                    <span>${(product.price * item.quantity).toFixed(2)}</span>
                  </li>
                );
              })}
            </ul>
            <div className={styles.totals}>
              <div className={styles.row}>
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className={styles.row}>
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className={`${styles.row} ${styles.grandTotal}`}>
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button type="submit" className={styles.placeOrder}>
              Place order
            </button>
          </aside>
        </div>
      </form>
    </div>
  );
}
