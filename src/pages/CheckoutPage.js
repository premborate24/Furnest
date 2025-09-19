import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiLock, FiCheck } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import styles from './CheckoutPage.module.css';

const CheckoutPage = () => {
  const { cart, getCartTotal, clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Shipping Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    
    // Billing Information
    sameAsShipping: true,
    billingFirstName: '',
    billingLastName: '',
    billingAddress: '',
    billingCity: '',
    billingState: '',
    billingZipCode: '',
    billingCountry: 'United States',
    
    // Payment Information
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  });

  const subtotal = getCartTotal();
  const shipping = subtotal > 500 ? 0 : 25;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    // Simulate order processing
    alert('Demo Order Placed! This is a demonstration - no real payment was processed.');
    clearCart();
    setCurrentStep(4); // Success step
  };

  if (cart.length === 0 && currentStep !== 4) {
    return (
      <div className={styles.emptyCart}>
        <div className="container">
          <h1>Your cart is empty</h1>
          <p>Add some items to your cart before checking out.</p>
          <Link to="/shop" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.checkoutPage}>
      <div className="container">
        <div className={styles.pageHeader}>
          <h1>Checkout</h1>
          <div className={styles.stepIndicator}>
            <div className={`${styles.step} ${currentStep >= 1 ? styles.activeStep : ''}`}>
              <span>1</span>
              <p>Shipping</p>
            </div>
            <div className={`${styles.step} ${currentStep >= 2 ? styles.activeStep : ''}`}>
              <span>2</span>
              <p>Payment</p>
            </div>
            <div className={`${styles.step} ${currentStep >= 3 ? styles.activeStep : ''}`}>
              <span>3</span>
              <p>Review</p>
            </div>
          </div>
        </div>

        <div className={styles.checkoutContent}>
          <div className={styles.checkoutForm}>
            {/* Step 1: Shipping Information */}
            {currentStep === 1 && (
              <form onSubmit={handleNextStep} className={styles.formStep}>
                <h2>Shipping Information</h2>
                
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="firstName">First Name *</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="lastName">Last Name *</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="phone">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="address">Address *</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="city">City *</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="state">State *</label>
                    <input
                      type="text"
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="zipCode">ZIP Code *</label>
                    <input
                      type="text"
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary">
                  Continue to Payment
                </button>
              </form>
            )}

            {/* Step 2: Payment Information */}
            {currentStep === 2 && (
              <form onSubmit={handleNextStep} className={styles.formStep}>
                <h2>Payment Information</h2>
                
                <div className={styles.demoNotice}>
                  <FiLock />
                  <p>This is a demo checkout. No real payments will be processed.</p>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="cardName">Name on Card *</label>
                  <input
                    type="text"
                    id="cardName"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="cardNumber">Card Number *</label>
                  <input
                    type="text"
                    id="cardNumber"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    placeholder="**** **** **** 1234"
                    required
                  />
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="expiryDate">Expiry Date *</label>
                    <input
                      type="text"
                      id="expiryDate"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      placeholder="MM/YY"
                      required
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="cvv">CVV *</label>
                    <input
                      type="text"
                      id="cvv"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      placeholder="123"
                      required
                    />
                  </div>
                </div>

                <div className={styles.formActions}>
                  <button type="button" className="btn btn-outline" onClick={handlePrevStep}>
                    Back to Shipping
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Review Order
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Order Review */}
            {currentStep === 3 && (
              <div className={styles.formStep}>
                <h2>Review Your Order</h2>
                
                <div className={styles.orderReview}>
                  <h3>Order Items</h3>
                  {cart.map((item) => (
                    <div key={item.id} className={styles.reviewItem}>
                      <img src={item.image} alt={item.name} />
                      <div className={styles.reviewItemDetails}>
                        <h4>{item.name}</h4>
                        {item.selectedColor && <p>Color: {item.selectedColor}</p>}
                        <p>Quantity: {item.quantity}</p>
                      </div>
                      <div className={styles.reviewItemPrice}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className={styles.formActions}>
                  <button type="button" className="btn btn-outline" onClick={handlePrevStep}>
                    Back to Payment
                  </button>
                  <button className="btn btn-primary" onClick={handleSubmitOrder}>
                    Place Order - ${total.toFixed(2)}
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Order Success */}
            {currentStep === 4 && (
              <div className={styles.successStep}>
                <div className={styles.successIcon}>
                  <FiCheck />
                </div>
                <h2>Order Placed Successfully!</h2>
                <p>Thank you for your order. This was a demo checkout.</p>
                <Link to="/shop" className="btn btn-primary">
                  Continue Shopping
                </Link>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          {currentStep !== 4 && (
            <div className={styles.orderSummary}>
              <h3>Order Summary</h3>
              
              <div className={styles.summaryItems}>
                {cart.map((item) => (
                  <div key={item.id} className={styles.summaryItem}>
                    <img src={item.image} alt={item.name} />
                    <div className={styles.summaryItemInfo}>
                      <p>{item.name}</p>
                      <span>Qty: {item.quantity}</span>
                    </div>
                    <span className={styles.summaryItemPrice}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className={styles.summaryTotals}>
                <div className={styles.summaryRow}>
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Shipping:</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Tax:</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className={styles.summaryDivider}></div>
                <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;