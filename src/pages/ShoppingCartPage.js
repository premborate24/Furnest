import React from 'react';
import { Link } from 'react-router-dom';
import { FiMinus, FiPlus, FiTrash2, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import styles from './ShoppingCartPage.module.css';

const ShoppingCartPage = () => {
  const { cart, updateQuantity, removeFromCart, getCartTotal } = useCart();

  const subtotal = getCartTotal();
  const shipping = subtotal > 50000 ? 0 : 2500; // Free shipping over ₹50,000
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
    } else {
      updateQuantity(itemId, newQuantity);
    }
  };

  if (cart.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <div className="container">
          <div className={styles.emptyCartContent}>
            <FiShoppingBag className={styles.emptyCartIcon} />
            <h1>Your Cart is Empty</h1>
            <p>Looks like you haven't added any items to your cart yet.</p>
            <Link to="/shop" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cartPage}>
      <div className="container">
        <div className={styles.pageHeader}>
          <h1>Shopping Cart</h1>
          <p>You have {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart</p>
        </div>

        <div className={styles.cartContent}>
          {/* Cart Items */}
          <div className={styles.cartItems}>
            {cart.map((item) => (
              <div key={item.id} className={styles.cartItem}>
                <div className={styles.itemImage}>
                  <img src={item.image} alt={item.name} />
                </div>

                <div className={styles.itemDetails}>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  {item.selectedColor && (
                    <p className={styles.itemColor}>Color: {item.selectedColor}</p>
                  )}
                  <p className={styles.itemPrice}>₹{item.price.toLocaleString('en-IN')} each</p>
                </div>

                <div className={styles.quantityControls}>
                  <button
                    className={styles.quantityButton}
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  >
                    <FiMinus />
                  </button>
                  <span className={styles.quantity}>{item.quantity}</span>
                  <button
                    className={styles.quantityButton}
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                  >
                    <FiPlus />
                  </button>
                </div>

                <div className={styles.itemTotal}>
                  <p className={styles.totalPrice}>
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </p>
                </div>

                <button
                  className={styles.removeButton}
                  onClick={() => removeFromCart(item.id)}
                  aria-label="Remove item"
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className={styles.orderSummary}>
            <h2>Order Summary</h2>
            
            <div className={styles.summaryRow}>
              <span>Subtotal:</span>
              <span>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>

            <div className={styles.summaryRow}>
              <span>Delivery:</span>
              <span>{shipping === 0 ? 'Free' : `₹${shipping.toLocaleString('en-IN')}`}</span>
            </div>

            <div className={styles.summaryRow}>
              <span>GST (18%):</span>
              <span>₹{tax.toLocaleString('en-IN')}</span>
            </div>

            <div className={styles.summaryDivider}></div>

            <div className={`${styles.summaryRow} ${styles.totalRow}`}>
              <span>Total:</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>

            {shipping > 0 && (
              <div className={styles.shippingNote}>
                <p>Add ₹{(50000 - subtotal).toLocaleString('en-IN')} more for free delivery!</p>
              </div>
            )}

            <Link to="/checkout" className={`btn btn-primary ${styles.checkoutButton}`}>
              Proceed to Checkout
            </Link>

            <Link to="/shop" className={styles.continueShoppingLink}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCartPage;